---
next:
  text: Go live with human review
  link: /guide/go-live
---

# Connect an email mailbox

Use a mailbox when customers email your team directly or when your [website enquiry form](./connect-website) needs a sender for reviewed replies. Connect the mailbox to the agent responsible for answering it.

## Connect a team mailbox

1. Open **Agents → Customer support → Set up → Channel → Email**. Choose **Generic IMAP / SMTP**. Mira uses IMAP to read incoming mail and SMTP to send replies.
2. Under **Mailbox provider**, choose **Gmail / Google Workspace**, **iCloud Mail**, or **Other / custom mail server**. Enter the **Mailbox address**, an optional sender display name, and the **Password / app password** your mail provider issued for this connection. The preset fills in the server settings for Gmail or iCloud.
3. For a custom server, enter the login username, IMAP and SMTP hosts, ports and security settings supplied by your mail administrator.
4. Choose **Connect email**. Check **Mailbox / sender** and **Last inbox sync** on the saved connection. If sync fails, correct the mailbox credentials or server settings using the reason shown.

## Verify sending and receiving

Choose **Send test email**. Open the mailbox for your signed-in Mira account and find the message. This checks outbound delivery. A result marked **Simulated email** means no message reached an external mailbox.

To check incoming mail, send “Are you open on Saturdays?” from a second mailbox to the team's connected address. Find it in **Inbox** under **Customer support**. With **CoPilot** enabled, review the draft, approve it, and confirm the answer reaches the second mailbox. If the message never appears in Mira, check **Last inbox sync** and **Blocked senders** on the Email card.

## If your deployment uses a delivery service

Under **Advanced delivery services**, choose the service your administrator configured in **Settings → Email**. The SendGrid and Cloudflare forms ask for the sender address and sending credential. Cloudflare also asks for the account ID. For a separately routed incoming address, enter **Inbound routing address** and confirm the provider routes that address to this deployment. Verify inbound and outbound delivery separately. On an existing SendGrid or Cloudflare connection, **Update token** replaces the saved sending credential.
