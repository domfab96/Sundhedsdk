import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match every pathname except static assets, api routes, and _next internals
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
