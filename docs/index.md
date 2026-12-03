---
layout: page
title: Documentation
description: Connect customer channels, manage conversations in one Inbox and sell digital products in Telegram with Mira.
---

<script setup>
function openSearch() {
  document.querySelector('#local-search button')?.click()
}
</script>

<main class="docs-hub">

<div class="hub-lead">
<div class="hub-intro">

# Mira Documentation

Run customer conversations across Telegram, Instagram, email, and your website from one Inbox. Publish posts to connected channels and sell digital products in Telegram with Stars.

<button class="hub-search" @click="openSearch"><span class="glass" aria-hidden="true"></span> Search guides and answers <kbd aria-hidden="true">/</kbd></button>

</div>

<a class="featured-guide" href="./guide/first-reviewed-reply.html">
<img src="/guide-cover.webp" alt="" width="720" height="350">
<div class="feature-caption"><span>Quickstart</span><strong>Send your first reviewed reply</strong></div>
</a>
</div>

## Start here

<div class="start-paths">
<a href="./guide/what-is-mira.html"><strong>What is Mira?</strong><span>See how a team takes a campaign from a published post to a conversation and a sale.</span></a>
<a href="./guide/deploy-mira.html"><strong>Deploy Mira</strong><span>Install Mira on a Linux server or Kubernetes cluster and open it at your own HTTPS address.</span></a>
<a href="./guide/activate-mira.html"><strong>Buy and activate Mira</strong><span>Buy a subscription on Alibaba Cloud, find your purchase key, and activate your installation.</span></a>
</div>

## Browse by task

<div class="collections">
<section class="setup">

### Installation and activation

- [Choose a deployment](./guide/deploy-mira)
- [Install with Docker Compose](./guide/install-compose)
- [Install with Kubernetes](./guide/install-kubernetes)
- [Find and activate your purchase key](./guide/activate-mira#get-the-purchase-key)
- [Connect a model provider](./guide/connect-a-model)

</section>
<section class="connect">

### Agent setup and launch

- [Create your first agent](./guide/create-an-agent)
- [Prepare agent knowledge](./guide/prepare-knowledge)
- [Test as a customer](./guide/test-your-agent)
- [Connect a Telegram bot](./guide/connect-a-channel)
- [Go live with human review](./guide/go-live)

</section>
<section class="work">

### Channel operations and sales

- [Operate across channels](./guide/operate-across-channels)
- [Sell a digital product on Telegram](./guide/sell-on-telegram)
- [Review a reply](./guide/review-a-reply)
- [Take over a conversation](./guide/human-handoff)
- [Track a product enquiry](./guide/track-an-enquiry)
- [Get help from Ask Mira](./guide/ask-mira)

</section>
</div>

<div class="hub-help">

## Troubleshooting

- [Why can’t I activate Mira?](./guide/troubleshooting#activation)
- [Why did my agent use the old answer?](./guide/troubleshooting#why-did-my-agent-use-the-old-answer)
- [Where did my customer’s message go?](./guide/troubleshooting#where-did-my-customers-message-go)
- [Was the reply actually sent?](./guide/troubleshooting#was-the-reply-actually-sent)

[See all questions](./guide/troubleshooting)

</div>
</main>
