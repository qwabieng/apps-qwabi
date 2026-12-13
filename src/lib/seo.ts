import type { Metadata } from 'next';

export const SITE_URL = 'https://apps.qwabi.co.za';
export const SITE_NAME = 'Qwabi Apps';
/** Shown on pages and in the sitemap. Change it when the content changes. */
export const CONTENT_UPDATED = '2026-12-13';
export const CONTENT_UPDATED_LABEL = '13 December 2026';

export function pageMetadata({
  path,
  title,
  description,
  image = '/og/home.png',
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_ZA', url: path, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Qwabi Engineering',
  url: 'https://qwabi.co.za',
  areaServed: 'ZA',
};
