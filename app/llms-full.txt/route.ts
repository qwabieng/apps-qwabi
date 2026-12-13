import { APP_GUIDES } from '@/src/lib/apps';
import { CONTENT_UPDATED, SITE_URL } from '@/src/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const text = APP_GUIDES.map(guide =>
    [
      `## ${guide.name}`,
      '',
      `${SITE_URL}/apps/${guide.slug}`,
      `Platform: ${guide.operatingSystem}`,
      '',
      guide.summary,
      ...guide.sections.flatMap(section => [
        '',
        `### ${section.heading}`,
        '',
        ...section.items.map(item => `- ${item.title}: ${item.body}`),
      ]),
      '',
      '### Limits and notes',
      '',
      ...guide.notes.map(note => `- ${note}`),
      '',
      '### Questions',
      '',
      ...guide.faq.map(item => `- ${item.q} ${item.a}`),
    ].join('\n'),
  ).join('\n\n');
  return new Response(`# Qwabi Apps feature lists\n\nLast updated: ${CONTENT_UPDATED}\n\n${text}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
