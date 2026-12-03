# Go live with human review

The first live milestone is one round trip. A teammate sends a question to **Customer support** from Telegram, reviews the draft in Mira, and sees the approved answer arrive back in the same chat.

## Check the agent and the reviewer

1. Open **Agents → Customer support → Set up → Go live**. In **Current status**, choose **Check latest**. Read **Configuration**, **Preparation** and **Channel health**. Follow the suggested next action for missing setup, then check again.
2. If the agent is paused, have an authorized teammate review why before choosing **Resume** in the **Agents** list.
3. Open **Set up → Sending** and check the effective reply mode. Use **CoPilot** for this walkthrough. If automatic replies are enabled, a workspace reviewer or administrator can choose **Require human review**.
4. Have the teammate who will review replies open **Inbox** and select the correct agent. If they cannot see or approve its drafts, ask a workspace admin to check their access.

The **Launch report** lists checks for **AutoPilot**. You can run the human-reviewed Telegram exchange in CoPilot. If you later want automatic replies, review the blocking items and the proposed sending limits before changing **Sending**.

## Verify the first live reply

1. Find the message you sent while [connecting Telegram](./connect-a-channel). If you have yet to send one, ask the connected bot “Are you open on Saturdays?” from an account your team controls.
2. Read the latest customer message and the proposed reply in **Inbox**. The example policy says support is closed on Saturdays. Check the text and any attachments before approving the reply that will go to this Telegram account. [Review a reply](./review-a-reply)
3. Open the same Telegram chat. Verify that the received message matches what you approved. If delivery is unclear, [check the saved delivery state](./troubleshooting#was-the-reply-actually-sent) before attempting another send.

Once someone on your team has received the reply and knows who will review the next one, share the bot's username with the customers you intend to support.
