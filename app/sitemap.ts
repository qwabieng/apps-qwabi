import type { MetadataRoute } from 'next';
import { APP_GUIDES } from '@/src/lib/apps';
import { CONTENT_UPDATED, SITE_URL } from '@/src/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...APP_GUIDES.map(guide => `/apps/${guide.slug}`), '/about', '/privacy'];
  return paths.map(path => ({ url: `${SITE_URL}${path}`, lastModified: CONTENT_UPDATED }));
}
