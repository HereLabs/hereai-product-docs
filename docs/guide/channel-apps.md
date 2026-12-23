---
next:
  text: Operate across channels
  link: /guide/operate-across-channels
---

# Set up Instagram, TikTok and Shopee

Each of these channels reaches Mira through an app that your company registers on that platform. The person who installed Mira sets it up once. After that, each agent [connects its own account or shop](./operate-across-channels#connect-the-channels-your-customers-use).

The platform has to approve your use first, which can take days or weeks, so start with that.

| Channel | What the platform approves | Allow outbound HTTPS to |
| --- | --- | --- |
| [Instagram](#instagram) | Your business and your app | `graph.facebook.com` |
| [TikTok](#tiktok) | Your use of its Business Messaging API | `business-api.tiktok.com` |
| [Shopee](#shopee) | Your seller account, your app and your use of its Chat API | `partner.shopeemobile.com` |

In the addresses below, replace `mira.example.com` with your Mira hostname. Meta and TikTok deliver messages to that hostname, so it must be reachable from the internet.

Each channel has its own settings in Mira. With Docker Compose they go in [`.env`](./install-compose#optional-settings). With Kubernetes they go in [`my-values.yaml` and `channel-secrets.yaml`](./install-kubernetes#optional-settings). Those links show how to apply them and restart Mira.

## Instagram

You need a Meta business portfolio, and an Instagram professional account for each agent. [Meta’s guide](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/get-started) shows the screens for steps 1 to 4.

1. In Meta’s [App Dashboard](https://developers.facebook.com/apps/), create an app that belongs to your business portfolio, with the use case **Manage messaging & content on Instagram**.
2. In the app, open **Use cases → Manage messaging & content on Instagram → Customize → API setup with Unified login**. Under **Configure your app**, select **Create new configuration**.
3. Open the configuration preview, select **Edit permissions** and keep only what your agents need:
   - `instagram_basic` and `instagram_manage_messages` for direct messages.
   - `instagram_manage_comments` for comments on the account’s posts.
   - `instagram_content_publish` for publishing posts.
4. Select **Use this configuration**. Under **Redirect URL**, enter `https://mira.example.com/api/channels/instagram/oauth/callback` and select **Save**.
5. Save the [Instagram settings](#instagram-settings) in Mira and restart it.
6. Back in **API setup with Unified login**, open **Configure webhooks**. Enter `https://mira.example.com/api/channels/instagram/webhook` and your verify token. Meta checks both at once, so Mira must already be running with the new settings. Subscribe to `messages`, and to `comments` if your agents should receive them.
7. Publish the app. Meta asks for business verification first. To receive comments, or to connect an account whose owner has no role on the app, also request Advanced Access under **Complete App Review**.
8. In the Instagram app’s settings, turn on **Allow access to messages** for the account. Then connect it to its agent.

### Instagram settings

- **App ID and secret:** the Meta app’s, from **App settings → Basic**. Meta also shows an Instagram app ID and secret in some places. Those don’t work here.
- **Login configuration ID:** the ID of the configuration you created.
- **Webhook verify token:** generate one with `openssl rand -hex 32`.

::: code-group

```ini [.env]
INSTAGRAM_ENABLED=true
INSTAGRAM_APP_ID=
INSTAGRAM_APP_SECRET=
INSTAGRAM_LOGIN_CONFIG_ID=
INSTAGRAM_WEBHOOK_VERIFY_TOKEN=
# Set to true if your agents publish posts to Instagram.
INSTAGRAM_PUBLISHING_ENABLED=false
```

```yaml [my-values.yaml]
instagram:
  enabled: true
  # Keep the quotes around the ID.
  loginConfigId: "1234567890123456"
  # Set to true if your agents publish posts to Instagram.
  publishingEnabled: false
```

```yaml [channel-secrets.yaml]
stringData:
  instagram-app-id: "your app ID"
  instagram-app-secret: "your app secret"
  instagram-webhook-verify-token: "your verify token"
```

:::

## TikTok

Direct messages use TikTok’s Business Messaging API, which TikTok opens to your app after a security and privacy review. It is not available for TikTok accounts registered in the European Economic Area, Switzerland or the UK. Accounts registered in the US need a second review. [TikTok’s requirements](https://business-api.tiktok.com/portal/docs/access-to-business-messaging-api/v1.3)

1. In the TikTok API for Business portal, [create a developer app](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3) with the **TikTok Accounts** permission. Upload an app logo. Without a logo, TikTok shows an error to the person who connects an account.
2. When the app is approved, [request the Business Messaging API](https://business-api.tiktok.com/portal/docs/access-to-business-messaging-api/v1.3) with its app ID. TikTok starts the review within 10 working days and sends its questions by email.
3. Open **My Apps → App Detail → Basic Information**. Under **TikTok account holder redirect URLs**, add `https://mira.example.com/api/channels/tiktok/callback` exactly as written, without a slash at the end.
4. On the same page, find the **TikTok account holder authorization URL**. It names the permissions an account is asked for. Check that `message.list.read` and `message.list.send` are among them.
5. Save the [TikTok settings](#tiktok-settings) in Mira and restart it.
6. [Tell TikTok where to deliver direct messages.](#deliver-tiktok-messages-to-mira)
7. In the TikTok app’s privacy settings, let everyone send the account direct messages. Then connect it to its agent.

When the app’s permissions change later, TikTok issues a new authorization URL. Save it in Mira, restart, and connect each account again.

### TikTok settings

- **App ID and secret:** from **Basic Information**.
- **Authorization URL:** the whole **TikTok account holder authorization URL** from the same page.

::: code-group

```ini [.env]
TIKTOK_APP_ID=
TIKTOK_APP_SECRET=
TIKTOK_AUTHORIZATION_URL=
# To publish posts, enter your Mira address here once TikTok has verified it.
TIKTOK_MEDIA_BASE_URL=
```

```yaml [my-values.yaml]
tiktok:
  enabled: true
  authorizationUrl: "your authorization URL"
  # Set to true to publish posts, once TikTok has verified your hostname.
  publishingEnabled: false
```

```yaml [channel-secrets.yaml]
stringData:
  tiktok-app-id: "your app ID"
  tiktok-app-secret: "your app secret"
```

:::

### Deliver TikTok messages to Mira

Do this once, after Mira has restarted with the TikTok settings. Save this as `tiktok-webhook.json`, with your app’s ID and secret:

```json
{
  "app_id": "your app ID",
  "secret": "your app secret",
  "event_type": "DIRECT_MESSAGE",
  "callback_url": "https://mira.example.com/api/channels/tiktok/webhook"
}
```

Send it to TikTok, then delete the file, because it holds the secret. `"code": 0` in the answer means that TikTok accepted the address.

```bash
curl -sS -H 'Content-Type: application/json' -d @tiktok-webhook.json https://business-api.tiktok.com/open_api/v1.3/business/webhook/update/
rm tiktok-webhook.json
```

### Publish posts to TikTok

Ask TikTok for photo and video publishing under the app’s **TikTok Accounts** permission. TikTok downloads each file from Mira, so it also has to confirm that the hostname is yours. [Add your hostname as a domain and verify it](https://business-api.tiktok.com/portal/docs/manage-url-properties/v1.3) with a DNS TXT record. Then turn publishing on in the [TikTok settings](#tiktok-settings): `TIKTOK_MEDIA_BASE_URL=https://mira.example.com` in `.env`, or `publishingEnabled: true` in `my-values.yaml`.

## Shopee

You need a seller account on Shopee Open Platform, either **Individual Seller** or **Registered Business Seller**. Shopee sets [different requirements for each market](https://open.shopee.com/developer-guide/12). Mira does not support Shopee’s Brazilian platform yet.

1. Ask Shopee for access to its Chat API by [raising a ticket](https://open.shopee.com/faq?top=162&sub=166&page=1&faq=243). Say that your team answers buyers from Mira and that a person approves every reply. Shopee reviews the request within 5 to 7 working days, and emails you a form to confirm.
2. [Create an app](https://open.shopee.com/developer-guide/14) of the type **Seller In-house System**. Set its **Live Redirect URL Domain** to your Mira hostname.
3. Select **Go Live** and complete the form. Declare the public IP address from which your Mira server connects to the internet. Shopee reviews the app in about a day.
4. Save the [Shopee settings](#shopee-settings) in Mira and restart it.
5. [Connect the shop to the workspace](./operate-across-channels#connect-the-channels-your-customers-use), then choose it in its agent’s **Shopee** row. The seller decides how long the authorization lasts, up to 365 days. When the shop shows **Reconnect needed**, select **Reconnect**.

### Shopee settings

Copy the **Live Partner_id** and **Live Key** from the app’s **App Key** section. The test values don’t work with real shops.

::: code-group

```ini [.env]
SHOPEE_PARTNER_ID=
SHOPEE_PARTNER_KEY=
SHOPEE_API_URL=https://partner.shopeemobile.com
SHOPEE_AUTHORIZATION_URL=https://open.shopee.com/auth
```

```yaml [my-values.yaml]
shopee:
  enabled: true
  apiUrl: https://partner.shopeemobile.com
  authorizationUrl: https://open.shopee.com/auth
```

```yaml [channel-secrets.yaml]
stringData:
  shopee-partner-id: "your Live Partner_id"
  shopee-partner-key: "your Live Key"
```

:::

For a developer account in Mainland China, use `https://openplatform.shopee.cn` and `https://open.shopee.cn/auth` as the two addresses, and allow outbound HTTPS to `openplatform.shopee.cn`.

## If a channel does not come up

| What you see | What to check |
| --- | --- |
| Mira does not start after you added the settings | Its log names the setting to correct. Read `docker compose logs --tail=100 api` or `kubectl -n mira logs deployment/mira-api`. |
| The channel’s row says that it is disabled on this server, or asks for your deployment administrator | A setting is missing or mistyped. On Docker Compose, also check that you ran `docker compose up -d` after changing `.env`. |
| Meta can’t validate the callback URL or verify token | Mira must be running, reachable from the internet and using the same verify token. |
| The TikTok row shows **Permission required** next to **Direct messages** | The authorization URL in Mira lacks the message permissions, or the account did not grant them. Save the current URL, restart Mira and connect the account again. |
| Shopee says that the domain of `redirect_uri` is not consistent | Set **Live Redirect URL Domain** in the Shopee app to your Mira hostname. |
