---
next:
  text: Go live with human review
  link: /guide/go-live
---

# Connect a Telegram bot

Use a Telegram bot that your team controls to receive the first real message for **Customer support**. Have the agent's profile approved and run the [customer tests](./test-your-agent) before sharing the bot with anyone.

## Get a bot token

In Telegram, open **@BotFather**, send `/newbot`, and follow the prompts to choose a display name and an available bot username. Save the username for your test and keep the token private. [Telegram's guide to obtaining a bot token](https://core.telegram.org/bots/tutorial#obtain-your-bot-token)

Use a bot dedicated to this agent. If another service is reading messages for the same bot, use a new bot for this walkthrough.

## Connect it to the agent

1. Open **Agents → Customer support → Set up → Channels** and choose **Connect** in the **Telegram** row.
2. Paste the token into **Bot token** and choose **Connect bot**.
3. Under **Connected bot**, check the displayed username. **Starting** means Mira is checking whether it can receive messages. Wait for **Receiving**.
4. If the card shows **Receiving off**, **Receiving delayed**, **Reconnect required** or **Not receiving**, read the reason. A rejected token needs a valid token from BotFather. If Mira can’t reach Telegram, ask the person who installed it to allow outbound HTTPS to `api.telegram.org`.

The **Marketing channel** field is for publishing posts. A direct conversation with the bot only needs the bot connection.

## Check the first incoming message

Open **Set up → Go live → Sending** and confirm that **Customer support** shows **A person sends every reply**. From a Telegram account your team controls, open the bot by its username, tap **Start** if prompted, and send “Are you open on Saturdays?” In Mira, open **Inbox** and find the conversation for that agent and account.

Keep the message open. [Go live with a reviewed reply](./go-live) walks you through checking the draft and verifying what arrived in Telegram.

For customers who contact you through a mailbox or a form, see [Connect an email mailbox](./connect-email) or [Publish a website enquiry form](./connect-website).
