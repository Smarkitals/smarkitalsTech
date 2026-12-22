/**
 * Privacy-safe analytics helper. Sends events only if a provider is configured and loaded.
 * NEVER pass names, emails, phone numbers, organisation names or message text.
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void;
    gtag?: (...args: unknown[]) => void;
    __siteReady?: boolean;
  }
}

const ALLOWED_KEYS = new Set(['goal', 'destination', 'interest', 'route', 'location', 'entity']);

export function track(event: string, props: Props = {}) {
  const provider = document.body.dataset.analytics;
  if (!provider) return;
  const safe: Props = {};
  for (const [k, v] of Object.entries(props)) if (ALLOWED_KEYS.has(k)) safe[k] = v;
  try {
    if (provider === 'plausible' && window.plausible) window.plausible(event, { props: safe });
    else if (provider === 'ga4' && window.gtag) window.gtag('event', event, safe);
  } catch {
    /* analytics must never break the page */
  }
}
