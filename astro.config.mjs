// @ts-check
import { defineConfig } from 'astro/config';

// Trailing-slash policy: every page URL ends in "/" (e.g. /capabilities/finance-accounts/).
export default defineConfig({
  site: 'https://smarkitalstech.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
