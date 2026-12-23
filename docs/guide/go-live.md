# Go live with human review

The first live milestone is one round trip. A teammate sends a question to **Customer support** from Telegram, reviews the draft in Mira, and sees the approved answer arrive back in the same chat.

## Check the agent and the reviewer

1. Open **Agents → Customer support → Set up → Go live**. Choose **Refresh evidence**. Check the agent’s **Overview** for any unfinished preparation. In **Set up → Channels**, verify the receiving channel. An unknown status needs a check before you rely on it.
2. If the agent is paused, have an authorized teammate review why before choosing **Resume** in the **Agents** list.
3. Open **Set up → Go live → Sending** and check the effective reply mode. Use **A person sends every reply** for this walkthrough. If automatic replies are enabled, a workspace reviewer or administrator can choose **Require human review**.
4. Have the teammate who will review replies open **Inbox** and select the correct agent. If they cannot see or approve its drafts, ask a workspace admin to check their access.

**Must fix for automatic replies** lists checks for automatic sending. Keep human review on for this exercise. You still need a working channel, an approved profile and a reviewer who can approve the reply. [Turning on automatic replies](#turn-on-automatic-replies-later) is a separate decision you can make later.

## Verify the first live reply

1. Find the message you sent while [connecting Telegram](./connect-a-channel). If you have yet to send one, ask the connected bot “Are you open on Saturdays?” from an account your team controls.
2. Read the latest customer message and the proposed reply in **Inbox**. The example policy says support is closed on Saturdays. Check the text and any attachments before approving the reply that will go to this Telegram account. [Review a reply](./review-a-reply)
3. Open the same Telegram chat. Verify that the received message matches what you approved. If delivery is unclear, [check the saved delivery state](./troubleshooting#was-the-reply-actually-sent) before attempting another send.

Once someone on your team has received the reply and knows who will review the next one, share the bot's username with the customers you intend to support.

## Turn on automatic replies later

When your reviewers approve most drafts unchanged, the agent can start sending some replies on its own. Open **Set up → Go live → Sending**. **Before you can turn it on** lists what is still missing:

| What is missing | Where to settle it |
| --- | --- |
| A connected channel | [Connect a channel](./connect-a-channel) and check that it receives messages. |
| A default person for unassigned work | In the agent’s **Set up → Settings → Assignment**, choose a **Default assignee** and select **Save as pending version**. The version takes effect once it is approved. |
| Approved sending limits | A workspace admin chooses **Edit** under **Limits when Mira sends on its own**, then sets the channels and the most replies per hour. |
| The release check | A workspace admin opens **Settings → Trust Center → Readiness**, checks the evidence under **Automatic sending**, and records the review as **Ready**. The default targets include 500 approved replies accepted by the channel and messages on seven days in a row. |
| Automatic sending on this server | It was turned off for the whole installation. The person who installed Mira can allow it again on [Docker Compose](./install-compose#allow-automatic-replies) or [Kubernetes](./install-kubernetes#allow-automatic-replies). |

When nothing is left on the list, a workspace reviewer or admin chooses **Confirm automatic replies**. Recent drafts already in the Inbox can then send once their checks pass. To return to review, choose **Require human review**.

Replies on TikTok and Shopee, and replies to website enquiries, always wait for a person.
