import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'HereAI Doc',
  outDir: '../dist',
  description: 'Connect channels, run customer conversations, and sell digital products in Telegram with Mira.',
  lang: 'en-US',
  head: [['link', { rel: 'icon', href: '/here-ai-favicon.svg' }]],
  themeConfig: {
    outline: { label: 'On this page' },
    docFooter: { prev: 'Previous guide', next: 'Next guide' },
    logo: '/here-ai-mark.png',
    nav: [
      { text: 'Getting started', link: '/guide/first-reviewed-reply' },
      { text: 'Channel operations', link: '/guide/operate-across-channels' },
      { text: 'Troubleshooting', link: '/guide/troubleshooting' },
    ],
    search: { provider: 'local' },
    sidebar: {
      '/guide/': [{
        text: 'Introduction',
        items: [
          { text: 'What is Mira?', link: '/guide/what-is-mira' },
          { text: 'Send your first reviewed reply', link: '/guide/first-reviewed-reply' },
        ],
      }, {
        text: 'Installation and activation',
        items: [
          { text: 'Deploy Mira', link: '/guide/deploy-mira' },
          { text: 'Install with Docker Compose', link: '/guide/install-compose' },
          { text: 'Install with Kubernetes', link: '/guide/install-kubernetes' },
          { text: 'Buy and activate Mira', link: '/guide/activate-mira' },
          { text: 'Connect a model provider', link: '/guide/connect-a-model' },
        ],
      }, {
        text: 'Set up an agent',
        items: [
          { text: 'Create your first agent', link: '/guide/create-an-agent' },
          { text: 'Prepare agent knowledge', link: '/guide/prepare-knowledge' },
          { text: 'Test your agent', link: '/guide/test-your-agent' },
        ],
      }, {
        text: 'Connect & launch',
        items: [
          { text: 'Connect a Telegram bot', link: '/guide/connect-a-channel' },
          { text: 'Connect email', link: '/guide/connect-email' },
          { text: 'Connect a website', link: '/guide/connect-website' },
          { text: 'Set up Instagram, TikTok and Shopee', link: '/guide/channel-apps' },
          { text: 'Go live with human review', link: '/guide/go-live' },
        ],
      }, {
        text: 'Channel operations and sales',
        items: [
          { text: 'Channels, CRM and Performance', link: '/guide/operate-across-channels' },
          { text: 'Publish a post', link: '/guide/publish-a-post' },
          { text: 'Sell a digital product on Telegram', link: '/guide/sell-on-telegram' },
          { text: 'Review a reply', link: '/guide/review-a-reply' },
          { text: 'Take over a conversation', link: '/guide/human-handoff' },
          { text: 'Track a product enquiry', link: '/guide/track-an-enquiry' },
        ],
      }, {
        text: 'Get help',
        items: [
          { text: 'Ask Mira', link: '/guide/ask-mira' },
          { text: 'Troubleshooting', link: '/guide/troubleshooting' },
        ],
      }],
    },
  },
})
