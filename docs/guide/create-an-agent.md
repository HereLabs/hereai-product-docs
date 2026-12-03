# Create your first agent

Build a support agent that can answer “Are you open on Saturdays?” and recognize when a customer needs a person. Use the example policy in a practice workspace. In a customer-facing workspace, use your own approved hours.

<div class="agent-example" aria-label="Example agent configuration">
<div class="example-facts"><strong>Example setup</strong><dl><dt>Agent name</dt><dd>Customer support</dd><dt>Purpose</dt><dd>Answer customer questions</dd></dl></div>
<img src="/guide-cover.webp" alt="" width="320" height="200">
</div>

## Name the agent and choose its job

1. Sign in as a Workspace Admin or a Reviewer with workspace-wide access. Open **Agents**. A newly provisioned workspace already has a default agent. Choose **+ New agent** to create a separate support agent. If the list is empty, choose **Create your first agent**.
2. Set **Name** to `Customer support`. Check the suggested **Slug**, `customer-support`, and choose **Create agent**. The slug is permanent. If it is taken, enter another unused slug.
3. Under **Set up → Purpose**, choose **Answer customer questions**. Review what the agent may do in a reply and choose **Confirm**. If Mira requests another reviewer, have them review the pending change.

## Give it a brand and a source

Open **Set up → Data → Brand** and check which business this agent represents. The brand introduction describes the business and can be shared by several agents. If it needs updating, use **Data center → Brands**, check which agents use that brand, and edit its introduction there.

Under **Data → Knowledge**, add a source titled **Support hours**. Use the [sample text and source checks](./prepare-knowledge), then return here to set the agent's voice.

## Approve its profile and guardrails

1. Open **Set up → Profile**. Choose **Draft with Ask Mira** if available, or **Draft from this agent's data**. For the example, describe the agent as “Our customer support assistant. Use short, friendly sentences and give hours in UTC.”
2. Read the draft and its sample replies. Check the identity, wording and tone, then approve the version you want the agent to use. If the workspace requires independent approval, ask an eligible teammate to review it.
3. Open **Set up → Guardrails**. Give the agent a rule for missing facts, such as “If a customer asks about holiday hours and we have no published policy, say the hours are unconfirmed and offer to check with a person.” Review and approve the rule. A rule waiting for approval is still a draft.

In **Overview**, use **Continue setup** to find the next required item. For this walkthrough, [test the agent](./test-your-agent) before connecting Telegram. If Overview shows **Demo mode**, first [connect a generation model](./connect-a-model) so you can evaluate a real reply.
