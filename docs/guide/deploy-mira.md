# Deploy Mira

Start with the address your team will use to open Mira. If your provider or IT team has already given you that address, open it in your browser. An **Activate your instance** screen takes you to [purchase and activation](./activate-mira). If you see the sign-in screen, use the workspace account your administrator provided.

For a new Mira 1.3.1 installation, use the public [HereAI release repository](https://github.com/HereLabs/hereai-release). Its Compose files and Helm chart can be downloaded without a registry account. Choose a guide below. Both serve the workspace and these guides from the same HTTPS address, with documentation at `/docs/`.

| Where will you run Mira? | What to prepare | Installation guide |
| --- | --- | --- |
| A single Linux VM | Docker Engine with the Compose plugin, storage for PostgreSQL and uploads, and a hostname pointing to the VM | [Install with Docker Compose](./install-compose) |
| An existing Kubernetes cluster | An ingress controller, TLS, persistent volumes and access to the cluster with Helm and kubectl | [Install on Kubernetes](./install-kubernetes) |

## Pull the public application image

To pull the newest stable release without a GHCR login, use:

```sh
docker pull --platform linux/amd64 ghcr.io/herelabs/hereai-release:latest
```

The `latest` tag moves when a newer stable version is published. Use a full version tag to keep an installation on a specific release.

Anyone with Docker can pull the Linux AMD64 image for Mira 1.3.1 from GHCR without signing in.

```bash
docker pull --platform linux/amd64 ghcr.io/herelabs/hereai-release:1.3.1
```

## Gather the release details

Ask your deployment contact for the HTTPS address of your Subscription Hub. Prepare a public hostname for Mira and the purchase key for activation. Keep the version with your installation records so you can find the matching instructions on a later upgrade.

The credentials arrive at different stages:

| Credential | Where it comes from | Where to use it |
| --- | --- | --- |
| Registry pull token (private kit only) | Your Mira deployment contact | Use it for the deployment kit, the Helm chart if using Kubernetes, and the backup image if enabling backups. |
| Subscription purchase key | The buyer's marketplace order | Enter it on the Mira activation screen after the server is reachable. |
| Model provider API key | Your organization's model provider | After activation, a workspace administrator can [connect a model](./connect-a-model) in Settings to generate agent replies. |

## Download the deployment kit

This optional path is for operators using the private deployment kit. For a public installation, go directly to [Docker Compose](./install-compose#install-from-the-public-repository) or [Helm](./install-kubernetes#install-from-the-public-repository).

On the VM for a Compose installation, or on your administration workstation for Kubernetes, install the ORAS CLI. Run the following in Bash, in a new directory you can keep for this installation. The kit version matches the public application image above. ORAS prompts for the token to download the private kit.

```bash
mkdir mira-install
cd mira-install
MIRA_RELEASE=1.3.1
read -r -p 'Registry username: ' REGISTRY_USER
oras login ghcr.io --username "$REGISTRY_USER"
oras pull "ghcr.io/herelabs/mira-deploy-kit:$MIRA_RELEASE"
tar -xzf "mira-deploy-kit-$MIRA_RELEASE.tgz"
```

The extracted directory contains `compose.customer.yml`, `.env.example`, TLS and backup files, and an `operations/` directory with the full installation and recovery instructions for that release. An access-denied error on one package usually means the token needs a grant for that specific package.

Keep this shell open and continue with [Docker Compose](./install-compose) or [Kubernetes](./install-kubernetes).
