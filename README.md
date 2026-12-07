# CheckAEO agent Worker

Serve a markdown twin of every page of your site to AI agents, with no code changes to the site itself. Built on [`@checkaeo/agent`](https://www.npmjs.com/package/@checkaeo/agent).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/abhinavcdev/checkaeo-agent-worker)

Once deployed:

1. **Optional:** paste your CheckAEO API key (Dashboard → your site → Agent traffic) when asked for `CHECKAEO_KEY`, to see which AI agents read your pages.
2. In the Cloudflare dashboard, open the Worker → **Settings → Domains & Routes → Add route**: `yoursite.com/*` on your zone. The site must be proxied by Cloudflare (orange cloud).
3. Check it: `curl https://yoursite.com/pricing.md` and `curl -H 'accept: text/markdown' https://yoursite.com/pricing`.

What it does: `/any/page.md` and `Accept: text/markdown` return clean markdown with front matter; HTML pages get a `<link rel="alternate" type="text/markdown">` tag and `Link` header; `/llms.txt` is generated from your sitemap if you don't have one. Everything else passes straight through to your origin.

Want to try it before adding a route? Set the `ORIGIN` variable to your site (for example `https://example.com`) and open the Worker's workers.dev URL.
