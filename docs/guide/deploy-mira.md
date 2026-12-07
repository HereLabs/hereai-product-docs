# Deploy Mira

Start with the address your team will use to open Mira. If your provider or IT team has already given you that address, open it in your browser. An **Activate your instance** screen takes you to [purchase and activation](./activate-mira). If you see the sign-in screen, use the workspace account your administrator provided.

If you're responsible for a new installation, this page shows what to collect and the order of the steps. The installation files are in the public [HereAI release repository](https://github.com/HereLabs/hereai-release). You need no registry account or token to use them.

## The steps

1. **Install Mira** on one Linux VM or on Kubernetes. Choose a guide in the table below.
2. **Create the first administrator** from the command line. The last part of each installation guide covers it.
3. **[Buy a subscription and activate](./activate-mira)** the installation with the purchase key from your order.
4. **[Connect a model](./connect-a-model)** so your agents can write replies.

Steps 1 and 2 need no purchase. You can buy the subscription while the server is being set up.

| Where will you run Mira? | What to prepare | Installation guide |
| --- | --- | --- |
| A single Linux VM | Docker Engine with the Compose plugin, storage for PostgreSQL and uploads, and a hostname pointing to the VM | [Install with Docker Compose](./install-compose) |
| An existing Kubernetes cluster | An ingress controller, a TLS certificate, persistent volumes and access to the cluster with Helm and kubectl | [Install on Kubernetes](./install-kubernetes) |

Both install Mira 1.3.1 from the public image `ghcr.io/herelabs/hereai-release:1.3.1`, which runs on Linux AMD64. Both serve the workspace and these guides from the same HTTPS address, with documentation at `/docs/`.

## What you need

Collect these before you start. Each one says where it comes from and when you need it.

| You need | Where it comes from | Used in |
| --- | --- | --- |
| A Linux AMD64 VM, or a Kubernetes cluster with Linux AMD64 nodes | Your infrastructure. For a pilot on one VM, start with 2 vCPUs and 4 GB of memory. | Step 1 |
| A public DNS hostname for Mira, such as `mira.example.com` | Your DNS provider. Point it at the VM or at your ingress controller. | Step 1 |
| The HTTPS address of the Subscription Hub | HereAI supplies it for your installation. | Step 1 |
| A subscription purchase key | The buyer's Mira Subscription order on Alibaba Cloud Marketplace. It is the **Product authorization code** in the order details. | Step 3 |
| A model provider API key | Your organization's model provider. | Step 4 |

Mira needs outbound HTTPS from the server to:

- `ghcr.io` and Docker Hub, to download images.
- The Subscription Hub, for activation and periodic subscription checks.
- Your model provider, once a model is connected.
- `api.telegram.org`, if you connect a Telegram bot.
- Let's Encrypt, for the automatic certificate in the Docker Compose installation.

## Download the deployment kit

This section is only for operators who were issued the private deployment kit and a registry pull token by their Mira deployment contact. A new installation does not need it: go to [Docker Compose](./install-compose#install-from-the-public-repository) or [Kubernetes](./install-kubernetes#install-from-the-public-repository).

On the VM for a Compose installation, or on your administration workstation for Kubernetes, install the ORAS CLI. Run the following in Bash, in a new directory you can keep for this installation. The kit version matches the public application image. ORAS prompts for the token to download the private kit.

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

Keep this shell open and continue with the private kit steps for [Docker Compose](./install-compose#install-with-the-private-deployment-kit) or [Kubernetes](./install-kubernetes#install-with-the-private-deployment-kit).
