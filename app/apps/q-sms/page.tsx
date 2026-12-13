import { AppPage, appMetadata } from '@/components/app-page';
import { appGuide } from '@/src/lib/apps';

const guide = appGuide('q-sms');

export const metadata = appMetadata(guide);

export default function Page() {
  return <AppPage guide={guide} />;
}
