import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_ROUTES = [
  '/',
  '/auth',
  '/auth/oauth-callback',
  '/discover',
  '/marketplace',
  '/docs',
  '/pricing',
];

const PROTECTED_DASHBOARD_ROUTES = [
  '/dashboard',
  '/settings',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip middleware for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  // Get session cookie
  const sessionCookie = request.cookies.get('appwrite-session');
  const hasValidSession = sessionCookie?.value;

  // Check if route is protected dashboard route
  const isDashboardRoute = PROTECTED_DASHBOARD_ROUTES.some(route => 
    pathname.startsWith(route)
  );

  // Check if route is public
  const isPublicRoute = PUBLIC_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route)
  );

  // Handle profile routes (@username)
  const profileMatch = pathname.match(/^\/@([a-zA-Z0-9_-]+)$/);

  if (profileMatch) {
    const userHandle = profileMatch[1];
    // Rewrite /@handle to internal route /u/handle
    const url = request.nextUrl.clone();
    url.pathname = `/u/${userHandle}`;
    return NextResponse.rewrite(url);
  }

  // If user is not authenticated and trying to access protected route
  if (isDashboardRoute && !hasValidSession) {
    const loginUrl = new URL('/auth', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If user is authenticated and trying to access auth page
  if (pathname === '/auth' && hasValidSession) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Create response
  const response = NextResponse.next();

  // Set security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Set session cookie options if it exists
  if (sessionCookie) {
    response.cookies.set('appwrite-session', sessionCookie.value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
