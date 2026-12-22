# Prepare agent knowledge

Give **Customer support** one source that you can use to verify its replies. The practice policy below covers ordinary weekdays and weekends. It leaves public holidays open so you can test how the agent handles an unknown.

Mira keeps the text you add as a private original and suggests separate facts from it. Once a Reviewer or Workspace Admin approves a fact, the agent can use it in replies.

## Add the support-hours policy

1. Open **Agents → Customer support → Set up → Data → Knowledge**.
2. Choose **Add → Paste text**. Enter `Support hours` in **Title** and paste these two sentences into **Body**.

   > Our regular support hours are Monday through Friday, 09:00–17:00 UTC. Customer support is closed on Saturdays and Sundays.

3. Choose **Add doc**. **Support hours** appears in the table with **Review only** under **In use**, because replies never read the original.

If you already have a policy file, choose **Add → Upload files** and select your `.md` or `.txt` files. Their text goes through the same review.

## Approve the facts

1. Select the **Improve** link above the Knowledge table. Mira takes a moment to sort the new source, then lists its suggestions under **To improve**.
2. The practice policy gives two decisions, one for the weekday hours and one for the weekend. Compare each suggestion with the passage quoted from the source. Choose **Approve** if the fact applies to all customers. Choose **Edit wording** to correct it first, or **Discard** to leave it out.
3. Return to **Knowledge**. Each approved fact has its own row with **Yes** under **In use**.

**Recently approved knowledge** in **Improve** shows whether replies can use a fact.

| State | What it means |
| --- | --- |
| **In use** | New replies can use the fact. |
| **Needs an updated summary** | The agent replies from an approved knowledge summary that doesn’t include the fact yet. In **Knowledge**, open **Summary of eligible knowledge**. If there is no draft, choose **Regenerate now**. Compare the draft with its sources, resolve any conflicts, and choose **Approve**. |
| **Unavailable for replies** | The fact was turned off, replaced or deleted, or its dates exclude it. Open its row in **Knowledge** to check. |

## Try the policy

Finish the [profile and guardrails](./create-an-agent#approve-its-profile-and-guardrails), then ask “Are you open on Saturdays?” in [Set up → Test](./test-your-agent). The reply should say support is closed. If it gives different hours, look for another fact in use that says so, and check whether the profile repeats old hours.

To see what a single fact changes, choose **Retest with a new customer** below it in **Improve** and enter a question. **Before learning** shows the answer without the fact, and **After learning** shows the answer with it. Nothing is sent to customers.

## When the policy changes

1. Add the revised text as a new document, for example “Our regular support hours are now Monday through Friday, 08:00–18:00 UTC.”
2. Open **Improve**. A suggestion that disagrees with a fact in use appears as a **Conflict**. Choose **Use this instead** to replace the current fact, or **Keep this** to leave it in place. The replacement applies to new replies right away, so add a future change once it takes effect.
3. If the agent’s **Profile** repeats the old hours, change them there too.
4. Send a fresh test question about the changed fact and compare the answer with the new source before using it with customers.

If a change you added isn’t listed, open **Suggestions left out**. Mira leaves out a passage when it can’t tell whom or when it applies to, for example when the start date appears only in the title. Add the text again with that condition in the sentence itself.

To retire a fact without replacing it, open its row in **Knowledge** and choose **Stop using**. The same row can record an owner and the dates when the fact takes effect, needs review or expires.

## Read pages from your website

Choose **Add → Read a website**, enter the address under **Your website** and select **Ingest**. Each page becomes its own document, and replies can use it as soon as it is saved. Open the new rows, check the text with **Read**, and choose **Stop using** for any page the agent shouldn’t answer from.

Website reading runs on Docker Compose installations. On Kubernetes, paste the text or upload files instead.
