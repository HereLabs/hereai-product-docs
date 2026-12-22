# Sell a digital product on Telegram

Sell a recording through a private chat with your Telegram bot. The customer asks to buy it, your team reviews the sale in Mira, and the bot sends a Stars invoice. The recording goes to the customer after Telegram confirms payment.

You'll need a Workspace Admin or a Reviewer with workspace-wide access, a working workspace model, a Telegram bot dedicated to the sales agent, and a small MP3 you own. **Set up → Test** simulates purchases. Paying a live bot spends real Stars. [Set up an agent and send your first reviewed reply](./first-reviewed-reply)

## Prepare the product

1. In **Data center → Products**, choose **New product**. Name it `Guided Breathing`, describe what the buyer gets (for example, “A five-minute guided breathing recording”), and select **Create**.
2. Open the product's **Details → Telegram Stars price**. Enter a whole number from 1 to 100,000 in **Stars**, then choose **Set Stars price**. Check the saved amount. This is what appears on the Telegram invoice.
3. Open **Media → Add paid files** and upload the MP3. Check that it shows **Locked**. If you want to offer a free sample, upload a separate short clip with **Add media**.

## Set up the sales agent

1. In **Agents**, open your sales agent or choose **+ New agent** to create one. Under **Set up → Purpose**, choose **Sell paid content in chat**. Check that **Sell paid content** is ticked under **What its replies may do** and select **Confirm reply capabilities**. If a second reviewer is required, wait for approval.
2. Open **Set up → Data → Products** and choose **Add products**. Tick **Guided Breathing** and select **Add 1**. If the agent already has products, choose **Edit → Add → From the workspace's products** first. The agent needs a product before you can draft and approve its **Profile**.
3. With an approved profile, check **Set up → Go live → Sending** for **A person sends every reply** and **Set up → Channels → Telegram** for **Receiving**. [Connect your Telegram bot](./connect-a-channel)

## Review the order and collect payment

1. From a customer's Telegram account, open the bot's private chat and send “I'd like to buy Guided Breathing.” Asking for a price or preview alone won't start an order.
2. In **Inbox**, open that customer's draft. Check the sale notice for the product, Stars amount and paid file count. Choose **Approve & send** when they match. The customer receives the reply, then an invoice payable for 24 hours.
3. The customer opens the invoice, checks the amount and taps **Pay** to confirm in Telegram. Once payment succeeds, they can open the receipt and play the delivered recording in the same chat. [Telegram's guide to paying for digital goods](https://core.telegram.org/bots/payments-stars)
4. In Mira, check the Inbox sale notice for the paid amount and **files sent**. In **Data center → Transactions**, filter by agent and find the customer's purchase in `XTR`, Telegram's currency code for Stars.

If Mira reports a missing price or paid file, correct the product before approving. If the sale notice says the customer already paid, approving resends the files at no charge. If payment succeeded but a file is missing, check the invoice and use **Send files again** when offered. For a full refund, a Reviewer or Workspace Admin can choose **Refund** and confirm. The customer keeps any files already delivered.
