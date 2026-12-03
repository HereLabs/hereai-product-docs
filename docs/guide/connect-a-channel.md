---
next:
  text: Go live with human review
  link: /guide/go-live
---

# Connect a Telegram bot

Use a Telegram bot that your team controls to receive the first real message for **Customer support**. Have the agent's profile approved and run the [customer tests](./test-your-agent) before sharing the bot with anyone.

## Enable receiving on your installation

The customer Docker Compose release enables Telegram polling. On Kubernetes, the Mira chart defaults to polling off. For a new Helm installation, set [the Telegram option in your values file](./install-kubernetes#configure-the-database-and-hostname) before installing.

For an existing Helm installation, ask the administrator to set `api.telegramPollingEnabled: true` in the values used to deploy Mira. Apply the change with the current chart version, release name, namespace and all existing configuration overrides. If you installed with the Kubernetes guide, the following uses its release name and namespace. Set `MIRA_RELEASE` to the currently installed chart version and include any additional values files or overrides your installation uses.

```bash
helm upgrade mira oci://ghcr.io/herelabs/charts/mira \
  --version "$MIRA_RELEASE" --namespace mira --values my-values.yaml
kubectl -n mira rollout status deployment/mira-api
```

Mira needs outbound HTTPS access to `api.telegram.org`. Confirm that your team can open the same public HTTPS Mira address configured at installation.

## Get a bot token

In Telegram, open **@BotFather**, send `/newbot`, and follow the prompts to choose a display name and an available bot username. Save the username for your test and keep the token private. [Telegram's guide to obtaining a bot token](https://core.telegram.org/bots/tutorial#obtain-your-bot-token)

Use a bot dedicated to this agent. If another service is reading messages for the same bot, use a new bot for this walkthrough.

## Connect it to the agent

1. Open **Agents → Customer support → Set up → Channel → Telegram**.
2. Paste the token into **Bot token** and choose **Connect bot**.
3. Under **Connected bot**, check the displayed username. **Starting** means Mira is checking whether it can receive messages. Wait for **Live**.
4. If the card shows **Not receiving**, read the reason. A rejected token needs a valid token from BotFather. If receiving is turned off on the server, check the installation settings above and wait for the API rollout to finish.

The **Marketing channel** field is for publishing posts. A direct conversation with the bot only needs the bot connection.

## Check the first incoming message

Open **Set up → Sending** and confirm that **Customer support** is in **CoPilot** for human review. From a Telegram account your team controls, open the bot by its username, tap **Start** if prompted, and send “Are you open on Saturdays?” In Mira, open **Inbox** and find the conversation for that agent and account.

Keep the message open. [Go live with a reviewed reply](./go-live) walks you through checking the draft and verifying what arrived in Telegram.

For customers who contact you through a mailbox or a form, see [Connect an email mailbox](./connect-email) or [Publish a website enquiry form](./connect-website).
