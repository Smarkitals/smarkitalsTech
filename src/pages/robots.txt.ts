import type { APIRoute } from 'astro';
import { env } from '../lib/seo';
import { SITE_URL, seo } from '../content/site';

/**
 * Production (PUBLIC_ALLOW_INDEXING=true): open to search engines, with AI answer-engine
 * crawlers named explicitly so their access is a deliberate choice. Every other build disallows all.
 */
export const GET: APIRoute = () => {
  const body = env.allowIndexing
    ? [
        '# Search engines',
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        '# AI answer engines and assistants (edit seo.aiCrawlers in src/content/site.ts)',
        ...seo.aiCrawlers.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', 'Disallow: /api/', '']),
        `# Summary for AI assistants: ${SITE_URL}/llms.txt`,
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
      ].join('\n')
    : `# Non-production build: keep out of search indexes.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
