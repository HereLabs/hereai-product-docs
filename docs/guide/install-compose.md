---
prev:
  text: Deploy Mira
  link: /guide/deploy-mira
next:
  text: Buy a subscription and activate Mira
  link: /guide/activate-mira
---

# Install with Docker Compose

This walkthrough runs Mira, PostgreSQL and Caddy on one Linux VM. Caddy provides HTTPS for the workspace and documentation. When you finish, you'll have a working address and an account for the first administrator.

## Prepare the VM

- Install Docker Engine with the Compose plugin. A VM with 2 vCPUs and 4 GB of memory is a starting point for a pilot.
- Point a public DNS hostname at the VM and allow incoming TCP ports 80 and 443. Caddy needs outbound HTTPS to Let's Encrypt. The host also needs registry access for image pulls, and Mira needs outbound HTTPS to the Subscription Hub.

## Install from the public repository

Use a Linux AMD64 VM. Download the [public Compose files](https://github.com/HereLabs/hereai-release/tree/09c2ffc79293ef1be2356b834c764c480aa4c248/compose) and the application image:

```bash
git clone https://github.com/HereLabs/hereai-release.git
cd hereai-release
git switch --detach 09c2ffc79293ef1be2356b834c764c480aa4c248
cd compose
docker pull --platform linux/amd64 ghcr.io/herelabs/hereai-release:1.3.1
umask 077
cp .env.example .env
```

Set `DOMAIN` to your bare public hostname and `MIRA_SUBSCRIPTION_HUB_URL` to your Subscription Hub’s HTTPS URL in `.env`. On first install, generate a database password with `openssl rand -hex 32` and save it as `POSTGRES_PASSWORD`. Keep that password and the named volumes across upgrades.

```bash
docker compose config --quiet
docker compose pull
docker compose up -d
docker compose ps
```

Open `https://<your-hostname>/healthz/ready` and check for HTTP 200. Continue to [create the first administrator](#create-the-first-administrator).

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

## Create the first administrator

On a new self-hosted installation with the default registration settings, the deployment operator creates the first workspace and administrator from the CLI. You can do this before or after activating the installation. Team sign-in requires both a valid activation and a Mira account.

Choose the person responsible for this installation. On a fresh database the first account created by this command receives System Admin access as well as its workspace. From the public repository’s `compose` directory, open a Bash shell inside the running API container:

```bash
docker compose exec api bash
```

For a private kit installation, use `docker compose -f compose.customer.yml exec api bash` in the kit directory instead.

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

Look for `Provisioned tenant` and the administrator's email. Before storing customer data, set up and test backups of PostgreSQL, the application key ring and uploaded files. If you use the private backup image, sign in to GHCR and follow `operations/backup-restore.md` in the release kit to enable encrypted backups and rehearse recovery.

If the instance is awaiting activation, [activate your Mira subscription](./activate-mira). Once active, sign in with the administrator account.
