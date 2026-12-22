import type { APIRoute } from 'astro';
import { publishedServices } from '../content/services';
import { publishedProducts } from '../content/products';
import { policies } from '../content/policies';
import { seo } from '../content/site';
import { absUrl } from '../lib/seo';

/** Canonical, indexable public URLs only. Drafts and unapproved policies are excluded. */
export const GET: APIRoute = () => {
  const urls: [string, string][] = [['/', '1.0'], ['/services/', '0.9'], ['/products/', '0.8'], ['/approach/', '0.7'], ['/about/', '0.7'], ['/contact/', '0.6']];
  publishedServices.forEach((s) => urls.push([`/services/${s.slug}/`, '0.8']));
  publishedProducts.forEach((p) => urls.push([`/products/${p.slug}/`, '0.8']));
  policies.filter((p) => p.status === 'published' && p.body.trim()).forEach((p) => urls.push([`/${p.slug}/`, '0.3']));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${absUrl(u)}</loc><lastmod>${seo.updated}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
