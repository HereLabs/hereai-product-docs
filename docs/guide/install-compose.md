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
- Allow outbound HTTPS to Let's Encrypt for the certificate, to `ghcr.io` and Docker Hub for images, and to the Subscription Hub for activation.
- Have the Subscription Hub address ready. [What you need](./deploy-mira#what-you-need) lists where each value comes from.

## Install from the public repository

Download the [public Compose files](https://github.com/HereLabs/hereai-release/tree/main/compose) and create your configuration. The last command prints a new database password.

```bash
git clone https://github.com/HereLabs/hereai-release.git
cd hereai-release/compose
umask 077
cp .env.example .env
openssl rand -hex 32
```

Open `.env` in an editor and fill in all three values.

| Setting | Value to enter |
| --- | --- |
| `DOMAIN` | Your hostname without `https://`, for example `mira.example.com`. |
| `MIRA_SUBSCRIPTION_HUB_URL` | The Subscription Hub address, starting with `https://`. |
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
| `docker compose config` names a missing setting | Fill in that setting in `.env`. All three are required. |
| The browser reports a certificate error, or the address does not load | The hostname must resolve to this VM and incoming TCP 80 and 443 must be open. Read `docker compose logs --tail=80 caddy`. |
| `api` does not become `healthy` | Wait two minutes on first start, then read `docker compose logs --tail=100 api`. |
| The image fails to start with a platform or `exec format` error | The image runs on Linux AMD64 only. |
| Activation reports **Purchase verification is currently unavailable** | Mira cannot reach the Subscription Hub. Check `MIRA_SUBSCRIPTION_HUB_URL` in `.env` and outbound HTTPS from the VM, then run `docker compose up -d`. |

## Install with the private deployment kit

If your deployment uses the private kit, [download and extract it](./deploy-mira#download-the-deployment-kit) and stay in that directory. For an internal IPv4 address, follow the kit’s `operations/install-compose.md` certificate setup. The steps below use public DNS and automatic HTTPS.

In the extracted `compose.customer.yml`, set the existing `image` field under `services.api` to `ghcr.io/herelabs/hereai-release:1.3.1`. This makes Compose use the same public image when you start or recreate the service.

Copy the environment template with private file permissions.

```bash
umask 077
cp .env.example .env
```

Open `.env` in an editor. Set these values before starting the containers.

| Setting | Value to enter |
| --- | --- |
| `MIRA_VERSION` | Uncomment this line and set `MIRA_VERSION=1.3.1` for this kit. |
| `DOMAIN`, `PUBLIC_BASE_URL` | Enter the bare hostname for `DOMAIN`. Use `https://` followed by that same hostname for `PUBLIC_BASE_URL`. |
| `POSTGRES_PASSWORD`, `POSTGRES_CONNECTION` | Generate a unique database password. Replace the example password in **both** settings. Keep `Host=postgres` and keep the database name and user consistent with `POSTGRES_DB` and `POSTGRES_USER`. A random hex password avoids escaping problems in the connection string. |
| `MIRA_ACTIVATION_REQUIRED`, `MIRA_SUBSCRIPTION_HUB_URL` | Keep activation set to `true`. Paste the actual HTTPS base URL of the Subscription Hub. |
| `MIRA_LLM_API_KEY`, `REPLY_MODEL_POLICY_JSON` | Clear the two sample values if your administrator will [connect the workspace model](./connect-a-model) after sign-in. Set them here only if you intend to supply a deployment-wide default for replies. |

### Enable Instagram direct messages

If your team will sign in to Instagram with a username and password, set these entries in `.env`. In the supplied template you only need to change `Enabled` to `true`. If Instagram was disabled on an older installation, add any missing entries.

```dotenv
Lurnet__Channels__Instagram__Enabled=true
Lurnet__Channels__Instagram__Provider=instagrapi
Lurnet__Channels__Instagram__InboundEnabled=true
Lurnet__Channels__Instagram__ManagedBridge=true
```

The Mira API container starts the included Python process and stores signed-in sessions on its existing keys volume. Allow outbound HTTPS to Instagram. After starting Mira, [connect your agent’s Instagram account](./operate-across-channels#connect-the-channels-your-customers-use).

If you already run a separate Instagram bridge, keep its settings during a routine upgrade. To move existing accounts to the bundled process, follow the migration steps in the kit’s `operations/install-compose.md` before switching providers or signing in again.

### Start Mira and check the address

```bash
docker compose -f compose.customer.yml config --quiet
docker compose -f compose.customer.yml pull
docker compose -f compose.customer.yml up -d
docker compose -f compose.customer.yml ps
```

The first start initializes PostgreSQL and applies migrations. Wait for `api` and `postgres` to show `healthy` and for `caddy` to be running. Then check the address your team will actually use.

```bash
read -r -p 'Mira HTTPS address (without a trailing slash): ' MIRA_ORIGIN
curl -fsS -o /dev/null -w 'Readiness HTTP %{http_code}\n' "$MIRA_ORIGIN/healthz/ready"
```

Expect HTTP `200`. Open that address in a browser and confirm the fresh installation shows the activation screen. If HTTPS fails, check DNS and the Caddy logs with `docker compose -f compose.customer.yml logs --tail=80 caddy`. If readiness stays unavailable, check the `api` and `postgres` service logs.

Then [create the first administrator](#create-the-first-administrator). In the kit directory, open the shell with `docker compose -f compose.customer.yml exec api bash`. To enable encrypted backups with the private backup image, sign in to GHCR and follow `operations/backup-restore.md` in the kit.
