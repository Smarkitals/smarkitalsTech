import { SITE_URL, ORG_ID, site, sisters, contacts, seo, social } from '../content/site';
import { publishedServices } from '../content/services';
import { publishedProducts } from '../content/products';

export const env = {
  /**
   * Indexing is on when PUBLIC_ALLOW_INDEXING=true, or automatically for Vercel production
   * deployments (VERCEL_ENV=production) unless PUBLIC_ALLOW_INDEXING=false. Previews stay noindex.
   */
  allowIndexing:
    import.meta.env.PUBLIC_ALLOW_INDEXING === 'true' ||
    (process.env.VERCEL_ENV === 'production' && import.meta.env.PUBLIC_ALLOW_INDEXING !== 'false'),
  gscVerification: (import.meta.env.PUBLIC_GSC_VERIFICATION as string | undefined) || '',
  bingVerification: (import.meta.env.PUBLIC_BING_VERIFICATION as string | undefined) || '',
  /**
   * Empty keeps the form switched off. On Vercel it switches on by itself once the email
   * settings that api/inquiry.js needs are present at build time.
   */
  inquiryEndpoint:
    (import.meta.env.PUBLIC_INQUIRY_ENDPOINT as string | undefined) ||
    (process.env.VERCEL && process.env.RESEND_API_KEY && process.env.INQUIRY_FROM && process.env.INQUIRY_TO_TECHNOLOGIES
      ? '/api/inquiry/'
      : ''),
  turnstileSiteKey: (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY as string | undefined) || '',
  analyticsProvider: (import.meta.env.PUBLIC_ANALYTICS_PROVIDER as string | undefined) || '',
  analyticsScript: (import.meta.env.PUBLIC_ANALYTICS_SCRIPT as string | undefined) || '',
  analyticsDomain: (import.meta.env.PUBLIC_ANALYTICS_DOMAIN as string | undefined) || '',
  ga4Id: (import.meta.env.PUBLIC_GA4_ID as string | undefined) || '',
};

/** Absolute canonical URL for a path, enforcing the trailing-slash policy. */
export function absUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  let p = path.startsWith('/') ? path : '/' + path;
  if (!p.endsWith('/') && !/[#?]/.test(p) && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return SITE_URL + p;
}

export type Crumb = { name: string; href: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absUrl(c.href) })),
  };
}

/** The company, the website and the group brand. No ownership relation is asserted. */
export function organisationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: site.legalName,
        legalName: site.legalName,
        alternateName: site.name,
        url: SITE_URL + '/',
        logo: { '@type': 'ImageObject', '@id': SITE_URL + '/#logo', url: SITE_URL + '/brand/logo-512.png', width: 512, height: 512, caption: site.name },
        image: { '@id': SITE_URL + '/#logo' },
        description: site.description,
        slogan: seo.slogan,
        knowsAbout: seo.knowsAbout,
        ...(seo.foundingDate ? { foundingDate: seo.foundingDate } : {}),
        ...(contacts.email ? { email: contacts.email } : {}),
        ...(contacts.phone ? { telephone: contacts.phone } : {}),
        address: contacts.address
          ? { '@type': 'PostalAddress', streetAddress: contacts.address, addressCountry: 'IN' }
          : { '@type': 'PostalAddress', addressCountry: 'IN' },
        ...(contacts.email || contacts.phone
          ? { contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', ...(contacts.email ? { email: contacts.email } : {}), ...(contacts.phone ? { telephone: contacts.phone } : {}), areaServed: 'IN', availableLanguage: ['en'], url: SITE_URL + '/contact/' }] }
          : {}),
        ...(social.length ? { sameAs: social.map((x) => x.href) } : {}),
        brand: { '@type': 'Brand', '@id': sisters.group.schemaId, name: sisters.group.name, url: sisters.group.url },
        areaServed: { '@type': 'Country', name: 'India' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services and products',
          itemListElement: [
            ...publishedServices.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.title, description: x.summary, url: `${SITE_URL}/services/${x.slug}/` } })),
            ...publishedProducts.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'SoftwareApplication', name: x.name, description: x.summary, url: `${SITE_URL}/products/${x.slug}/`, applicationCategory: 'BusinessApplication', operatingSystem: 'Web' } })),
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        url: SITE_URL + '/',
        name: site.name,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
        description: site.description,
      },
    ],
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; audience?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: absUrl(opts.path),
    serviceType: opts.name,
    provider: { '@type': 'Organization', '@id': ORG_ID, name: site.legalName },
    areaServed: { '@type': 'Country', name: 'India' },
    ...(opts.audience?.length ? { audience: { '@type': 'BusinessAudience', audienceType: opts.audience.join('; ') } } : {}),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** Product markup reflecting only confirmed, visible feature areas. */
export function productLd(p: { name: string; summary: string; path: string; features: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    description: p.summary,
    url: absUrl(p.path),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    featureList: p.features,
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: site.legalName },
  };
}

export function personLd(people: { id: string; name: string; titles: string[]; image?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': people.map((p) => ({
      '@type': 'Person',
      '@id': absUrl(`/about/#${p.id}`),
      name: p.name,
      jobTitle: p.titles,
      worksFor: { '@type': 'Organization', '@id': ORG_ID, name: site.legalName },
      ...(p.image ? { image: absUrl(p.image) } : {}),
    })),
  };
}

export const withBrand = (t: string, brand = 'Smarkitals Technologies') => (t.length <= 44 ? `${t} | ${brand}` : t);
