# Troubleshooting

Use the symptom you can see to decide what to check next.

## Why can’t I activate Mira? {#activation}

Open your installation’s `/activate` page and enter the product authorization code from the Mira Subscription order. Select **Verify key** and check the plan, expiry, and instance before choosing **Activate this instance**. A model provider API key belongs in workspace settings after sign-in. If activation is awaiting confirmation, keep the request ID from the page so the installer or seller can trace the attempt. [Purchase and activate Mira](./activate-mira)

## Why does my model connection test fail?

In **Settings → Generation model**, check that the selected provider issued the key and that its project has billing enabled and access to the model ID you entered. When trying a replacement key, enter it before testing. If the test reports a network error, ask the installer to check that Mira can reach the provider endpoint. After a successful test, save and run a customer question through the agent. [Connect a model provider](./connect-a-model)

## Why is a setup step locked?

Look at the waiting item on **Agent setup → Overview**. Use **Go to** to open its prerequisite. Complete **Purpose**, then **Data**, then get **Profile** approved. Return to the overview to see which items are now available.

## Why did my agent use the old answer?

Check the agent name and the source’s status in **Knowledge**. A newer document may have replaced it. If your team uses a knowledge summary, compare the approved version with the draft. After review, send a **new** test question so you can check a reply generated with the current information. [Prepare agent knowledge](./prepare-knowledge)

## Where did my customer’s message go? {#where-did-my-customers-message-go}

Check which agent owns the channel. In its **Inbox**, check **Owner** and other active filters, including unassigned conversations. For Telegram, check receive status on the channel card. For email, check inbound settings and whether the sender is blocked. If you used **Test as a customer**, return to that panel on the agent’s overview to find the test exchange.

## Was the reply actually sent?

Open the exact reply in **Inbox** and read its saved delivery state. **Test reply recorded** identifies a Builder trial. **Simulated email** records a test without delivering a message. For a live reply with an unclear outcome, check the channel or recipient mailbox before deciding whether to send again. You can also ask Mira for the saved delivery state.

## Why can’t I approve this draft?

Check your role and access to the selected agent. For a customer reply, read the latest message: if the customer wrote again, use **Regenerate** and review the updated draft. For a setup change that requires independent review, ask another eligible reviewer to approve it.

## Why is a website enquiry waiting for review?

Website enquiries receive a human-reviewed email reply. Open the enquiry in **Inbox**, check the reply address and content, and confirm that the selected agent has a working Email channel. [Connect a customer channel](./connect-a-channel)
