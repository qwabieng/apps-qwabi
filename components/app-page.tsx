import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DownloadCount } from '@/components/download-count';
import { JsonLd } from '@/components/json-ld';
import { APP_GUIDES, type AppGuide } from '@/src/lib/apps';
import * as releases from '@/src/lib/release';
import { downloadUrl, type DownloadApp } from '@/src/lib/downloads';
import { CONTENT_UPDATED, CONTENT_UPDATED_LABEL, ORGANIZATION, SITE_URL, pageMetadata } from '@/src/lib/seo';

interface Release {
  version: string;
  releasedOn: string;
  fileName: string;
  sizeMb: number;
  sha256: string;
  url: string;
  minAndroid: string;
}

/** An app without a published release entry gets no download button. */
function releaseFor(guide: AppGuide): Release | undefined {
  if (!guide.releaseKey) return undefined;
  const release = (releases as unknown as Record<string, Release | undefined>)[guide.releaseKey];
  return release?.url ? release : undefined;
}

export function appMetadata(guide: AppGuide): Metadata {
  return pageMetadata({
    path: `/apps/${guide.slug}`,
    title: guide.metaTitle,
    description: guide.metaDescription,
    image: `/og/${guide.slug}.png`,
  });
}

function structuredData(guide: AppGuide, release: Release | undefined) {
  const url = `${SITE_URL}/apps/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${url}#app`,
        name: guide.name,
        url,
        description: guide.summary,
        applicationCategory: guide.category,
        operatingSystem: guide.operatingSystem,
        image: `${SITE_URL}${guide.icon}`,
        dateModified: CONTENT_UPDATED,
        featureList: guide.sections.flatMap(section => section.items.map(item => item.title)),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'ZAR' },
        publisher: ORGANIZATION,
        ...(release && {
          softwareVersion: release.version,
          datePublished: release.releasedOn,
          fileSize: `${release.sizeMb} MB`,
          downloadUrl: release.url,
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Apps', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: guide.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}

const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90';

/** Everything below the hero: definition, features, steps, notes and questions. */
export function AppGuideBody({ guide }: { guide: AppGuide }) {
  const release = releaseFor(guide);
  return (
    <>
      <JsonLd data={structuredData(guide, release)} />
      {guide.sections.map(section => (
        <section key={section.heading} className="space-y-4">
          <h2 className="text-xl font-semibold">{section.heading}</h2>
          {section.intro && <p className="text-muted-foreground">{section.intro}</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            {section.items.map(item => (
              <div key={item.title} className="space-y-2 rounded-lg border p-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
      {guide.steps && (
        <>
          <Separator />
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">{guide.steps.heading}</h2>
            <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
              {guide.steps.items.map(step => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </>
      )}
      <Separator />
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Good to know</h2>
        <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
          {guide.notes.map(note => (
            <li key={note}>{note}</li>
          ))}
          {release && (
            <li>
              The APK is installed outside the Play Store, so Android will ask you to allow installs from your
              browser and Play Protect may show a warning.
            </li>
          )}
        </ul>
      </section>
      <Separator />
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{guide.name} questions</h2>
        {guide.faq.map(item => (
          <div key={item.q} className="space-y-1">
            <h3 className="font-semibold">{item.q}</h3>
            <p className="text-muted-foreground">{item.a}</p>
          </div>
        ))}
      </section>
      <Separator />
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Other Qwabi apps</h2>
        <AppLinks exclude={guide.slug} />
      </section>
      <p className="text-sm text-muted-foreground">
        Last updated <time dateTime={CONTENT_UPDATED}>{CONTENT_UPDATED_LABEL}</time>. Built by Qwabi Engineering in
        South Africa.
      </p>
      {release && (
        <p className="text-sm text-muted-foreground">
          SHA-256: <code className="break-all">{release.sha256}</code>
        </p>
      )}
    </>
  );
}

export function AppLinks({ exclude }: { exclude?: string }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {APP_GUIDES.filter(item => item.slug !== exclude).map(item => (
        <li key={item.slug}>
          <Link href={`/apps/${item.slug}`} className="underline underline-offset-4 hover:text-primary">
            {item.metaTitle}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AppPage({ guide }: { guide: AppGuide }) {
  const release = releaseFor(guide);
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Apps
        </Link>
        <span>/</span>
        <span className="text-foreground">{guide.name}</span>
      </nav>
      <div className="flex flex-col items-start gap-7 sm:flex-row">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export uses the public icon directly */}
        <img src={guide.icon} alt={`${guide.name} icon`} width={96} height={96} className="rounded-2xl shadow-lg" />
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-bold">{guide.name}</h1>
            <Badge variant="outline">{guide.operatingSystem}</Badge>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">{guide.summary}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {release && guide.downloadApp && (
              <>
                <a
                  href={downloadUrl(guide.downloadApp as DownloadApp, release)}
                  download={release.fileName}
                  className={button}
                >
                  Download APK · v{release.version}
                </a>
                <span className="text-sm text-muted-foreground">
                  {release.sizeMb} MB · Android {release.minAndroid}+ · {release.releasedOn}
                </span>
                <DownloadCount app={guide.downloadApp} className="text-sm" />
              </>
            )}
            {guide.external && (
              <a href={guide.external.href} className={button}>
                {guide.external.label}
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
          </div>
          {guide.slug === 'q-share' && (
            <p className="text-sm text-muted-foreground">
              No Android phone? Join a share room from any browser at{' '}
              <a href="https://share.qwabi.co.za" className="underline underline-offset-4 hover:text-foreground">
                share.qwabi.co.za
              </a>
              .
            </p>
          )}
        </div>
      </div>
      <Separator />
      <AppGuideBody guide={guide} />
    </div>
  );
}
