# HereAI Doc

This repository publishes the Mira customer guides at https://docs.hereai.ai/. The homepage, theme, and guides come from the Mira project's `apps/docs` directory. This standalone site serves the guides at the domain root.

When you copy changes over from Mira, keep this site's own title, home page introduction and `outDir`. `docs/.vitepress/theme/typography.css` is a copy of Mira's `shared/design/typography.css`. Merging to `main` publishes the site.

Use Node.js 22 or later. Run `npm ci` to install dependencies, `npm run dev` for local editing, and `npm run build` to generate the site in `dist/`. Use `npm run preview` to review the build. The existing `hereai-product-docs` Cloudflare Worker serves the static output.
