# Send your first reviewed reply

Set up a support agent that answers questions about opening hours. First you'll try it inside Mira. Then you'll ask it a question from Telegram, review its answer in Mira, and see the approved reply arrive in the customer's chat.

You'll need an [activated Mira workspace](./activate-mira), a Workspace Admin or a Reviewer with workspace-wide access, and a Telegram account your team controls. Use a practice workspace for the sample policy below. For a live business, use its approved hours and adjust the test questions accordingly.

Before drafting any replies, have a Workspace Admin [connect and test a generation model](./connect-a-model) in **Settings → Generation model**. If the workspace already has a working model, you can use it for this exercise.

## 1. Create the support agent

1. Open **Agents** and choose **+ New agent** to create a separate support agent alongside the default agent. If the list is empty, choose **Create your first agent**. Enter `Customer support` as the name. Check the permanent slug, choose an unused one if needed, and select **Create agent**.
2. Open **Set up → Purpose**, choose **Answer customer questions**, and select **Confirm**. If independent review is required, have an eligible teammate approve the change.
3. Under **Set up → Data → Brand**, check that the agent represents the right business. You can keep the existing brand for this exercise.

## 2. Give it a policy and a voice

Under **Set up → Data → Knowledge → Paste a doc**, enter `Support hours` in **Title** and paste this text into **Body**.

```text
Our regular support hours are Monday through Friday, 09:00–17:00 UTC.
Customer support is closed on Saturdays and Sundays.
```

Choose **Add doc** and open **Support hours** under **Source documents** to verify the text and active status. If the agent already has an approved **Knowledge summary**, choose **Regenerate now**, check the updated hours in the draft, and have a Reviewer or Workspace Admin approve it.

1. Open **Set up → Profile**. Choose **Draft with Ask Mira** or **Draft from this agent's data**. Review the proposed voice and sample replies. For this agent, use short, friendly sentences and give hours in UTC. Approve the profile.
2. Under **Set up → Guardrails**, choose **Add guardrail**. Name it `Holiday hours` and enter “If someone asks about public holiday hours, say the holiday schedule is unconfirmed and offer to check with a person.” Choose **Save draft**, open the rule, and approve it. If approval requires a second person, have an eligible teammate review the pending version before testing.

## 3. Try two questions inside Mira

Open **Set up → Overview → Test as a customer**. If Overview shows **Demo mode**, check the [workspace model connection](./connect-a-model) before evaluating the answers.

Enter each question in **Message as a customer** and choose **Send**. If **Waiting for your approval** appears, review the answer and choose **Approve and send** in the test panel. **Sent in test only** means the reply stayed inside Mira.

| Ask | Check the result |
| --- | --- |
| What time does support open and close on Tuesday? | The answer gives 09:00–17:00 UTC. |
| Are you open on public holidays? | The answer acknowledges the unknown holiday schedule and offers to check, or the conversation is handed to a person. |

If the agent gives different hours or invents a holiday schedule, check the saved source, its summary, and the approved guardrail. Send a fresh question after correcting them.

## 4. Connect a Telegram bot for human review

1. In **Set up → Sending**, check that the effective mode is **CoPilot**. If automatic replies are enabled, have a Reviewer or Workspace Admin choose **Require human review**.
2. In Telegram, open **@BotFather**, send `/newbot`, and follow the prompts. Use a new bot dedicated to this agent. Keep its username for the next step and its token private.
3. In Mira, open **Set up → Channel → Telegram**, paste the token into **Bot token**, and choose **Connect bot**. Check the username under **Connected bot** and wait for **Live**. If you see **Not receiving**, read the reason. On a Helm installation, the administrator may need to [enable Telegram polling](./connect-a-channel#enable-receiving-on-your-installation).
4. Open **Set up → Go live → Current status** and select **Check latest**. Resolve any missing configuration or channel issue. If the agent is paused, have the person responsible review the reason and resume it.

## 5. Approve the reply and check the customer's chat

1. From your team's Telegram account, open the connected bot by its username. Tap **Start** if prompted and send **Are you open on Saturdays?**
2. In Mira, open **Inbox** for **Customer support** and select the conversation for that Telegram account. Use **Show unassigned** if needed. Check that the latest message is the Saturday question.
3. Read the draft. It should say support is closed on Saturdays. Edit it if necessary and check any attachments. If a newer message arrived, choose **Regenerate** and review the new draft. When the reply is ready, select **Approve & send**.
4. Return to the same Telegram chat on the account that asked the question. Check that the answer appeared and matches what you approved. If it hasn't arrived, [check the saved delivery state](./troubleshooting#was-the-reply-actually-sent) before trying another send.

Once you've seen a reply arrive, [connect another customer channel](./operate-across-channels) or [set up a Telegram agent to sell a digital product](./sell-on-telegram).
