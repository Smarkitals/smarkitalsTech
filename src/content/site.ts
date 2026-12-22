export const SITE_URL = 'https://smarkitalstech.com';

export const site = {
  name: 'Smarkitals Technologies',
  legalName: 'Smarkitals Technologies India Pvt. Ltd.',
  url: SITE_URL,
  /** Fallback share image (1200×630). Regenerate with `npm run og`. */
  defaultOgImage: '/og/default.png',
  locale: 'en_IN',
  description:
    'Smarkitals Technologies designs, builds and implements automation, ERP, business intelligence and software products that cut manual work and improve margins.',
  /**
   * Footer disclosure. Do NOT add holding-company or ownership language until it is approved
   * and documented.
   */
  disclosure:
    'Smarkitals Technologies India Pvt. Ltd. is part of Smarkitals Group, an umbrella brand used by Smarkitals Strategist LLP and Smarkitals Technologies India Pvt. Ltd. Each business contracts, invoices and delivers services in its own name.',
};

/**
 * Contact details. `email` is the address already published on the previous smarkitalstech.com.
 * Confirm it before launch; set any value to null to hide it.
 */
export const contacts: { email: string | null; phone: string | null; address: string | null } = {
  email: 'info@smarkitalstech.com',
  phone: null,
  address: null,
};

/** Social profiles. Add a URL only once it is verified. Nothing empty is rendered. */
export const social: { label: string; href: string }[] = [];

/** Sister sites (exact official URLs). */
export const sisters = {
  group: { name: 'Smarkitals Group', url: 'https://smarkitalsgroup.com/', label: 'smarkitalsgroup.com', schemaId: 'https://smarkitalsgroup.com/#organization' },
  strategist: { name: 'Smarkitals Strategist LLP', short: 'Smarkitals Strategist', url: 'https://smarkitals.in/', label: 'smarkitals.in' },
  foundation: { name: 'Mel Milap Foundation', url: 'https://www.melmilapfoundation.com/', label: 'melmilapfoundation.com' },
};

/** Group-site pages linked from here. */
export const groupLinks = {
  leadership: 'https://smarkitalsgroup.com/leadership/',
  profile: 'https://smarkitalsgroup.com/companies/smarkitals-technologies/',
  capability: (slug: string) => `https://smarkitalsgroup.com/capabilities/${slug}/`,
  solution: (slug: string) => `https://smarkitalsgroup.com/solutions/${slug}/`,
};

export const ORG_ID = SITE_URL + '/#organization';

/**
 * Search, answer-engine (AEO) and generative-engine (GEO) settings.
 * Leave a value null until it is confirmed; nothing null is published.
 */
export const seo = {
  /** Shown as dateModified in structured data, sitemap <lastmod> and "Last updated" on service pages. Update when content changes. */
  updated: '2026-12-21',
  slogan: 'Smarter systems, better margins.',
  /** Topics the company is known for (Organization.knowsAbout). */
  knowsAbout: [
    'Business process automation', 'Workflow automation', 'ERP implementation', 'ERP integration', 'Data migration',
    'Inventory management systems', 'Procurement systems', 'Finance automation', 'Accounts receivable automation',
    'Internal controls', 'Business intelligence', 'Dashboards and KPI reporting', 'CRM implementation',
    'Customer and dealer portals', 'E-commerce platforms', 'Digital product management', 'AI-assisted document processing',
  ],
  /** Twitter/X handle including @, once verified. */
  twitter: null as string | null,
  /** Year of incorporation, once confirmed (Organization.foundingDate). */
  foundingDate: null as string | null,
  /** Geographic meta tags. Region is the country; add city and coordinates only once the office address is confirmed. */
  geo: {
    region: 'IN',
    placename: null as string | null, // city name
    position: null as { lat: number; lng: number } | null,
  },
  /**
   * AI crawlers explicitly allowed in robots.txt (production only) so the site can be cited by
   * answer engines. Remove a name to opt that crawler out.
   */
  aiCrawlers: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot'],
};
