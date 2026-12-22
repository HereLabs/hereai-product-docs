---
prev:
  text: Deploy Mira
  link: /guide/deploy-mira
next:
  text: Buy a subscription and activate Mira
  link: /guide/activate-mira
---

# Install with Docker Compose

This walkthrough runs Mira, PostgreSQL and Caddy on one Linux VM. Caddy obtains and renews the HTTPS certificate for the workspace and documentation. When you finish, you'll have a working address and an account for the first administrator.

## Prepare the VM

- Use a Linux AMD64 VM with Docker Engine and the Compose plugin. A VM with 2 vCPUs and 4 GB of memory is a starting point for a pilot.
- Point a public DNS hostname at the VM and allow incoming TCP ports 80 and 443.
- Allow outbound HTTPS to Let's Encrypt for the certificate, to `ghcr.io` and Docker Hub for images, and to `subs.hereai.ai`, the HereAI Subscription Hub, for activation.

## Install Mira

Download the [public Compose files](https://github.com/HereLabs/hereai-release/tree/main/compose) and create your configuration. The last command prints a new database password.

```bash
git clone https://github.com/HereLabs/hereai-release.git
cd hereai-release/compose
umask 077
cp .env.example .env
openssl rand -hex 32
```

Open `.env` in an editor and fill in both values.

| Setting | Value to enter |
| --- | --- |
| `DOMAIN` | Your hostname without `https://`, for example `mira.example.com`. |
| `POSTGRES_PASSWORD` | The 64-character value printed by `openssl rand -hex 32`. |

Keep `.env` private and keep a copy in your password manager. The database password is set when the database is first created. Changing it in `.env` later locks Mira out of its database.

Start Mira:

```bash
docker compose config --quiet
docker compose pull
docker compose up -d
docker compose ps
```

`docker compose config --quiet` prints nothing when `.env` is complete. If it names a missing setting, fill that setting in. The first start creates the database and can take two minutes. Wait until `api` and `postgres` show `healthy`.

Check the address your team will use. Replace the hostname with yours.

```bash
curl -fsS -o /dev/null -w 'Readiness HTTP %{http_code}\n' https://mira.example.com/healthz/ready
```

Expect `Readiness HTTP 200`. Open the address in a browser and confirm the new installation shows **Activate your instance**.

## Create the first administrator

On a new self-hosted installation with the default registration settings, the deployment operator creates the first workspace and administrator from the CLI. You can do this before or after activating the installation. Team sign-in requires both a valid activation and a Mira account.

Choose the person responsible for this installation. On a fresh database the first account created by this command receives System Admin access as well as its workspace. From the `compose` directory, open a Bash shell inside the running API container:

```bash
docker compose exec api bash
```

Enter the workspace name, administrator’s email and a password of at least 12 characters. Include an uppercase letter, a lowercase letter, a digit and a non-alphanumeric character. The prompt hides the password as you type.

```bash
read -r -p 'Workspace name: ' WORKSPACE_NAME
read -r -p 'Administrator email: ' ADMIN_EMAIL
read -rs -p 'New administrator password: ' MIRA_ADMIN_PASSWORD
echo
export MIRA_ADMIN_PASSWORD
dotnet Lurnet.Api.dll --provision-tenant "$WORKSPACE_NAME" "$ADMIN_EMAIL"
unset MIRA_ADMIN_PASSWORD
exit
```

Look for `Provisioned tenant` and the administrator's email.

If the instance is awaiting activation, [activate your Mira subscription](./activate-mira). Once active, sign in with the administrator account.

## Optional settings

Some features need a setting on the server. Put these settings in a file named `compose.override.yaml` next to `compose.yaml`. Docker Compose reads both files, and `git pull` leaves yours alone. The file can hold secrets, so keep it as private as `.env`.

After you change it, run `docker compose up -d` in the `compose` directory.

### Allow automatic replies

A person approves every reply unless your team turns on automatic replies for an agent. The server must allow that first:

```yaml
services:
  api:
    environment:
      Lurnet__AutoPilot__AllowAutoSend: "true"
```

This changes nothing for your agents by itself. A reviewer still confirms automatic replies for each agent under [Set up → Go live → Sending](./go-live#turn-on-automatic-replies-later).

### Enable Instagram direct messages

Mira connects to Instagram through an app in your own Meta developer account. In that app, set up the following, with your hostname in place of `mira.example.com`:

- **OAuth redirect:** `https://mira.example.com/api/channels/instagram/oauth/callback`.
- **Webhook:** `https://mira.example.com/api/channels/instagram/webhook`, subscribed to the `messages` field. Meta asks for a verify token. Generate one with `openssl rand -hex 32`.
- **Unified-login configuration for Instagram** with the permissions `instagram_basic` and `instagram_manage_messages`.

To receive comments on the account’s posts, also add the `instagram_manage_comments` permission and the `comments` webhook field. To publish posts, add the `instagram_content_publish` permission.

Then enter the app’s details in `compose.override.yaml`. If the file already has an `environment` block, add these lines to it. Leave out the last line if you won’t publish posts to Instagram.

```yaml
services:
  api:
    environment:
      Lurnet__Channels__Instagram__Enabled: "true"
      Lurnet__Channels__Instagram__Provider: "meta"
      Lurnet__Channels__Instagram__InboundEnabled: "true"
      Lurnet__Channels__Instagram__RedirectUri: "https://mira.example.com/api/channels/instagram/oauth/callback"
      Lurnet__Channels__Instagram__AppId: "your Meta app ID"
      Lurnet__Channels__Instagram__AppSecret: "your Meta app secret"
      Lurnet__Channels__Instagram__LoginConfigId: "your unified-login configuration ID"
      Lurnet__Channels__Instagram__WebhookVerifyToken: "your verify token"
      Lurnet__Channels__Instagram__ContentPublishingEnabled: "true"
```

Allow outbound HTTPS to `graph.facebook.com`. Meta also has to reach your hostname from the internet. After Mira restarts, [connect your agent’s Instagram account](./operate-across-channels#connect-the-channels-your-customers-use).

### Enable TikTok or Shopee

Both need an app from that platform. Write to [support@hereai.ai](mailto:support@hereai.ai) for the settings your installation needs.

## Back up and restore

Set up backups before you store customer data. An installation has three things to keep. Losing the key ring makes saved credentials, such as model API keys and channel tokens, unreadable.

| What | Where it lives | Holds |
| --- | --- | --- |
| Database | The `postgres` service | Workspaces, conversations and settings |
| Key ring | `/keys` in the `api` service | Encryption keys and the installation's identity |
| Uploads | `/blobs` in the `api` service | Uploaded and received files |

Run the following from the `compose` directory. Store the two output files and a copy of `.env` away from the VM. If you created `compose.override.yaml`, keep a copy of it too.

```bash
docker compose exec -T postgres pg_dump -U mira -d mira --format=custom > mira-db.dump
docker compose exec -T api tar -czf - -C / keys blobs > mira-files.tgz
```

To restore onto a new or emptied VM, install the same release with the same `.env` and `compose.override.yaml`, but start only the database first. Restore before Mira starts for the first time.

```bash
docker compose up -d --wait postgres
docker compose exec -T postgres pg_restore -U mira -d mira --clean --if-exists --no-owner < mira-db.dump
docker compose run --rm --no-deps -T --entrypoint tar api -xzf - -C / < mira-files.tgz
docker compose up -d
```

After the restore, the activation page shows the same **Instance ID** as before and existing accounts can sign in. Rehearse this once on a spare VM before you rely on it.

## Upgrade

Take a backup first. A new release migrates the database when it starts.

```bash
cd hereai-release
git pull
cd compose
docker compose pull
docker compose up -d
```

Your `.env`, `compose.override.yaml` and data volumes stay in place. To go back to the previous release, restore the backup you took before the upgrade.

## If the installation does not start

| What you see | What to check |
| --- | --- |
| `docker compose config` names a missing setting | Fill in that setting in `.env`. Both are required. |
| The browser reports a certificate error, or the address does not load | The hostname must resolve to this VM and incoming TCP 80 and 443 must be open. Read `docker compose logs --tail=80 caddy`. |
| `api` does not become `healthy` | Wait two minutes on first start, then read `docker compose logs --tail=100 api`. |
| The image fails to start with a platform or `exec format` error | The image runs on Linux AMD64 only. |
| Activation reports **Purchase verification is currently unavailable** | Mira cannot reach the Subscription Hub. Allow outbound HTTPS from the VM to `subs.hereai.ai`. |
