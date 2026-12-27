import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// The old admin dashboard (/bahlil) and its login are disabled until the new CMS replaces them.
// Its auth_token cookie was a fixed, unsigned value that anyone could forge, so do not bring it back.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Not Found' }, { status: 404 });
  }

  // No route matches this path, so Next.js renders app/not-found.tsx with a 404 status.
  return NextResponse.rewrite(new URL('/halaman-tidak-tersedia', request.url));
}

export const config = {
  matcher: ['/bahlil/:path*', '/api/auth/:path*'],
};
