import { APP_GUIDES } from '@/src/lib/apps';
import { CONTENT_UPDATED, SITE_URL } from '@/src/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# Qwabi Apps',
    '',
    '> Android apps and web tools built by Qwabi Engineering in South Africa: phone, messages, file sharing, screen lock, alarms, automation and phone recovery.',
    '',
    `Last updated: ${CONTENT_UPDATED}. The APKs offered on this site are free to download.`,
    '',
    '## Apps',
    '',
    ...APP_GUIDES.map(guide => `- [${guide.name}](${SITE_URL}/apps/${guide.slug}): ${guide.metaDescription}`),
    '',
    '## More',
    '',
    `- [Full feature lists](${SITE_URL}/llms-full.txt)`,
    '- [qShare on the web](https://share.qwabi.co.za): send files and text from any browser with a room code.',
    `- [Privacy policy](${SITE_URL}/privacy)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
