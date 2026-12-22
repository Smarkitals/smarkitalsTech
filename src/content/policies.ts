import type { Status } from './types';

/**
 * Policy pages. While status is not "published" the route renders a holding notice, is
 * marked noindex, is excluded from the sitemap and is not linked from the footer.
 * Paste approved policy copy into `body` (HTML) and set status to "published".
 */
export const policies: {
  slug: 'privacy' | 'terms';
  title: string;
  description: string;
  status: Status;
  effectiveDate: string | null;
  body: string;
}[] = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    description: 'How Smarkitals Technologies India Pvt. Ltd. collects, uses and protects personal information.',
    status: 'awaiting-approval',
    effectiveDate: null,
    body: '',
  },
  {
    slug: 'terms',
    title: 'Terms of use',
    description: 'The terms that apply when you use the Smarkitals Technologies website and its content.',
    status: 'awaiting-approval',
    effectiveDate: null,
    body: '',
  },
];
