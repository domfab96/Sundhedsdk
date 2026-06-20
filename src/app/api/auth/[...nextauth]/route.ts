/**
 * src/app/api/auth/[...nextauth]/route.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * NextAuth route handler. Only exports recognized Next.js Route Handler
 * fields (GET, POST) — the actual provider/callback config lives in
 * @/lib/auth so other Server Components can import `authOptions` without
 * tripping Next.js's route-export validation.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
