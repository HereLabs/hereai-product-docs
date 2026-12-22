---
next:
  text: Review a reply
  link: /guide/review-a-reply
---

# Send your first reviewed reply

Ask “Are you open on Saturdays?” inside Mira, check the answer against your policy, then approve a reply and see it arrive in your team’s Telegram chat.

::: tip Before you start
Use an [activated workspace](./activate-mira) as a Workspace Admin or a Reviewer with workspace-wide access. A Workspace Admin needs to [connect a generation model](./connect-a-model) for generated replies. Use the sample hours in a practice workspace or substitute your own approved hours.

Steps 1–3 let you test the agent without messaging a customer. For steps 4–5, use a Telegram account your team controls and a dedicated test bot.
:::

## 1. Create the support agent

1. Open **Agents** and choose **+ New agent** to create a separate support agent alongside the default agent. If the list is empty, choose **Create your first agent**. Enter `Customer support` as the name. Check the permanent slug, choose an unused one if needed, and select **Create agent**.
2. Open **Set up → Purpose** and choose **Answer customer questions**. Check the list under **What its replies may do**, then select **Confirm reply capabilities**. If independent review is required, have an eligible teammate approve the change.

## 2. Give it a policy and a voice

Under **Set up → Data → Knowledge**, choose **Add → Paste text**. Enter `Support hours` in **Title** and paste this text into **Body**.

```text
Our regular support hours are Monday through Friday, 09:00–17:00 UTC.
Customer support is closed on Saturdays and Sundays.
```

1. Choose **Add doc**, then select the **Improve** link above the Knowledge table. Mira suggests one fact for the weekday hours and one for the weekend. Check both against the policy and choose **Approve** on each. In **Knowledge**, they now show **Yes** under **In use**. [How knowledge is reviewed](./prepare-knowledge)
2. Open **Set up → Profile** and choose **Change with Ask Mira**. Tell Mira “Our customer support assistant. Use short, friendly sentences and give hours in UTC.” Confirm the proposal to draft the profile. If Ask Mira is turned off, choose **Draft from this agent's data**. Read the draft and its sample replies, then choose **Approve**.
3. Under **Set up → Profile → Rules**, choose **Add rule**. Name it `Holiday hours` and enter “If someone asks about public holiday hours, say the holiday schedule is unconfirmed and offer to check with a person.” Choose **Save draft**, then approve the rule. If approval requires a second person, have an eligible teammate review the pending version before testing.

## 3. Try two questions inside Mira

Open **Set up → Test**. If you see **Demo mode**, check the [workspace model connection](./connect-a-model) before evaluating the answers.

Enter each question in **Message as a customer** and choose **Send**. If **Waiting for your approval** appears, review the answer and choose **Approve and send** in the test panel. **Sent in test only** means the reply stayed inside Mira.

| Ask | Check the result |
| --- | --- |
| Are you open on Saturdays? | The answer says support is closed on Saturdays. Would the short, friendly wording sound right coming from your team? |
| Are you open on public holidays? | The answer acknowledges the unknown holiday schedule and offers to check, or the conversation is handed to a person. |

If the hours are wrong, check which facts are in use in **Knowledge**. If the agent invents a holiday schedule, check the approved rule. If the facts are right but the wording feels wrong, review the voice in **Profile**. Send a fresh question after correcting them.

## 4. Connect a Telegram bot for human review

1. In **Set up → Go live → Sending**, check that the effective mode is **A person sends every reply**. If automatic replies are enabled, have a Reviewer or Workspace Admin choose **Require human review**.
2. In Telegram, open **@BotFather**, send `/newbot`, and follow the prompts. Use a new bot dedicated to this agent. Keep its username for the next step and its token private.
3. In Mira, open **Set up → Channels** and choose **Connect** in the **Telegram** row. Paste the token into **Bot token** and choose **Connect bot**. Check the username under **Connected bot** and wait for **Receiving**. If you see **Receiving off**, **Receiving delayed**, **Reconnect required** or **Not receiving**, read the reason and [check the connection](./connect-a-channel#connect-it-to-the-agent).
4. Open **Set up → Go live** and select **Refresh evidence**. Resolve any missing configuration or channel issue. If the agent is paused, have the person responsible review the reason and resume it.

## 5. Approve the reply and check the customer's chat

1. From your team's Telegram account, open the connected bot by its username. Tap **Start** if prompted and send **Are you open on Saturdays?**
2. In Mira, open **Inbox** for **Customer support** and select the conversation for that Telegram account. In a shared Inbox, use **Owner → Unassigned** if the conversation has no owner. Check that the latest message is the Saturday question.
3. Read the draft. It should say support is closed on Saturdays. Edit it if necessary and check any attachments. If a newer message arrived, choose **Regenerate** and review the new draft. When the reply is ready, select **Approve & send**.
4. Return to the same Telegram chat on the account that asked the question. Check that the answer appeared and matches what you approved. If it hasn't arrived, [check the saved delivery state](./troubleshooting#was-the-reply-actually-sent) before trying another send.

Once you've seen a reply arrive, [review the next reply](./review-a-reply), [connect another customer channel](./operate-across-channels) or [set up a Telegram agent to sell a digital product](./sell-on-telegram).
