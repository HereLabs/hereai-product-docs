---
next:
  text: Go live with human review
  link: /guide/go-live
---

# Connect an email mailbox

Use a mailbox when customers email your team directly or when your [website enquiry form](./connect-website) needs a sender for reviewed replies. Connect the mailbox to the agent responsible for answering it.

## Connect a team mailbox

1. Open **Agents → Customer support → Set up → Channels** and choose **Connect** in the **Email** row. Choose **Generic IMAP / SMTP**. Mira uses IMAP to read incoming mail and SMTP to send replies.
2. Under **Mailbox provider**, choose **Gmail / Google Workspace**, **iCloud Mail**, or **Other / custom mail server**. Enter the **Mailbox address**, an optional sender display name, and the **Password / app password** your mail provider issued for this connection. The preset fills in the server settings for Gmail or iCloud.
3. For a custom server, enter the login username, IMAP and SMTP hosts, ports and security settings supplied by your mail administrator.
4. Choose **Connect email**. Check **Mailbox / sender** and **Last inbox sync** on the saved connection. If sync fails, correct the mailbox credentials or server settings using the reason shown.

## Verify sending and receiving

Choose **Send test email**. Open the mailbox for your signed-in Mira account and find the message. This checks outbound delivery. A result marked **Simulated email** means no message reached an external mailbox.

To check incoming mail, send “Are you open on Saturdays?” from a second mailbox to the team's connected address. Find it in **Inbox** under **Customer support**. If **Sending** shows **A person sends every reply**, review the draft, approve it, and confirm the answer reaches the second mailbox. If the message never appears in Mira, check **Last inbox sync** on the Email card and **Blocked senders** under **Set up → Go live → Sending**.

## If your deployment uses a delivery service

Under **Advanced delivery services**, choose the service your administrator configured in **Settings → AI and connections → Email**. The SendGrid and Cloudflare forms ask for the sender address and sending credential. SendGrid only sends. To receive messages, connect an IMAP mailbox or use a website enquiry form. Cloudflare also asks for the account ID. For a separately routed incoming address, enter Cloudflare’s **Inbound routing address** and confirm the provider routes that address to this deployment. Verify inbound and outbound delivery separately. On an existing SendGrid or Cloudflare connection, **Update token** replaces the saved sending credential.

## If your mail server is on your private network

Mira does not connect to a mail server whose host resolves only to a private address, such as 10.x, 172.16–31.x or 192.168.x. Sync then fails with **Mailbox host resolves only to private, loopback, link-local, or reserved addresses.** If the server is on your own network, ask the administrator who installed Mira to allow it:

- **Docker Compose:** in `hereai-release`, run `git pull`. Add `EMAIL_ALLOW_PRIVATE_MAIL_HOSTS=true` to `compose/.env`, then run `docker compose up -d` in `compose`.
- **Kubernetes:** in `hereai-release`, run `git pull`. Add `mailboxAllowPrivateNetworkHosts: true` to `my-values.yaml`, then run the `helm upgrade` command from [Upgrade](./install-kubernetes#upgrade).

Then check **Last inbox sync** on the Email card again. Loopback and reserved addresses stay refused whatever the setting says.
