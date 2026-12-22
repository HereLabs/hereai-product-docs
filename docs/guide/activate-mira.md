# Buy and activate Mira

Buy a Mira Subscription on Alibaba Cloud Marketplace, copy the purchase key from your order, then enter it at your team's Mira address. One key activates one installation. Have the address supplied by your provider or deployment operator ready.

Already purchased? [Find your purchase key](#get-the-purchase-key). If your team can already sign in, go straight to [Connect a model](./connect-a-model).

## Buy the subscription

1. Sign in to Alibaba Cloud with your organization's purchasing account.
2. Open [Mira Subscription on Alibaba Cloud Marketplace](https://marketplace.alibabacloud.com/products/20220801/sgcmgj00036897.html) in a new tab. Check that the seller is **HERE AI TECHNOLOGIES AMERICAS INC.**
3. Choose the plan and subscription term, then select **Buy Now**. Review the order total and complete the purchase. Use the same account to retrieve the key.

## Get the purchase key

1. Open the [Alibaba Cloud Marketplace buyer console](https://market.console.alibabacloud.com/) and choose **Purchased Services → Mira Subscription → Details**.
2. Copy the **Product authorization code**. You can also find it in the order's license list. This is the value you will enter in Mira's **Purchase key** field.

For help finding a paid order in the buyer console, see [Alibaba Cloud's guide to using purchased SaaS products](https://www.alibabacloud.com/help/en/marketplace/user-guide/use-saas-products/).

## Activate the right installation

1. Open your Mira address. A new installation takes you to **Activate your instance**. You can also open `/activate` on that same domain.
2. Under **This Mira installation**, check the **Name** and **Instance ID** against the installation you intend to license. This matters if you run both a trial and a production installation.
3. Paste the code in **Purchase key** and select **Verify key**. Review **Purchased plan**, **Valid until**, and **Activate on**. If the plan or installation differs from your order, stop here and check the details with the buyer.
4. Select **Activate this instance** to bind the purchase. When you see **Mira is activated**, select **Sign in to Mira**.

## Sign in to your workspace

Use the account your team provided. If you're setting up a new team and the login page offers **Create a workspace**, use it to register.

- **Hosted installation with closed registration.** Ask your workspace administrator or provider for access.
- **New self-hosted installation with closed registration.** The deployment operator creates the first workspace and administrator using the [Docker Compose](./install-compose#create-the-first-administrator) or [Kubernetes](./install-kubernetes#create-the-first-administrator) instructions.

After sign-in, members with workspace-wide access can check the installation's plan and expiry under **Settings → Workspace → Subscription**.

## If activation stops

| What you see | What to do |
| --- | --- |
| **Invalid key** | Copy the authorization code again from the Mira order. Check with the buyer that the subscription is current and the key hasn't already been bound to another installation. |
| **Confirming activation** | Select **Check status**. If it stays pending, give your installation operator the **Instance ID** and **Request ID** shown on the page. Keep the purchase key in the activation form. |
| **Purchase verification is currently unavailable** | Try again later. If it persists, ask the installation operator to check connectivity to the subscription service. |
| Your review expired or the purchase details changed | Select **Verify key** again, review the current plan, target and expiration, then confirm. |

Once your workspace administrator can sign in, [connect the model your agents will use](./connect-a-model).
