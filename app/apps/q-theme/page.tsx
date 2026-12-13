import { AppGuideBody, appMetadata } from '@/components/app-page';
import { ThemeEditor } from '@/components/theme-editor';
import { appGuide } from '@/src/lib/apps';

const guide = appGuide('q-theme');

export const metadata = appMetadata(guide);

export default function QThemePage() {
  return (
    <>
      <ThemeEditor />
      <div className="mx-auto max-w-4xl space-y-10 px-4 pb-12 sm:px-6">
        <p className="text-lg leading-relaxed text-muted-foreground">{guide.summary}</p>
        <AppGuideBody guide={guide} />
      </div>
    </>
  );
}
