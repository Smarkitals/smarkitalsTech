# Launch checklist — smarkitalstech.com

## Needs confirmation before launch
- [ ] **Contact email** `info@smarkitalstech.com` — taken from the previous site. Confirm it is monitored (`src/content/site.ts`).
- [ ] Phone number and address, if they should be published.
- [ ] Inquiry recipients (`INQUIRY_TO_TECHNOLOGIES`, optional `INQUIRY_TO_STRATEGIST`) and a Resend sending domain and API key. Steps are in README, "Inquiry form".
- [ ] Verified social profile URLs (the old site linked Instagram, Facebook, LinkedIn and Twitter icons without confirmed URLs).
- [ ] Privacy policy and terms of use text.
- [ ] Merceton: confirm the four listed feature areas, and whether it has its own website or demo link.
- [ ] Other products (ERP, nonprofit management, BI, business risk analysis) stay in draft until availability is confirmed.

## Leadership
- [ ] **Manish Kulshrestha** — the old site listed him as "Founder Emeritus & Chief Advisor". He is kept in draft here,
      matching smarkitalsgroup.com, until his title and bio are approved.
- [ ] Sanket Kulshrestha — verified LinkedIn URL.
- [ ] Any other Technologies leaders (technology, AI, engineering, product, delivery).

## Removed from the old site (not verified)
- "10+ renowned enterprises", "50+ projects delivered", "35+ years combined experience". Re-add only with approved,
  sourced figures.
- Footer credit "©All rights Reserved to FinestMosaic69" (template author), replaced with the company's legal name.

## SEO / AEO / GEO
- [ ] Office city and coordinates for geo tags (`seo.geo` in `src/content/site.ts`) and the address for schema
- [ ] Year of incorporation (`seo.foundingDate`)
- [ ] Verified social profiles (also become `sameAs` in schema) and Twitter/X handle
- [ ] Confirm AI crawlers should be allowed (`seo.aiCrawlers`); remove any you want to block
- [ ] Bing Webmaster Tools verification (`PUBLIC_BING_VERIFICATION`) and sitemap submission

## Before going live
- [ ] Vercel: make smarkitalstech.com the primary domain and redirect www to it
- [ ] Search Console verification and sitemap submission
- [ ] Test one real inquiry end to end
