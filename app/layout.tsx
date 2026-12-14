import Script from 'next/script'
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeRuntime } from '@/components/theme-runtime';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'Qwabi Apps | Android apps made in South Africa', template: '%s | Qwabi Apps' },
  description:
    'Free Android apps from Qwabi Engineering in South Africa: phone, SMS, file sharing, screen lock, alarms, automation and phone recovery.',
  metadataBase: new URL('https://apps.qwabi.co.za'),
  applicationName: 'Qwabi Apps',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <ThemeRuntime />
        <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex h-14 items-center justify-between">
            <a href="/" className="font-semibold text-foreground hover:text-primary transition-colors">
              Qwabi Apps
            </a>
            <nav className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="/" className="hover:text-foreground transition-colors">Apps</a>
              <a href="/about" className="hover:text-foreground transition-colors">About</a>
              <a href="/apps/q-theme" className="hover:text-foreground transition-colors">Theme</a>
              <a href="https://qwabi.co.za" className="hover:text-foreground transition-colors">
                qwabi.co.za ↗
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
          <div className="mx-auto max-w-6xl px-4">
            © 2026 Qwabi Apps. Engineered by Qwabi Engineering in South Africa.
            {' '}<a href="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy policy</a>
          </div>
        </footer>
        <Script id="google-analytics" strategy="afterInteractive">{`
          (function () {
            if (location.hostname !== 'apps.qwabi.co.za') return;
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            gtag('js', new Date());
            gtag('config', 'G-ZL6564HKED');

            var script = document.createElement('script');
            script.async = true;
            script.src = 'https://www.googletagmanager.com/gtag/js?id=G-ZL6564HKED';
            document.head.appendChild(script);
          })();
        `}</Script>
      </body>
    </html>
  );
}
