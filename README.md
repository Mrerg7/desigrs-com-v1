# desigrs.com

Premium **domain-for-sale** landing page built with **Astro 7** + **Tailwind CSS 4**, deployed as pure **Cloudflare Workers Static Assets** (no adapter).

## Stack

- Astro 7 (static output)
- Tailwind CSS 4 via `@tailwindcss/vite`
- `@astrojs/sitemap`
- Cloudflare Images CDN for the hero visual, self-hosted 1200×630 social image
- Cloudflare Workers edge redirects for canonical URL consolidation
- `robots.txt`, `llms.txt`, `.well-known/security.txt`, `_headers`

## SEO

- Unique title (`desigrs.com — Short brandable .com domain for sale`) and meta description
- Single `<h1>` plus a proper `h2`/`h3` heading outline
- Indexable body copy: value proposition, three-step buying process, six-question FAQ
- Canonical link, `index,follow` robots meta with `max-image-preview:large`
- Open Graph + Twitter cards backed by a real 1200×630 `og-image.jpg`
- JSON-LD `@graph`: `WebSite`, `Organization`, `WebPage`, `Product` + `Offer`, `FAQPage`
- Sitemap generated at `/sitemap-index.xml`

### Canonicalisation

`src/worker.js` 301-redirects:

| Request | Redirect |
| --- | --- |
| `https://www.desigrs.com/*` | `https://desigrs.com/*` |
| `http://desigrs.com/*` | `https://desigrs.com/*` |
| `*/index.html` | the clean trailing-slash URL |

`public/_headers` adds HSTS, `nosniff`, frame/referrer/permissions policies and immutable caching for hashed `/_astro/*` assets.

## Conversion

- Hero CTA sits inside the first viewport on mobile (verified at 360 / 390 / 414 / 768 / 1440 px)
- Primary `Make an offer` mailto carries a prefilled subject and offer template
- Trust line: Escrow.com protection, fast transfer, one-business-day reply
- Sticky `Make an offer` bar on mobile, revealed only after the hero scrolls away
- Value props, buying steps, FAQ and a closing offer band

## Mobile

- `viewport` meta with `viewport-fit=cover`, `min-h-svh` hero (no address-bar layout shift)
- No horizontal scrolling and no tap target under 44 px outside inline text links
- Disclaimer and body copy ≥ 12 px with ≥ 4.5:1 contrast
- `prefers-reduced-motion` disables every animation

## Local development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build      # outputs static files to ./dist
npm run deploy     # astro build && wrangler deploy
```

`wrangler.toml` serves `./dist` from a minimal edge Worker (`src/worker.js`) and attaches both the apex and `www` custom domains.

## Domain

Production: **https://desigrs.com**

CTA routes to: `sales@desertrich.com`
