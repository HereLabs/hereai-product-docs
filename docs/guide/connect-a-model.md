# Connect a model

Connect a model provider once for the workspace so your agents can generate replies. A **workspace administrator** enters the provider's API key in Mira. The purchase key used to activate the Mira installation belongs to a separate step.

## Get a provider key

This walkthrough uses OpenAI. If your organization already has a funded API project and a key for Mira, go straight to the workspace settings below.

1. In your OpenAI API organization, open the billing overview. For a new prepaid account, add payment details, choose the credit amount, review automatic recharge, and confirm. API usage has its own billing, separate from your ChatGPT subscription. [OpenAI billing instructions](https://help.openai.com/en/articles/8264644-setting-up-and-managing-prepaid-api-billing)
2. Select the project that should pay for Mira's requests. Open its **API Keys** settings and select **Create new secret key**. Give it a recognizable name such as `mira-support`. The key needs permission to call your chosen model and endpoint. [OpenAI project and key settings](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform)
3. Copy the secret when it appears and store it in your team's secret manager. In Mira, enter it only in the **API key** field.

## Set up text generation in Mira

Open **Settings → AI and connections → Generation model** in the workspace you want to configure. Under **Model & API key**, enter these values for a direct OpenAI connection using Chat Completions.

| Field | Value for this example |
| --- | --- |
| **API** | **OpenAI (Chat Completions)** |
| **Provider** | `openai` (selected automatically with the API) |
| **Model id** | The exact model ID enabled for your project, for example `gpt-4o-mini` if available |
| **Base URL (optional)** | Leave blank to use OpenAI's default endpoint. |
| **API key** | Paste the project key you just created. |
| **Reasoning model** | Leave unchecked for this example. |

For a model that uses the Responses API, choose **OpenAI (Responses, reasoning + tools)** and enter a compatible model ID. For an OpenAI-compatible Chat Completions provider, keep the Chat Completions selection and use that provider's model ID, key, and base URL. Mira appends `v1/chat/completions` to the base URL.

## Test and save

1. With the new key in the form, select **Test connection**. Mira sends a small model request using the values you entered. The provider may bill this request.
2. When **Connection succeeded.** appears, select **Save**. Look for **Saved** and **Key set**. On a later visit the secret field will be empty. Leaving it blank when saving keeps the current key.
3. If you already have an agent, [test it with a customer question](./test-your-agent) to check the reply against your source. If this is a new workspace, follow [Send your first reviewed reply](./first-reviewed-reply) to create a support agent and try it from Telegram.

## If the connection test fails

| Symptom | What to check |
| --- | --- |
| **Requires admin access.** | Ask a workspace administrator to open **Settings → AI and connections → Generation model**. |
| Authentication or model-access error | Confirm that the key belongs to the intended provider project, can call the selected endpoint, and has access to the exact model ID. |
| Billing or quota error | Check the API organization's credit balance, usage limits and rate limits. A new credit purchase can take a few minutes to appear. |
| You changed the model or endpoint, but the test still uses the previous one | With an empty key field, **Test connection** checks the saved configuration. Enter the matching key to test the edited fields before saving. |
