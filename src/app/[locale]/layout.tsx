/**
 * src/app/[locale]/layout.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Root layout for the SundhedDK Next.js application.
 *
 * This file lives under the [locale] dynamic segment and IS the application's
 * true root layout — it returns the full <html>/<body> shell. There is no
 * separate app/layout.tsx: when [locale] is the only top-level segment under
 * app/ (besides api/, which isn't page-rendered), the root layout can and
 * should live here. This is next-intl's documented "with i18n routing"
 * structure, required for locale-prefixed URLs (e.g. /en/telehealth) to
 * resolve to an actual matching route on disk.
 *
 * Responsibilities:
 *  • Validates the incoming :locale param and 404s on anything unsupported.
 *  • Calls setRequestLocale(locale) so next-intl's server APIs (getTranslations
 *    etc.) resolve correctly within this request/render.
 *  • Sets the HTML <html> / <body> shell with correct lang attribute and
 *    Geist variable fonts.
 *  • Wraps the tree with NextAuth SessionProvider + next-intl's client provider.
 *  • Renders the persistent Navbar and Footer around {children}.
 *  • Injects the GDPR cookie-consent banner.
 *  • Provides a WCAG 2.1 "skip to content" link (criterion 2.4.1).
 *  • Exports full Next.js Metadata for SEO and Open Graph.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { routing, type Locale } from '@/i18n/routing';

import '@/app/globals.css';

import AuthProvider  from '@/components/shared/AuthProvider';
import CookieBanner  from '@/components/shared/CookieBanner';
import Navbar        from '@/components/layout/Navbar';
import Footer        from '@/components/layout/Footer';

/* ─── Static params ──────────────────────────────────────────────────────── */

/**
 * Tells Next.js which :locale values are valid up front, so each locale's
 * pages can be statically optimized where possible and so an unsupported
 * locale segment 404s instead of being treated as an unknown dynamic value.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: {
    default:  'SundhedDK — Danmarks moderne sundhedsplatform',
    template: '%s | SundhedDK',
  },
  description:
    'Book videokonsultation, find kliniker og kiosker, og administrer din ' +
    'sundhed på ét sikkert sted. GDPR-kompatibel · ISO 27001.',

  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  ),

  openGraph: {
    type:        'website',
    siteName:    'SundhedDK',
    title:       'SundhedDK — Danmarks moderne sundhedsplatform',
    description: 'Sikker, tilgængelig og altid klar sundhedspleje.',
    locale:      'da_DK',
    alternateLocale: ['en_GB'],
    images: [
      {
        url:    '/og-image.png',
        width:  1200,
        height: 630,
        alt:    'SundhedDK — Danmarks sundhedsplatform',
      },
    ],
  },

  twitter: {
    card:        'summary_large_image',
    title:       'SundhedDK',
    description: 'Danmarks moderne sundhedsplatform.',
    images:      ['/og-image.png'],
  },

  manifest: '/site.webmanifest',
  icons: {
    icon:        '/favicon.ico',
    shortcut:    '/favicon-16x16.png',
    apple:       '/apple-touch-icon.png',
  },

  robots: {
    index:              true,
    follow:             true,
    googleBot: {
      index:            true,
      follow:           true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':    -1,
    },
  },

  other: {
    'X-GDPR-Compliant': 'true',
    'X-Accessibility':  'WCAG-2.1-AA',
  },
};

/* ─── Viewport ───────────────────────────────────────────────────────────── */

export const viewport: Viewport = {
  themeColor:   '#0053a2',
  width:        'device-width',
  initialScale: 1,
  maximumScale: 5,
};

/* ─── Layout ─────────────────────────────────────────────────────────────── */

interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = params;

  // Guard against an unsupported :locale segment reaching this far —
  // matches the validation already done in src/i18n/request.ts.
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // Enables next-intl's static-rendering optimizations and makes the
  // resolved locale available to getTranslations()/getLocale() calls
  // made by Server Components further down the tree during this render.
  setRequestLocale(locale);

  /*
   * getMessages() and getServerSession() don't depend on each other,
   * so they run in parallel rather than waterfalling.
   */
  const [messages, session] = await Promise.all([
    getMessages(),
    getServerSession(authOptions),
  ]);

  const MAIN_CONTENT_ID = 'main-content';

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`
          ${GeistSans.variable} ${GeistMono.variable}
          font-sans bg-background text-foreground antialiased
          min-h-screen flex flex-col
        `}
      >
        <AuthProvider session={session}>
          <NextIntlClientProvider locale={locale} messages={messages}>

            {/* ── WCAG 2.1 criterion 2.4.1: Skip Navigation ─────────────── */}
            <a href={`#${MAIN_CONTENT_ID}`} className="skip-link">
              Spring til indhold
            </a>

            <Navbar />

            <main
              id={MAIN_CONTENT_ID}
              role="main"
              className="flex-1 pt-16"
              tabIndex={-1}
            >
              {children}
            </main>

            <Footer />
            <CookieBanner />

          </NextIntlClientProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
