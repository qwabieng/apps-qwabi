export interface FeatureItem {
  title: string;
  body: string;
}

export interface FeatureSection {
  heading: string;
  intro?: string;
  items: FeatureItem[];
}

export interface AppGuide {
  /** Route segment under /apps and file name of the social card in /public/og. */
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  /** schema.org applicationCategory */
  category: string;
  operatingSystem: string;
  /** One paragraph that defines the app on its own, for readers and answer engines. */
  summary: string;
  icon: string;
  /** Export name in src/lib/release.ts, for apps downloaded from this site. */
  releaseKey?: string;
  /** Slug the download counter knows. */
  downloadApp?: string;
  /** For apps downloaded or used somewhere else. */
  external?: { label: string; href: string };
  sections: FeatureSection[];
  steps?: { heading: string; items: string[] };
  notes: string[];
  faq: { q: string; a: string }[];
}
