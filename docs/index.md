---
layout: page
title: HereAI Doc
description: Connect customer channels, manage conversations in one Inbox and sell digital products in Telegram with Mira.
---

<script setup>
import { onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'

let observer
function openSearch(event) {
  const opener = event.currentTarget
  const button = document.querySelector('#local-search button')
  if (!button) return
  observer?.disconnect()
  // VitePress mounts the local search box directly under body, outside this page.
  observer = new MutationObserver(records => {
    if (!records.some(record => [...record.removedNodes].some(node =>
      node instanceof Element && node.matches('.VPLocalSearchBox')))) return
    observer.disconnect()
    if (opener.isConnected && document.activeElement === document.body) opener.focus({ preventScroll: true })
  })
  observer.observe(document.body, { childList: true })
  button.click()
}
onBeforeUnmount(() => observer?.disconnect())
</script>

<main class="docs-hub">

<div class="hub-lead">
<div class="hub-intro">

# HereAI Doc

Run customer conversations across Telegram, Instagram, email, and your website from one Inbox. Publish posts to connected channels and sell digital products in Telegram with Stars.

<button class="hub-search" @click="openSearch"><span class="glass" aria-hidden="true"></span> Search guides and answers <kbd aria-hidden="true">/</kbd></button>

</div>

<section class="featured-guide" aria-labelledby="first-reply-guide">
<img class="guide-cover" :src="withBase('/guide-cover.webp')" width="720" height="480" alt="" />
<div class="guide-preview">
<h2 id="first-reply-guide">Send your first reviewed reply</h2>
<dl class="reply-example">
  <dt>Customer</dt>
  <dd>Are you open on Saturdays?</dd>
  <dt>Sample draft</dt>
  <dd>We’re closed on Saturdays. You can reach us Monday to Friday, 09:00–17:00 UTC.</dd>
</dl>
<a href="./guide/first-reviewed-reply.html">Open the first reply guide</a>
</div>
</section>
</div>

## Start here

<nav class="start-paths" aria-label="Start here">
<a href="./guide/what-is-mira.html"><strong>What is Mira?</strong><span>Follow a studio from a buyer’s first message to their next visit.</span></a>
<a href="./guide/deploy-mira.html"><strong>Deploy Mira</strong><span>Install Mira on a Linux server or Kubernetes cluster and open it at your own HTTPS address.</span></a>
<a href="./guide/activate-mira.html"><strong>Buy and activate Mira</strong><span>Buy a subscription on Alibaba Cloud, find your purchase key, and activate your installation.</span></a>
</nav>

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
- [Set up → Test](./guide/test-your-agent)
- [Connect a Telegram bot](./guide/connect-a-channel)
- [Go live with human review](./guide/go-live)

</section>
<section class="work">

### Inbox, CRM and Performance

- [Operate across channels](./guide/operate-across-channels)
- [Publish a post](./guide/publish-a-post)
- [CRM contact history and notes](./guide/operate-across-channels#crm-customer-history-and-handoff-notes)
- [Read Performance reports](./guide/operate-across-channels#performance-reports-and-the-daily-briefing)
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
