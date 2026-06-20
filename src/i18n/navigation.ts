import { createNavigation } from 'next-intl/navigation';
import { routing } from '@/i18n/routing';

/**
 * src/i18n/navigation.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Locale-aware drop-in replacements for next/link and next/navigation.
 *
 * Use these instead of the plain Next.js equivalents for ANY internal
 * navigation (Link, useRouter, usePathname) so that the active locale is
 * automatically preserved — e.g. clicking a nav link while on /en/locations
 * correctly goes to /en/telehealth instead of resetting to /telehealth (da).
 *
 * External links (tel:, mailto:, other domains) should keep using plain <a>.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
