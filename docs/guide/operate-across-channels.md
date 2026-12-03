# Operate across channels

A customer might discover your product in a Telegram post, ask a question by Instagram direct message, or request a quote on your website. Connect each channel to the agent responsible for it. Your team can then review the conversations in one Inbox and follow each one through to a reply, a quotation, or a paid Telegram order.

## Connect the channels your customers use

Under **Agents**, select the agent. For the first exchange, check that **Set up → Sending** shows **CoPilot** for human review. Then open **Set up → Channel**.

| Channel | Connect it | Check from the customer’s side |
| --- | --- | --- |
| Telegram | On **Telegram**, paste the bot token and choose **Connect bot**. Wait for **Live**. [Connect a Telegram bot](./connect-a-channel) | Open the bot by username from a team-controlled Telegram account and send a question. After review, the answer should appear in that same chat. |
| Instagram | On **Instagram**, follow the sign-in steps below for your installation. | Send a direct message from a second account. Find the message in Mira, approve a reply, and check the same Instagram thread. |
| Email | On **Email**, connect the team mailbox and check **Last inbox sync**. [Connect an email mailbox](./connect-email) | Email the connected address from another mailbox. Review the reply in Mira and check the sender’s mailbox for it. |
| Website | Connect the agent’s email first. On **Website**, configure the form and publish its standalone page or embed it on your site. [Publish a website enquiry form](./connect-website) | Submit the form with a mailbox you control. Check the on-page receipt, then review the reply in Mira and look for it by email. |

For an installation that uses an Instagram username and password, enable direct messages in [Docker Compose](./install-compose#enable-instagram-direct-messages) or [Helm](./install-kubernetes#enable-instagram-direct-messages). Mira starts the Instagram connection process with the API.

On the Instagram tab, **Sign in to Instagram** connects a local session for direct messages. Enter the authenticator code if prompted, check the verified username and numeric account ID, and select **Confirm connection**. Look for **Last inbox check**. If your installation shows **Connect Instagram**, authorize a professional account with Meta. Use **Retry activation** if Mira reports that incoming message delivery still needs confirmation. Publishing to Instagram requires a Meta connection with publishing enabled and the account’s publishing permission.

## Bring readers from a post into a conversation

1. To publish on Telegram, open the agent’s **Telegram** tab. Under **Marketing channel**, enter your broadcast channel and select **Verify channel**. Check **Verified target**, then set the **Chat button on posts** text to something readers can act on, such as “Ask about this product.”
2. Open the agent’s **Reach customers → Content Studio**. Create a post, review its copy and any image, and choose **Approve draft**. Under **Destinations**, choose the available Telegram channel or Instagram account for this post. Review the preview for each selected destination before publishing. On Telegram, include the chat button to let readers open the agent’s bot.
3. Open the published post on the selected channel. If Mira shows an unknown result, check the channel, then use **Publishing → Verify delivery** before trying again. When a reader uses the Telegram button to start a conversation, look for **Came from** in the Inbox. It identifies the post where the reader entered the chat.

## Work the Inbox and confirm the outcome

Open **Inbox**. Use **Agent** and **Owner** to focus the queue. If you are looking for a new message, choose **Show unassigned** when offered. The **Channel** filter offers Telegram, Email, and Instagram. To find a form submission, clear this filter, select the agent, and open the conversation marked **Website enquiry**. Check **Reply by email** for the visitor’s submitted address.

- **Answer a question.** Check the latest customer message, review the draft, and select **Approve & send**. For your first exchange on a channel, open the recipient’s chat or mailbox to confirm the reply arrived. [Review a reply](./review-a-reply)
- **Prepare a quote.** Open **Create or link an enquiry**, record the requested items and quantities, and follow up on missing details before preparing the quotation. [Track a product enquiry](./track-an-enquiry)
- **Close a Telegram sale.** Review the product and Stars amount in the Inbox before approving the sale. After the buyer pays in Telegram, check paid-file delivery in the conversation and the sale in **Data center → Transactions**. [Sell a digital product on Telegram](./sell-on-telegram)
