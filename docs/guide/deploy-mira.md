# Deploy Mira

Start with the address your team will use to open Mira. If your provider or IT team has already given you that address, open it in your browser. An **Activate your instance** screen takes you to [purchase and activation](./activate-mira). If you see the sign-in screen, use the workspace account your administrator provided.

If you're responsible for a new installation, choose one of the following paths. Both serve the workspace and these guides from the same HTTPS address, with documentation at `/docs/`.

| Where will you run Mira? | What to prepare | Installation guide |
| --- | --- | --- |
| A single Linux VM | Docker Engine with the Compose plugin, storage for PostgreSQL and uploads, and a hostname pointing to the VM | [Install with Docker Compose](./install-compose) |
| An existing Kubernetes cluster | An ingress controller, TLS, persistent volumes and access to the cluster with Helm and kubectl | [Install on Kubernetes](./install-kubernetes) |

## Gather the release details

Ask your Mira deployment contact for the release version, the registry username and read-only token issued to your organization, and the HTTPS address of your Subscription Hub. Keep the version with your installation records so you can find the matching instructions on a later upgrade.

The credentials arrive at different stages:

| Credential | Where it comes from | Where to use it |
| --- | --- | --- |
| Registry pull token | Your Mira deployment contact | Sign in to `ghcr.io` to download the release. Ask for access to the Mira image, deployment kit, Helm chart if using Kubernetes, and backup image if enabling backups. |
| Subscription purchase key | The buyer's marketplace order | Enter it on the Mira activation screen after the server is reachable. |
| Model provider API key | Your organization's model provider | After activation, a workspace administrator can [connect a model](./connect-a-model) in Settings to generate agent replies. |

## Download the deployment kit

On the VM for a Compose installation, or on your administration workstation for Kubernetes, install the ORAS CLI. Run the following in Bash, in a new directory you can keep for this installation. Enter the exact version supplied to you. ORAS prompts for the registry token at sign-in.

```bash
mkdir mira-install
cd mira-install
read -r -p 'Mira release version: ' MIRA_RELEASE
read -r -p 'Registry username: ' REGISTRY_USER
oras login ghcr.io --username "$REGISTRY_USER"
oras pull "ghcr.io/herelabs/mira-deploy-kit:$MIRA_RELEASE"
tar -xzf "mira-deploy-kit-$MIRA_RELEASE.tgz"
```

The extracted directory contains `compose.customer.yml`, `.env.example`, TLS and backup files, and an `operations/` directory with the full installation and recovery instructions for that release. An access-denied error on one package usually means the token needs a grant for that specific package.

Keep this shell open and continue with [Docker Compose](./install-compose) or [Kubernetes](./install-kubernetes).
