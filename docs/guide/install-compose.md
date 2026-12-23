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

Open `.env` in an editor and fill in these two values. The rest of the file is optional.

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

These settings are in `.env`, each with a `#` in front. Remove the `#`, enter your value, then run `docker compose up -d` in the `compose` directory.

If you installed 1.3.1 or earlier, [upgrade](#upgrade) first. Then copy the lines you need from the new `.env.example` into your `.env`.

### Automatic replies {#allow-automatic-replies}

An agent can send replies on its own once it passes the release check and a reviewer [turns that on for it](./go-live#turn-on-automatic-replies-later). To have a person approve every reply on this installation, whatever is chosen for an agent, set:

```ini
ALLOW_AUTOMATIC_REPLIES=false
```

### Instagram, TikTok and Shopee {#enable-instagram-direct-messages}

Each of these channels needs an app that you register on that platform. [Set up Instagram, TikTok and Shopee](./channel-apps) takes you through it and names the settings to save here.

### A mail server on your private network

To let agents use a mailbox on a server at 10.x, 172.16–31.x or 192.168.x, set `EMAIL_ALLOW_PRIVATE_MAIL_HOSTS=true`.

## Back up and restore

Set up backups before you store customer data. An installation has three things to keep. Losing the key ring makes saved credentials, such as model API keys and channel tokens, unreadable.

| What | Where it lives | Holds |
| --- | --- | --- |
| Database | The `postgres` service | Workspaces, conversations and settings |
| Key ring | `/keys` in the `api` service | Encryption keys and the installation's identity |
| Uploads | `/blobs` in the `api` service | Uploaded and received files |

Run the following from the `compose` directory. Store the two output files and a copy of `.env` away from the VM.

```bash
docker compose exec -T postgres pg_dump -U mira -d mira --format=custom > mira-db.dump
docker compose exec -T api tar -czf - -C / keys blobs > mira-files.tgz
```

To restore onto a new or emptied VM, install the same release with the same `.env`, but start only the database first. Restore before Mira starts for the first time.

```bash
docker compose up -d --wait postgres
docker compose exec -T postgres pg_restore -U mira -d mira --clean --if-exists --no-owner < mira-db.dump
docker compose run --rm --no-deps -T --entrypoint tar api -xzf - -C / < mira-files.tgz
docker compose up -d
```

After the restore, the activation page shows the same **Instance ID** as before and existing accounts can sign in. Rehearse this once on a spare VM before you rely on it.

## Upgrade

Take a backup first. A new release migrates the database when it starts.

**From 1.3.1 or earlier,** automatic replies are now allowed. If they were already turned on for an agent, it starts sending to customers by itself once it passes the release check. To keep a person approving every reply, add `ALLOW_AUTOMATIC_REPLIES=false` to `.env` before you start the new release.

```bash
cd hereai-release
git pull
cd compose
docker compose pull
docker compose up -d
```

Your `.env` and data volumes stay in place. To go back to the previous release, restore the backup you took before the upgrade.

## If the installation does not start

| What you see | What to check |
| --- | --- |
| `docker compose config` names a missing setting | Fill in that setting in `.env`. `DOMAIN` and `POSTGRES_PASSWORD` are required. |
| The browser reports a certificate error, or the address does not load | The hostname must resolve to this VM and incoming TCP 80 and 443 must be open. Read `docker compose logs --tail=80 caddy`. |
| `api` does not become `healthy` | Wait two minutes on first start, then read `docker compose logs --tail=100 api`. If you just changed a channel’s settings, the log names the one to correct. |
| The image fails to start with a platform or `exec format` error | The image runs on Linux AMD64 only. |
| Activation reports **Purchase verification is currently unavailable** | Mira cannot reach the Subscription Hub. Allow outbound HTTPS from the VM to `subs.hereai.ai`. |
