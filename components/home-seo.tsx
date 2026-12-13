import { AppLinks } from '@/components/app-page';
import { JsonLd } from '@/components/json-ld';
import { APP_GUIDES } from '@/src/lib/apps';
import { CONTENT_UPDATED, CONTENT_UPDATED_LABEL, ORGANIZATION, SITE_NAME, SITE_URL, pageMetadata } from '@/src/lib/seo';

export const homeMetadata = {
  ...pageMetadata({
    path: '/',
    title: 'Qwabi Apps | Android apps made in South Africa',
    description:
      'Free Android apps from Qwabi Engineering in South Africa: phone, SMS, file sharing, screen lock, alarms, automation and phone recovery.',
  }),
  title: { absolute: 'Qwabi Apps | Android apps made in South Africa' },
};

const questions = [
  {
    q: 'What is Qwabi Apps?',
    a: 'Qwabi Apps is a set of Android apps and web tools built by Qwabi Engineering in South Africa, covering calls, SMS, file sharing, screen locking, alarms, automation and lost phone recovery.',
  },
  {
    q: 'How do I install a Qwabi app?',
    a: 'Open the app’s page, download the APK and allow installs from your browser when Android asks. The apps are not installed through the Play Store.',
  },
  {
    q: 'Are the apps free?',
    a: 'The apps are free to download. qFy also offers a paid full protection setup.',
  },
];

export function HomeSeo() {
  return (
    <section aria-labelledby="guides-heading" className="space-y-8">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            ORGANIZATION,
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: SITE_NAME,
              inLanguage: 'en-ZA',
              publisher: { '@id': ORGANIZATION['@id'] },
              dateModified: CONTENT_UPDATED,
            },
            {
              '@type': 'ItemList',
              itemListElement: APP_GUIDES.map((guide, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: guide.name,
                url: `${SITE_URL}/apps/${guide.slug}`,
              })),
            },
            {
              '@type': 'FAQPage',
              mainEntity: questions.map(item => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ],
        }}
      />
      <div className="space-y-3">
        <h2 id="guides-heading" className="text-xl font-semibold text-foreground">
          Feature guides
        </h2>
        <AppLinks />
      </div>
      {questions.map(item => (
        <div key={item.q} className="space-y-1">
          <h3 className="font-semibold text-foreground">{item.q}</h3>
          <p className="max-w-2xl text-muted-foreground">{item.a}</p>
        </div>
      ))}
      <p className="text-sm text-muted-foreground">Last updated {CONTENT_UPDATED_LABEL}.</p>
    </section>
  );
}
