/**
 * Leadership shown on this site. Titles and bios match the approved records on
 * smarkitalsgroup.com/leadership/. Keep both sites in step when anything changes.
 * Set `status` to 'draft' to hide a profile.
 */
export type TeamMember = {
  id: string;
  name: string;
  status: 'published' | 'draft' | 'awaiting-approval';
  title: string;
  otherTitles: string[];
  bio: string;
  portrait?: { src: string; width: number; height: number; alt: string };
  /** Verified links only. */
  links: { label: string; href: string }[];
};

export const team: TeamMember[] = [
  {
    id: 'sanket-kulshrestha',
    name: 'Sanket Kulshrestha',
    status: 'published',
    title: 'CEO & Managing Director, Smarkitals Technologies India Pvt. Ltd.',
    otherTitles: ['Founder & CEO, Smarkitals Group'],
    bio: 'Sanket leads Smarkitals Technologies and the direction of Smarkitals Group. His work includes helping founders and growing businesses improve financial visibility, strengthen operating processes and implement systems that support growth.',
    portrait: { src: '/people/sanket-kulshrestha', width: 720, height: 900, alt: 'Portrait of Sanket Kulshrestha' },
    links: [],
  },
  {
    id: 'anugrah-kulshrestha',
    name: 'Anugrah Kulshrestha',
    status: 'published',
    title: 'Director, Smarkitals Technologies India Pvt. Ltd.',
    otherTitles: ['Director, Smarkitals Group', 'Partner, Smarkitals Strategist LLP'],
    bio: 'Anugrah brings experience in personal wealth management and business finance. He brings a financial perspective to the group’s work with founders and business owners, helping them make informed decisions about capital, cash flow and growth.',
    portrait: { src: '/people/anugrah-kulshrestha', width: 720, height: 900, alt: 'Portrait of Anugrah Kulshrestha' },
    links: [],
  },
  {
    // Shown on the previous smarkitalstech.com as "Founder Emeritus & Chief Advisor".
    // Kept in draft to match smarkitalsgroup.com until his title and bio are approved.
    id: 'manish-kulshrestha',
    name: 'Manish Kulshrestha',
    status: 'awaiting-approval',
    title: 'Founder Emeritus, Smarkitals Group',
    otherTitles: [],
    bio: 'DRAFT — approved biography pending.',
    links: [],
  },
];

export const publishedTeam = team.filter((t) => t.status === 'published');
