---
prev:
  text: Deploy Mira
  link: /guide/deploy-mira
next:
  text: Buy a subscription and activate Mira
  link: /guide/activate-mira
---

# Install on Kubernetes

Install one Mira instance and its PostgreSQL database into their own namespace with the public Helm chart. Your ingress serves both the Mira workspace and its documentation. When you finish, you'll have a working address and an account for the first administrator.

## Prepare the cluster

- Use Kubernetes 1.31 or later with Linux AMD64 nodes, `kubectl` and Helm 3. Check `kubectl config current-context` before creating resources.
- Have a StorageClass that provisions ReadWriteOnce volumes. The chart requests 19 GiB in total. List the classes with `kubectl get storageclass,ingressclass`.
- Point your Mira hostname at an ingress controller that redirects HTTP to HTTPS.
- Allow outbound HTTPS to `ghcr.io` and Docker Hub for images, and to `subs.hereai.ai`, the HereAI Subscription Hub, for activation.

## Install Mira

Download the [public Helm chart](https://github.com/HereLabs/hereai-release/tree/main/helm/mira). On a fresh installation, create a dedicated namespace and the database password Secret. Run the last command once, on first install only.

```bash
git clone https://github.com/HereLabs/hereai-release.git
cd hereai-release
kubectl create namespace mira
openssl rand -hex 32 | tr -d '\n' | kubectl -n mira create secret generic mira-secrets --from-file=postgres-password=/dev/stdin
```

### Provide the HTTPS certificate

The chart expects a TLS Secret named `mira-tls` in the same namespace. If you already have a certificate and key for the hostname, create the Secret from them:

```bash
kubectl -n mira create secret tls mira-tls --cert=fullchain.pem --key=privkey.pem
```

If the cluster runs cert-manager, let it issue the certificate. Replace the hostname and the issuer name, then apply the manifest with `kubectl apply -f`.

```yaml
apiVersion: cert-manager.io/v1
kind: Certificate
metadata:
  name: mira-tls
  namespace: mira
spec:
  secretName: mira-tls
  dnsNames: [mira.example.com]
  issuerRef:
    kind: ClusterIssuer
    name: letsencrypt
```

### Install the chart

In the repository root, create `my-values.yaml` with your actual hostname and ingress class:

```yaml
host: mira.example.com
ingress:
  className: traefik
  tlsSecret: mira-tls
```

The chart pulls `ghcr.io/herelabs/hereai-release` anonymously and enables Telegram receiving. It uses the cluster’s default StorageClass unless you set `storageClassName` in your values file.

```bash
helm upgrade --install mira ./helm/mira -n mira -f my-values.yaml --wait --timeout 15m
kubectl -n mira get pods,pvc,ingress
```

Expect both pods `Running`, three volume claims `Bound` and the ingress showing your hostname. Then check the address your team will use. Replace the hostname with yours.

```bash
curl -fsS -o /dev/null -w 'Readiness HTTP %{http_code}\n' https://mira.example.com/healthz/ready
```

Expect `Readiness HTTP 200`. Open the address in a browser and confirm the new installation shows **Activate your instance**.

| If you see… | Check |
| --- | --- |
| A pod that stays `Pending` | Run `kubectl -n mira describe pod <name>`. An unbound volume claim points to the StorageClass or its provisioner. No matching node means the cluster has no Linux AMD64 node. |
| `ImagePullBackOff` | Check the failing pod’s events, the node architecture and network access to GHCR and Docker Hub. |
| A TLS error | Check that DNS reaches the ingress and that the `mira-tls` Secret exists in the `mira` namespace and covers the hostname. |
| Activation reports **Purchase verification is currently unavailable** | Mira cannot reach the Subscription Hub. Allow outbound HTTPS from the cluster to `subs.hereai.ai`. |

## Create the first administrator

On a new self-hosted installation with the default registration settings, the deployment operator creates the first workspace and administrator from the CLI. You can do this before or after activating the installation. Team sign-in requires both a valid activation and a Mira account.

Choose the person responsible for managing this installation. On a fresh database, the first account created with the provisioning command receives System Admin access. Open a shell in the running pod:

```bash
kubectl -n mira exec -it deployment/mira-api -- bash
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

Look for `Provisioned tenant` followed by the administrator's email.

If the instance is awaiting activation, [activate your Mira subscription](./activate-mira). Once active, sign in with the administrator account.

## Optional settings

These settings go in `my-values.yaml`. After a change, run the `helm upgrade` command from [Install the chart](#install-the-chart) again. If you installed 1.3.1 or earlier, [upgrade](#upgrade) first.

### Automatic replies {#allow-automatic-replies}

An agent can send replies on its own once it passes the release check and a reviewer [turns that on for it](./go-live#turn-on-automatic-replies-later). To have a person approve every reply on this installation, whatever is chosen for an agent, set:

```yaml
autoSendEnabled: false
```

### Instagram, TikTok and Shopee {#enable-instagram-direct-messages}

Each of these channels needs an app that you register on that platform. [Set up Instagram, TikTok and Shopee](./channel-apps) takes you through it and names the settings to save here.

The credentials from that app go in the `mira-secrets` Secret. Write them to a file named `channel-secrets.yaml`, with quotes around each value. This example is for Shopee:

```yaml
stringData:
  shopee-partner-id: "1234567"
  shopee-partner-key: "your Live Key"
```

Add them to the Secret, then delete the file:

```bash
kubectl -n mira patch secret mira-secrets --patch-file channel-secrets.yaml
rm channel-secrets.yaml
```

Turn the channel on in `my-values.yaml`, then run the `helm upgrade` command. If a credential is missing from the Secret, the command stops and names it, and Mira keeps running as before.

```yaml
shopee:
  enabled: true
```

To replace a credential later, change the Secret the same way and restart Mira with `kubectl -n mira rollout restart deployment/mira-api`.

### A mail server on your private network

To let agents use a mailbox on a server at 10.x, 172.16–31.x or 192.168.x, set `mailboxAllowPrivateNetworkHosts: true`.

## Back up

Set up backups before you store customer data. An installation has three things to keep: the database, the key ring in `/keys` and the uploads in `/blobs`. Losing the key ring makes saved credentials, such as model API keys and channel tokens, unreadable. Also keep `my-values.yaml` and the `mira-secrets` Secret.

Take the database and the files through `kubectl`, and store the output away from the cluster:

```bash
kubectl -n mira exec mira-postgres-0 -- pg_dump -U mira -d mira --format=custom > mira-db.dump
kubectl -n mira exec deployment/mira-api -- tar -czf - -C / keys blobs > mira-files.tgz
```

For recovery, use your cluster's volume backup tooling for the three volume claims, and test it before you rely on it.

## Upgrade

Take a backup first. A new release migrates the database when it starts.

**From 1.3.1 or earlier,** two defaults change:

- Automatic replies are now allowed. If they were already turned on for an agent, it starts sending to customers by itself once it passes the release check. To keep a person approving every reply, add `autoSendEnabled: false` to `my-values.yaml` before you upgrade.
- **Read a website** in Knowledge now works. A website that was added earlier and never read is read after the upgrade.

```bash
cd hereai-release
git pull
helm upgrade --install mira ./helm/mira -n mira -f my-values.yaml --wait --timeout 15m
```

Your values file, volume claims and Secrets stay in place.
