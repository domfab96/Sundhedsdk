import { getRequestConfig } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';

/**
 * src/i18n/request.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Resolves the active locale and its messages for each request.
 * Referenced from next.config.js via next-intl/plugin.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default getRequestConfig(async ({ requestLocale }) => {
  // `requestLocale` is a Promise (next-intl 3.22+) — must be awaited.
  const requested = await requestLocale;

  // Fall back to the default locale if missing/unsupported, rather than
  // calling notFound() — an unrecognized locale should degrade gracefully.
  const locale: Locale = routing.locales.includes(requested as Locale)
    ? (requested as Locale)
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
