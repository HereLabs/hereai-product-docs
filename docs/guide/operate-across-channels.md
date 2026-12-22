# Operate across channels

A customer might discover your product in a Telegram post, ask a question by Instagram direct message, or request a quote on your website. Connect each channel to the agent responsible for it. Your team can then review the conversations in one Inbox and follow each one through to a reply, a quotation, or a paid Telegram order.

## Connect the channels your customers use

Under **Agents**, select the agent. For the first exchange, check that **Set up → Go live → Sending** shows **A person sends every reply** for human review. Then open **Set up → Channels** and choose **Connect** in the channel’s row.

| Channel | Connect it | Check from the customer’s side |
| --- | --- | --- |
| Telegram | Paste the bot token and choose **Connect bot**. Wait for **Receiving**. [Connect a Telegram bot](./connect-a-channel) | Open the bot by username from a team-controlled Telegram account and send a question. After review, the answer should appear in that same chat. |
| Instagram | Select **Connect Instagram** and authorize a professional account through Meta. | Send a direct message from a second account. Find the message in Mira, approve a reply, and check the same Instagram thread. |
| Email | Connect the team mailbox and check **Last inbox sync**. [Connect an email mailbox](./connect-email) | Email the connected address from another mailbox. Review the reply in Mira and check the sender’s mailbox for it. |
| Website | Connect the agent’s email first. Then configure the form and publish its standalone page or embed it on your site. [Publish a website enquiry form](./connect-website) | Submit the form with a mailbox you control. Check the on-page receipt, then review the reply in Mira and look for it by email. |
| TikTok | Select **Connect with TikTok** and authorize the business account this agent represents. | Send a direct message from a second account. Find the message in Mira, approve a reply, and check the same TikTok conversation. |
| Shopee | Connect the shop to the workspace first. In **Data center → Sources**, choose **Add data → Connect a database or API**, set **Source type** to **Shopee shop**, and select **Connect Shopee shop**. Then choose the shop in the agent’s **Shopee** row and select **Answer buyers in Inbox**. | Ask a question from a buyer account. Mira checks the shop’s chat about once a minute. Approve a reply and check the same Shopee chat. |

Instagram, TikTok and Shopee also need an app from that platform, set up once for your installation. If a row asks for your deployment administrator, share the [Docker Compose](./install-compose#enable-instagram-direct-messages) or [Kubernetes](./install-kubernetes#enable-instagram-direct-messages) instructions with the person who installed Mira.

**Instagram.** Share exactly one professional account when Meta asks. Use **Retry activation** if Mira reports that incoming message delivery still needs confirmation. Comments on the account’s posts also arrive in the Inbox. Your reply reaches the commenter as a private message, and Instagram accepts one per comment, within seven days. If an account connected earlier receives no comments, choose **Reconnect to receive comments**.

**TikTok and Shopee.** A person approves every reply on these channels, whatever the agent’s sending mode. TikTok accepts a reply within 48 hours of the customer’s message.

## Bring readers from a post into a conversation

1. In Telegram, make the agent’s bot an administrator of your broadcast channel with permission to post. In Mira, open the **Telegram** row under **Set up → Channels**. Under **Marketing channel**, enter the channel and select **Verify channel**. Check **Verified target**, then set the **Chat button on posts** text to something readers can act on, such as “Ask about this product.”
2. [Write and publish the post](./publish-a-post). For Telegram, include the chat button so readers can open the agent’s bot.
3. When a reader uses the button to start a conversation, look for **Came from** in the Inbox. It identifies the post where the reader entered the chat. **Content** in the sidebar shows how many people each post brought.

## Work the Inbox and confirm the outcome

Open **Inbox** and select the agent. In a shared Inbox, **Owner** shows your assigned work. Choose **Owner → Unassigned** to find a new conversation without an owner. Use the channel tabs to narrow the queue. Website form submissions are under **Website**. Check **Reply by email** for the visitor’s submitted address.

- **Answer a question.** Check the latest customer message, review the draft, and select **Approve & send**. For your first exchange on a channel, open the recipient’s chat or mailbox to confirm the reply arrived. [Review a reply](./review-a-reply)
- **Prepare a quote.** In **Enquiries and quotations**, open the existing enquiry or choose **New enquiry**. Record the requested items and quantities, and follow up on missing details before preparing the quotation. [Track a product enquiry](./track-an-enquiry)
- **Close a Telegram sale.** Review the product and Stars amount in the Inbox before approving the sale. After the buyer pays in Telegram, check paid-file delivery in the conversation and the sale in **Data center → Transactions**. [Sell a digital product on Telegram](./sell-on-telegram)
- **Keep a promise.** Below the conversation, open **Follow-ups**, enter the date and topic, and choose **Add follow-up**. On that day it appears in the Inbox under **Follow-ups due**.

## CRM customer history and handoff notes

In **CRM → Contacts**, select the customer to see their messages and purchases in one timeline. **Tags and note** shows the same tags and conversation note as the Inbox. If several agents know this customer, choose one under **Kept with**. **Save handoff note** updates that note, and **Add to timeline** adds a separate note to the relationship history. On outbound messages, check the delivery label before assuming the buyer received a reply.

## Performance reports and the daily Briefing

- **Operations** shows current work alongside period results. A message can still need a reply after a simulated email. First reply time requires a channel acceptance linked to the customer message.
- **Journey** compares each group with its previous period. Buyers may have first written before this period, so subtracting buyers from writers cannot tell you how many people dropped out.
- **Content**, in the sidebar, shows the views, likes and comments each post received and the people who came through its chat button.
- **Briefing** preserves the figures at the time of writing. Its links open current reports. Check the date range before comparing numbers.
- On **Home**, **No edits or handoffs** includes drafts approved unchanged by a person. A team that reviews every reply can still score highly here. Check **Inbox → Status → Auto-sent** to see replies sent automatically.
