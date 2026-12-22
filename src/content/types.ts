export type Status = 'published' | 'draft' | 'awaiting-approval';

export interface TitledText { title: string; text: string }
export interface Step { title: string; text: string; duration?: string }
export interface FAQ { q: string; a: string }

export interface Service {
  slug: string;
  number: number;
  status: Status;
  title: string;
  /** Short name used in menus and cards. */
  short: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** The operating problems this service addresses, in the client's words. */
  problems: string[];
  audience: string[];
  build: TitledText[];
  deliverables: TitledText[];
  /** Examples of the systems we put in place. Illustrative, not client work. */
  examples: string[];
  steps: Step[];
  related: string[];
  /** Matching capability page on smarkitalsgroup.com, if any. */
  groupCapability?: string;
  /** Matching solution page on smarkitalsgroup.com, if any. */
  groupSolution?: string;
  faqs: FAQ[];
}

export interface Product {
  slug: string;
  name: string;
  status: Status;
  tagline: string;
  summary: string;
  /** Only confirmed feature areas. Add new ones once they are confirmed as available. */
  features: { title: string; text: string; status: Status }[];
  audience: string[];
  /** Product website, if it has one. Leave null until confirmed. */
  website: string | null;
}
