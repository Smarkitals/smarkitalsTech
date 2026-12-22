import type { APIRoute } from 'astro';
import { site } from '../content/site';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: site.name,
      short_name: 'Smarkitals Tech',
      description: site.description,
      start_url: '/',
      scope: '/',
      display: 'browser',
      lang: 'en-IN',
      background_color: '#f3f5f9',
      theme_color: '#08334d',
      icons: [
        { src: '/brand/smarkitals-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } },
  );
