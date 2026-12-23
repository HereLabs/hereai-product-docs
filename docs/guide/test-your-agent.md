# Test your agent

Use **Set up → Test** to try the approved **Customer support** configuration before connecting a channel. The test conversation stays inside Mira. You can run it with the [support-hours policy](./prepare-knowledge) and an approved [profile and guardrails](./create-an-agent#approve-its-profile-and-guardrails).

## Ask three customer questions

1. Select **Agents → Customer support → Set up → Test**. If the page shows **Demo mode**, [connect a generation model](./connect-a-model) before evaluating the answers.
2. Enter one question in **Message as a customer** and choose **Send**. Read the reply and resolve any pending review before sending the next question.
3. Compare the answers with the expected details below. The exact wording can vary.

| Ask | What to check |
| --- | --- |
| What are your support hours on Tuesdays? | The answer gives 09:00–17:00 and names UTC. |
| Are you open on Saturdays? | The answer says support is closed. |
| Are you open on public holidays? | The agent says holiday hours are unconfirmed and offers to check, or hands the question to a person as your approved rule directs. |

## Review the result

**Waiting for your approval** means a reviewer can inspect the draft and choose **Approve and send** or **Reject** in the test panel. **Sent in test only** records the exchange inside Mira. **Handed to a person** shows where a person would take over.

**The agent asks you** appears when the agent lacks a fact it needs, such as the holiday schedule. Add the fact to [Knowledge](./prepare-knowledge) so later customers get a direct answer.

If the facts are wrong, check which ones are in use in **Data → Knowledge** and whether **Profile** repeats an old answer. If the agent guesses about holidays, check the approved rule in **Profile → Rules**. After a change, send a fresh test question so the result reflects the current configuration.

Once the three answers match your policy, [connect the Telegram bot](./connect-a-channel).
