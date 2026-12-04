---
prev:
  text: Deploy Mira
  link: /guide/deploy-mira
next:
  text: Buy a subscription and activate Mira
  link: /guide/activate-mira
---

# Install on Kubernetes

Install the versioned Mira Helm chart in its own namespace. This walkthrough uses a DNS hostname, cert-manager and the PostgreSQL database included with the chart. Your team's ingress serves both the Mira workspace and its documentation.

## Install from the public repository

Use Kubernetes 1.31 or later with Linux AMD64 capacity, Helm, kubectl and a ReadWriteOnce StorageClass. Point your hostname at an ingress controller configured to redirect HTTP to HTTPS. Check `kubectl config current-context` before creating resources.

Download the [public Helm chart](https://github.com/HereLabs/hereai-release/tree/09c2ffc79293ef1be2356b834c764c480aa4c248/helm/mira). On a fresh installation, create a dedicated namespace and database Secret once:

```bash
git clone https://github.com/HereLabs/hereai-release.git
cd hereai-release
git switch --detach 09c2ffc79293ef1be2356b834c764c480aa4c248
kubectl create namespace mira
openssl rand -hex 32 | tr -d '\n' | kubectl -n mira create secret generic mira-secrets --from-file=postgres-password=/dev/stdin
```

Provision a TLS Secret named `mira-tls` for your hostname in the same namespace. In the repository root, create `my-values.yaml` with your actual hostname, Subscription Hub HTTPS URL and ingress class:

```yaml
host: mira.example.com
activation:
  hubUrl: https://hub.example.com
ingress:
  className: traefik
  tlsSecret: mira-tls
```

The chart pulls `ghcr.io/herelabs/hereai-release:1.3.1` anonymously. It uses the cluster’s default StorageClass unless you set `storageClassName` in your values file.

```bash
helm upgrade --install mira ./helm/mira -n mira -f my-values.yaml --wait --timeout 15m
kubectl -n mira get pods,pvc,ingress
```

Open `https://<your-hostname>/healthz/ready` and check for HTTP 200. Continue to [create the first administrator](#create-the-first-administrator).

## Install with the private deployment kit

Use the following procedure if your deployment uses the private OCI chart and kit.

### Prepare the cluster

- Use Kubernetes 1.25 or later, `kubectl` and Helm 3.8 or later. Check `kubectl config current-context` before creating resources.
- Point your Mira hostname at the ingress controller. Have a working cert-manager `ClusterIssuer` for this host and a storage class that provisions ReadWriteOnce volumes. You can list them with `kubectl get clusterissuer,storageclass,ingressclass`.
- Allow image pulls from the registry and outbound HTTPS from Mira to the Subscription Hub. Ensure the ingress passes the original HTTPS scheme through to Mira.
- [Download the deployment kit](./deploy-mira#download-the-deployment-kit). Continue in the same Bash shell on your administration workstation with `MIRA_RELEASE` and `REGISTRY_USER` set.

If you use a managed PostgreSQL database, a certificate you supply yourself, or an internal IPv4 address without DNS, follow the matching values examples in the kit's `operations/install-kubernetes.md`.

### Give the cluster access to the release

Use Linux AMD64 nodes for the public application image. Kubernetes can pull it anonymously. Helm uses your registry token on the administration workstation to download the private chart. Create the namespace on a new installation. If your administrator already created it, start with the registry sign-in.

```bash
kubectl create namespace mira
helm registry login ghcr.io --username "$REGISTRY_USER"
```

If you enable backups, configure `image.pullSecrets` with a registry Secret in the Mira namespace that grants access to the private backup image. The kit’s `operations/backup-restore.md` covers backup setup.

### Configure the database and hostname

For the included PostgreSQL database, store a new random password under the Secret key `postgres-password`. Generate a long random hex password in your password manager. Hex characters are safe to use in the connection string. Paste that saved password at the hidden prompt.

```bash
DB_PASSWORD_FILE=$(mktemp)
read -rs -p 'Database password: ' DB_PASSWORD
echo
printf '%s' "$DB_PASSWORD" > "$DB_PASSWORD_FILE"
unset DB_PASSWORD
kubectl -n mira create secret generic mira-secrets \
  --from-file=postgres-password="$DB_PASSWORD_FILE"
rm "$DB_PASSWORD_FILE"
```

Create `my-values.yaml` with your actual host, Subscription Hub and cluster resource names. The values below assume Traefik with its CRDs installed. For another ingress controller, set `ingress.className` to its class, set `ingress.traefikRedirect.enabled: false` and configure the controller to redirect HTTP to HTTPS.

```bash
read -r -p 'Mira hostname (without https://): ' MIRA_HOST
read -r -p 'Subscription Hub HTTPS base URL: ' HUB_URL
read -r -p 'StorageClass name: ' STORAGE_CLASS
read -r -p 'ClusterIssuer name: ' CLUSTER_ISSUER
cat > my-values.yaml <<YAML
host: "$MIRA_HOST"
activation:
  required: true
  hubUrl: "$HUB_URL"
image:
  repository: ghcr.io/herelabs/hereai-release
  tag: "1.3.1"
storageClassName: "$STORAGE_CLASS"
ingress:
  className: traefik
  certManager:
    clusterIssuer: "$CLUSTER_ISSUER"
YAML
```

If you plan to follow the [Telegram walkthrough](./connect-a-channel), add the following to your values file. It lets the API receive messages for bots that your team connects in Mira. Keep a single API replica for Telegram polling.

```yaml
api:
  telegramPollingEnabled: true
```

After sign-in, a workspace administrator can [connect a model](./connect-a-model) in Settings. If you supply a deployment-wide default for replies, use `llm-api-key` and `reply-model-policy-json` in `mira-secrets`. Roll the API pods to pick up later changes to those Secret values.

### Enable Instagram direct messages

If your team will sign in with an Instagram username and password, add this configuration to `my-values.yaml`. Merge `instagram` into the existing `api` block if you also enabled Telegram.

```yaml
api:
  instagram:
    enabled: true
    provider: instagrapi
    inboundEnabled: true
```

Use one API replica. The API pod starts the included Python process and stores signed-in sessions on the keys PVC. Allow outbound HTTPS to Instagram. After the rollout, [connect your agent’s Instagram account](./operate-across-channels#connect-the-channels-your-customers-use).

If you already run a separate Instagram bridge, keep its settings during a routine upgrade. To move existing accounts to the bundled process, follow the migration steps in the kit’s `operations/install-kubernetes.md` before switching providers or signing in again.

### Install the chart and verify HTTPS

```bash
helm install mira oci://ghcr.io/herelabs/charts/mira \
  --version "$MIRA_RELEASE" --namespace mira --values my-values.yaml
kubectl -n mira rollout status deployment/mira-api --timeout=600s
kubectl -n mira get pods,pvc,ingress
curl -fsS -o /dev/null -w 'Readiness HTTP %{http_code}\n' "https://$MIRA_HOST/healthz/ready"
```

Expect the rollout to complete, the persistent volumes to show `Bound`, and readiness to return HTTP `200`. Open the Mira hostname in your browser and confirm the fresh installation shows the activation screen.

| If you see… | Check |
| --- | --- |
| `ImagePullBackOff` | Check the failing pod’s image and events. For the Mira application, verify the repository and tag above, node architecture and network access to GHCR. |
| A pending database or API pod | Run `kubectl -n mira get pvc`. An unbound claim points to the storage class or its provisioner. |
| A TLS error | Check that DNS reaches the ingress, then run `kubectl -n mira get certificate` to see whether the issuer has provided a certificate. |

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

Look for `Provisioned tenant` followed by the administrator's email. Before storing customer data, configure and test encrypted backups for the database, key ring and uploads. Private kit users can follow `operations/backup-restore.md`.

If the instance is awaiting activation, [activate your Mira subscription](./activate-mira). Once active, sign in with the administrator account.
