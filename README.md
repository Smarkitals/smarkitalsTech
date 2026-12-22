# smarkitalstech.com

Website for **Smarkitals Technologies India Pvt. Ltd.**, built with Astro as a static site.
It shares the Smarkitals Group design system (type, spacing, components) with a cobalt
Technologies accent, and replaces the previous single-page site.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: positioning, problems we fix, services, Merceton, process, benefits, leadership |
| `/services/` and `/services/<slug>/` | Seven services (the five from the previous site, plus ERP and product delivery) |
| `/products/` and `/products/merceton/` | Software products; only confirmed Merceton features are listed |
| `/approach/` | Six-step process, ways to engage, principles, working with Smarkitals Strategist |
| `/about/` | Company, leadership, Smarkitals Group sister businesses |
| `/contact/` | Inquiry form (prefilled with `?interest=<slug>`) and email |
| `/privacy/`, `/terms/` | Holding pages until approved policy text is added (noindex, not in sitemap) |
| `/404.html`, `/sitemap.xml`, `/robots.txt` | |

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds to dist/ and runs scripts/verify-build.mjs
npm run preview
```

`npm run build` fails if a page has more or fewer than one H1, a duplicate title or
description, a non-self canonical, invalid JSON-LD, an image without alt or dimensions, a
broken internal link, or a sitemap entry that doesn't exist.

## Editing content

Everything visitors read lives in `src/content/`:

- `site.ts` — company name, disclosure, **contact email/phone/address**, social links, sister-site URLs
- `services.ts` — every service page (copy, deliverables, steps, FAQs, metadata). `status: 'draft'` hides one everywhere
- `products.ts` — Merceton and draft products. Only `published` features are shown
- `process.ts` — the six-step process and the benefits list
- `team.ts` — leadership; keep in step with smarkitalsgroup.com/leadership/
- `policies.ts` — paste approved policy HTML into `body` and set `status: 'published'`

Share image: `npm run og` regenerates `public/og/default.png`.

## Deploying (Vercel)

Pushing to `main` deploys to smarkitalstech.com. `vercel.json` holds the build settings, redirects and headers.

- Indexing: Vercel production deployments are indexable automatically; previews are not. Set `PUBLIC_ALLOW_INDEXING=false` to keep production out of search, or `true` on other hosts.
- `public/_redirects` and `public/_headers` only apply on Cloudflare or Netlify.
- See `.env.example` for every setting.

### Inquiry form

`api/inquiry.js` is a Vercel Function that sends inquiries by email through Resend. The form stays
off, showing the email address instead, until its settings exist. To switch it on:

1. In Resend, add and verify a sending domain (a subdomain such as `send.smarkitalstech.com` keeps it
   apart from the existing mailbox DNS), then create an API key with sending access only.
2. In Vercel → Settings → Environment Variables (Production), add:
   - `RESEND_API_KEY`: the key, marked Sensitive
   - `INQUIRY_FROM`: a sender on the verified domain, e.g. `Smarkitals Technologies <website@send.smarkitalstech.com>`
   - `INQUIRY_TO_TECHNOLOGIES`: who receives inquiries (comma-separate several)
   - `INQUIRY_TO_STRATEGIST`: optional, for advisory inquiries; otherwise they go to the Technologies inbox
3. Redeploy. The form is switched on at build time, so changed settings need a new deployment.
4. Send one real inquiry and check that it arrives.

Optional spam protection: set both `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
Success is shown only after Resend accepts the message. `npm run test:inquiry` tests the endpoint without sending anything.

Mel Milap Foundation inquiries are never sent through this form; visitors are sent to its official website.

### Analytics (optional)

Set `PUBLIC_ANALYTICS_PROVIDER` to `plausible` or `ga4` with its script/ID. Events: inquiry
sent, interest selected and outbound visits to sister sites. No names, emails or message text are ever sent.

### Redirects

`public/_redirects` maps likely legacy paths. The old site used `#anchors` only, which need no redirects.

### Search Console

Set `PUBLIC_GSC_VERIFICATION` to the verification token, deploy, verify, then submit `https://smarkitalstech.com/sitemap.xml`.

## SEO, AEO and GEO

All settings are in `seo` in `src/content/site.ts`.

- **Meta tags (every page):** title, description, canonical, robots/googlebot/bingbot, hreflang `en-IN` + `x-default`,
  author/publisher, Open Graph (incl. image type, alt, updated time), Twitter card, theme colour, web manifest.
- **Geo tags:** `geo.region=IN` now. Add `seo.geo.placename` and `seo.geo.position` once the office address is confirmed;
  `geo.placename`, `geo.position` and `ICBM` then appear automatically, and the address goes into the schema via `contacts.address`.
- **Structured data:** Organization (with knowsAbout, offer catalogue, contact point), WebSite, a typed WebPage on every page
  (AboutPage, ContactPage, CollectionPage, ItemPage) with `dateModified`, BreadcrumbList, Service (with audience),
  SoftwareApplication for Merceton, FAQPage (home, services, Merceton) and Person (About).
- **Answer engines (AEO):** a homepage FAQ with self-contained answers, and an "at a glance" summary at the top of every service page.
- **Generative engines (GEO):** `/llms.txt` (summary) and `/llms-full.txt` (full content as Markdown), generated from the same
  content files, and named AI crawlers explicitly allowed in the production robots.txt (`seo.aiCrawlers`).
- **Freshness:** update `seo.updated` when content changes; it feeds `dateModified`, sitemap `<lastmod>` and "Last updated".
- **Verification:** `PUBLIC_GSC_VERIFICATION` (Google) and `PUBLIC_BING_VERIFICATION` (Bing, which also feeds Copilot and ChatGPT search).
