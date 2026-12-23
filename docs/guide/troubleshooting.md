# Troubleshooting

Use the symptom you can see to decide what to check next.

## Why can’t I activate Mira? {#activation}

Open your installation’s `/activate` page and enter the product authorization code from the Mira Subscription order. Select **Verify key** and check the plan, expiry, and instance before choosing **Activate this instance**. A model provider API key belongs in workspace settings after sign-in. If activation is awaiting confirmation, keep the request ID from the page so the installer or seller can trace the attempt. [Purchase and activate Mira](./activate-mira)

## Why does my model connection test fail?

In **Settings → AI and connections → Generation model**, check that the selected provider issued the key and that its project has billing enabled and access to the model ID you entered. When trying a replacement key, enter it before testing. If the test reports a network error, ask the installer to check that Mira can reach the provider endpoint. After a successful test, save and run a customer question through the agent. [Connect a model provider](./connect-a-model)

## Why is a setup step locked?

Open the agent’s **Set up** page and check the next required step. You can prepare materials in **Data** while it waits for **Purpose**. Choose the purpose, finish the required data and get **Profile** approved. Check **Channels** separately to verify that messages arrive.

## Why did my agent use the old answer?

Check that you are in the right agent, then open **Set up → Data → Knowledge**.

- **Review only** under **In use** means the agent can’t answer from that document yet. Open **Improve** and approve the facts suggested from it.
- If the new text contradicts an approved fact, both are waiting in **Improve**. Choose which one the agent should use.
- If **Improve** says a fact needs an updated summary, review the new version under **Summary of eligible knowledge**.
- If the old answer is written into **Profile** or a rule, change it there too.

Then send a **new** test question so you can check a reply generated with the current information. [Prepare agent knowledge](./prepare-knowledge)

## Where did my customer’s message go? {#where-did-my-customers-message-go}

Check which agent owns the channel. In its **Inbox**, check the active filters. In a shared Inbox, check **Owner** and include unassigned conversations. For Telegram, check receive status on the channel card. For email, check **Last inbox sync**. On any channel, check whether the sender is listed in **Blocked senders** under **Set up → Go live → Sending**. For a test exchange, return to **Set up → Test** for that agent.

## Was the reply actually sent?

Open the exact reply in **Inbox** and read its saved delivery state. **Test reply recorded** identifies a Builder trial. **Simulated email** records a test without delivering a message. For a live reply with an unclear outcome, check the channel or recipient mailbox before deciding whether to send again. You can also ask Mira for the saved delivery state.

## Why can’t I approve this draft?

Check your role and access to the selected agent. For a customer reply, read the latest message: if the customer wrote again, use **Regenerate** and review the updated draft. If Mira flags a claim or says the reply violates a hard rule, [settle the warning](./review-a-reply#settle-what-mira-flags) first. For a setup change that requires independent review, ask another eligible reviewer to approve it.

## Why can’t I turn on automatic replies?

Open **Set up → Go live → Sending** and read **Before you can turn it on**. Each line names what is missing and links to the page that settles it. If the list says this server has not enabled automatic sending, it was turned off for the whole installation. The person who installed Mira can allow it again on [Docker Compose](./install-compose#allow-automatic-replies) or [Kubernetes](./install-kubernetes#allow-automatic-replies). [Turn on automatic replies](./go-live#turn-on-automatic-replies-later)

## Why is a website enquiry waiting for review?

Website enquiries receive a human-reviewed email reply. Open the enquiry in **Inbox**, check the reply address and content, and confirm that the selected agent has a working Email channel. [Verify email sending and receiving](./connect-email#verify-sending-and-receiving). If the enquiry never reached the Inbox, [check the published website form](./connect-website#share-and-verify-the-saved-form).
