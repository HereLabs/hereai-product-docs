# Create your first agent

Build a support agent that can answer “Are you open on Saturdays?” and recognize when a customer needs a person. Use the example policy in a practice workspace. In a customer-facing workspace, use your own approved hours.

<div class="agent-example" aria-label="Example agent configuration">
<div class="example-facts"><strong>Example setup</strong><dl><dt>Agent name</dt><dd>Customer support</dd><dt>Purpose</dt><dd>Answer customer questions</dd></dl></div>
<img src="/guide-cover.webp" alt="" width="320" height="200">
</div>

## Name the agent and choose its job

1. Sign in as a Workspace Admin or a Reviewer with workspace-wide access. Open **Agents**. A newly provisioned workspace already has a default agent. Choose **+ New agent** to create a separate support agent. If the list is empty, choose **Create your first agent**.
2. Set **Name** to `Customer support`. Check the suggested **Slug**, `customer-support`, and choose **Create agent**. The slug is permanent. If it is taken, enter another unused slug.
3. Under **Set up → Purpose**, choose **Answer customer questions**. Review the list under **What its replies may do** and choose **Confirm reply capabilities**. If Mira requests another reviewer, have them review the pending change.

## Give it something to answer from

Under **Set up → Data → Knowledge**, add a source titled **Support hours** and approve the facts Mira suggests from it. Use the [sample text and steps](./prepare-knowledge), then return here to set the agent's voice.

**Data → Brand** sets which business the agent represents and supplies the logo for its quotations. Replies don't read the brand introduction, so put anything customers ask about in **Knowledge**.

## Approve its profile and guardrails

1. Open **Set up → Profile** and choose **Change with Ask Mira**. Describe the agent, for example “Our customer support assistant. Use short, friendly sentences and give hours in UTC.” Check the proposal Mira shows and confirm it to start the draft. If Ask Mira is turned off, choose **Draft from this agent's data**.
2. Read the draft and its sample replies. Check the identity, wording and tone, then choose **Approve** for the version you want the agent to use. If the workspace requires independent approval, ask an eligible teammate to review it.
3. Open **Set up → Profile → Rules** and choose **Add rule**. Give the agent a rule for missing facts, such as “If a customer asks about holiday hours and we have no published policy, say the hours are unconfirmed and offer to check with a person.” Choose **Save draft**, then approve the rule. The agent follows it once it is approved.

On the agent’s **Overview**, open the suggested next step. **Set up** also marks the next required item. For this walkthrough, [test the agent](./test-your-agent) before connecting Telegram. If Overview shows **Demo mode**, first [connect a generation model](./connect-a-model) so you can evaluate a real reply.
