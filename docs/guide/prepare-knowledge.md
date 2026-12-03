# Prepare agent knowledge

Give **Customer support** one source that you can use to verify its replies. The practice policy below covers ordinary weekdays and weekends. It leaves public holidays open so you can test how the agent handles an unknown.

## Add the support-hours policy

1. Open **Agents → Customer support → Set up → Data → Knowledge**.
2. Under **Paste a doc**, enter `Support hours` in **Title**. Paste these two sentences into **Body**.

   > Our regular support hours are Monday through Friday, 09:00–17:00 UTC. Customer support is closed on Saturdays and Sundays.

3. Choose **Add doc**. Under **Source documents**, find **Support hours**, open it, and check the text and active status. Documents belong to the selected agent.

If you already have a policy file, use **Upload .md / .txt** on the same page. Check **Source documents** for the saved file before trying an upload again.

## Check which information is in use

If **Knowledge summary** is available, open **Approved** to read the summary currently in use. Before the first approval, replies use the documents directly. After changing a source, choose **Regenerate now** if you need a fresh summary. Compare the **Draft** with its source, including the time zone. Resolve any conflicting hours before a Reviewer or Workspace Admin chooses **Approve**.

## Try the policy

Finish the [profile and guardrails](./create-an-agent#approve-its-profile-and-guardrails), then ask “Are you open on Saturdays?” in [Test as a customer](./test-your-agent). The reply should say support is closed. If it gives different hours, check for another active policy or an older approved summary.

## When the policy changes

Add the revised policy as a new document with a distinct title and open its preview to check the text. On the previous source, open **Governance**, select the new document under **Replaced by**, and choose **Save governance**. Mira skips the replaced source. If your team uses an approved summary, regenerate it, review the changed lines, and approve the corrected version. Send a fresh test question about the changed fact and compare the answer with the new source before using it with customers.
