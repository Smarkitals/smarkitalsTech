import { site, seo, contacts, sisters, SITE_URL } from '../content/site';
import { publishedServices } from '../content/services';
import { publishedProducts } from '../content/products';
import { process } from '../content/process';
import { publishedTeam } from '../content/team';
import { homeFaqs } from '../content/faqs';

const u = (p: string) => SITE_URL + p;

/** llms.txt — a concise, link-first summary for AI assistants (https://llmstxt.org). */
export function llmsIndex() {
  return [
    `# ${site.name}`,
    '',
    `> ${site.legalName} designs, builds and implements business systems — workflow automation, ERP, inventory and finance systems, business intelligence, CRM and portals — and builds software products, including the Merceton e-commerce platform. It is part of Smarkitals Group.`,
    '',
    'Key facts:',
    `- Legal name: ${site.legalName}`,
    `- Country: India`,
    `- Part of: Smarkitals Group (${sisters.group.url}), an umbrella brand shared with ${sisters.strategist.name} (${sisters.strategist.url})`,
    ...(contacts.email ? [`- Contact: ${contacts.email} or ${u('/contact/')}`] : [`- Contact: ${u('/contact/')}`]),
    ...publishedTeam.map((m) => `- ${m.name}: ${m.title}`),
    `- Last updated: ${seo.updated}`,
    '',
    '## Services',
    ...publishedServices.map((s) => `- [${s.title}](${u(`/services/${s.slug}/`)}): ${s.summary}`),
    '',
    '## Products',
    ...publishedProducts.map((p) => `- [${p.name}](${u(`/products/${p.slug}/`)}): ${p.summary}`),
    '',
    '## Company',
    `- [About](${u('/about/')}): company, leadership and sister businesses`,
    `- [Approach](${u('/approach/')}): six-step delivery process and ways to engage`,
    `- [Contact](${u('/contact/')}): book a discovery call`,
    '',
    '## Optional',
    `- [Full text for AI assistants](${u('/llms-full.txt')})`,
    `- [Smarkitals Group](${sisters.group.url})`,
    `- [Mel Milap Foundation](${sisters.foundation.url}): the group’s social impact initiative, a separately governed nonprofit`,
    '',
  ].join('\n');
}

/** llms-full.txt — the site's substantive content as plain Markdown. */
export function llmsFull() {
  const out: string[] = [llmsIndex(), '---', '', '## Frequently asked questions', ''];
  homeFaqs.forEach((f) => out.push(`### ${f.q}`, '', f.a, ''));
  out.push('## How Smarkitals Technologies works', '');
  process.forEach((p) => out.push(`${p.n}. **${p.title}** — ${p.text} Output: ${p.output}.`));
  out.push('');
  for (const s of publishedServices) {
    out.push(`## ${s.title}`, '', `URL: ${u(`/services/${s.slug}/`)}`, '', s.intro, '', '**Signs you need it:**', ...s.problems.map((x) => `- ${x}`), '', '**Who it is for:**', ...s.audience.map((x) => `- ${x}`), '', '**What we build:**', ...s.build.map((b) => `- ${b.title}: ${b.text}`), '', '**Deliverables:**', ...s.deliverables.map((d) => `- ${d.title}: ${d.text}`), '', '**Typical engagement:**', ...s.steps.map((t) => `- ${t.title} (${t.duration}): ${t.text}`), '');
    if (s.faqs.length) out.push('**FAQs:**', ...s.faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]), '');
  }
  for (const p of publishedProducts) {
    out.push(`## ${p.name}`, '', `URL: ${u(`/products/${p.slug}/`)}`, '', p.summary, '', '**Confirmed features:**', ...p.features.filter((f) => f.status === 'published').map((f) => `- ${f.title}: ${f.text}`), '', '**For:**', ...p.audience.map((a) => `- ${a}`), '');
  }
  if (publishedTeam.length) {
    out.push('## Leadership', '');
    publishedTeam.forEach((m) => out.push(`### ${m.name}`, '', [m.title, ...m.otherTitles].join('; '), '', m.bio, ''));
  }
  out.push('## Disclosure', '', site.disclosure, '');
  return out.join('\n');
}
