---
next:
  text: Go live with human review
  link: /guide/go-live
---

# Publish a website enquiry form

A visitor submits a question and an email address. **Customer support** receives the enquiry in Mira, and a teammate reviews the reply before it goes to the visitor by email. First [connect and test the agent's email mailbox](./connect-email).

## Configure the public form

1. As a Workspace Admin, open **Agents → Customer support → Set up → Channels** and choose **Connect** in the **Website** row.
2. In **Appearance & wording**, choose a display name, visitor languages and the wording for each language. For the receipt, tell the visitor where to look for a response, for example “We received your enquiry. Our team will reply by email.”
3. Under **Services & questions**, check the options visitors will see. For a simple English form, use a service such as **Customer support** and ask for the question the visitor wants answered.
4. Use the preview to check the wording and button colour. A single service is selected automatically. With several services, select each one to see its questions. Open **Publishing & limits**, review the request limits, and select **Enable public enquiries**.
5. For a standalone page, leave **Allowed embedding origins** empty. For an embedded form, enter the website's exact HTTPS origin, such as `https://www.example.com`, on its own line. Check the review box and choose **Save website settings**.

## Share and verify the saved form

Open **Share & embed → Open public page**. To publish it, use the **Standalone page** URL or give the website owner the saved **Embed code** to install on the allowed site.

Before linking the page from your main navigation, submit “Are you open on Saturdays?” with a mailbox you control. Check the receipt shown to the visitor, find the enquiry in the agent's **Inbox**, and verify its reply address. [Review the draft](./review-a-reply), approve it, and check the mailbox for the reply. If you're embedding the form, run this test from the actual website as well.
