import type { Product } from './types';

/**
 * Products. Only confirmed feature areas are listed. Unconfirmed products stay in draft and
 * are not rendered anywhere; set `status: 'published'` once availability is confirmed.
 */
export const products: Product[] = [
  {
    slug: 'merceton',
    name: 'Merceton',
    status: 'published',
    tagline: 'Selling online, with the books built in.',
    summary:
      'Merceton is our e-commerce platform. It connects the storefront to the records behind every sale, so orders, invoices and ledgers stay in step without exports and re-keying.',
    features: [
      { title: 'Storefronts', text: 'Set up and run an online store for your catalogue.', status: 'published' },
      { title: 'Order workflows', text: 'Take orders from placement through fulfilment, with status visible at every step.', status: 'published' },
      { title: 'Invoicing', text: 'Raise invoices from orders, so billing follows the sale.', status: 'published' },
      { title: 'Business ledgers', text: 'Keep the business records behind each sale in the same platform.', status: 'published' },
    ],
    audience: [
      'Brands and retailers launching or replatforming an online store',
      'Businesses that sell online but reconcile orders and invoices by hand',
      'Distributors and manufacturers adding direct-to-customer sales',
    ],
    website: null,
  },
  {
    slug: 'erp',
    name: 'ERP product (working name)',
    status: 'draft',
    tagline: '',
    summary: 'DRAFT — publish once availability and scope are confirmed.',
    features: [],
    audience: [],
    website: null,
  },
  {
    slug: 'nonprofit-management',
    name: 'Nonprofit management product (working name)',
    status: 'draft',
    tagline: '',
    summary: 'DRAFT — publish once availability and scope are confirmed.',
    features: [],
    audience: [],
    website: null,
  },
  {
    slug: 'business-intelligence',
    name: 'Business intelligence product (working name)',
    status: 'draft',
    tagline: '',
    summary: 'DRAFT — publish once availability and scope are confirmed.',
    features: [],
    audience: [],
    website: null,
  },
  {
    slug: 'business-risk-analysis',
    name: 'Business risk analysis product (working name)',
    status: 'draft',
    tagline: '',
    summary: 'DRAFT — publish once availability and scope are confirmed.',
    features: [],
    audience: [],
    website: null,
  },
];

export const publishedProducts = products.filter((p) => p.status === 'published');
export const merceton = products.find((p) => p.slug === 'merceton')!;
