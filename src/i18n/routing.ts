import { defineRouting } from 'next-intl/routing';

/**
 * src/i18n/routing.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for locale configuration, shared by:
 *   - src/middleware.ts          (createMiddleware(routing))
 *   - src/i18n/navigation.ts     (createNavigation(routing))
 *   - src/i18n/request.ts        (reads routing.locales / defaultLocale)
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const routing = defineRouting({
  locales: ['da', 'en'],
  defaultLocale: 'da',
  // Default locale (da) has no URL prefix; other locales (en) are prefixed.
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
