import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE } from './lib/cookies/constants'
import { ROUTES } from './constants'

const PUBLIC_ROUTES = [
    '/',
    '/auth',
    '/auth/oauth-callback',
    '/discover',
    '/marketplace',
    '/docs',
    '/pricing',
]

// Protect the entire dashboard route group and any nested routes under /dashboard
const PROTECTED_DASHBOARD_ROUTES = ['/dashboard', '/settings']

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Skip middleware for static files and API routes
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.includes('.') ||
        pathname === '/favicon.ico'
    ) {
        return NextResponse.next()
    }

    // Get session cookie via centralized constant
    const sessionCookie = request.cookies.get(SESSION_COOKIE)
    const hasValidSession = Boolean(sessionCookie?.value)

    // Check if route is protected dashboard route
    const isDashboardRoute = PROTECTED_DASHBOARD_ROUTES.some((route) =>
        pathname.startsWith(route)
    )

    // Check if route is public
    const isPublicRoute = PUBLIC_ROUTES.some(
        (route) => pathname === route || pathname.startsWith(route)
    )

    // Handle profile routes (@username)
    const profileMatch = pathname.match(/^\/@([a-zA-Z0-9_-]+)$/)

    if (profileMatch) {
        const userHandle = profileMatch[1]
        // Rewrite /@handle to internal route /u/handle
        const url = request.nextUrl.clone()
        url.pathname = `/u/${userHandle}`
        return NextResponse.rewrite(url)
    }

    // If user is not authenticated and trying to access protected dashboard route
    if (isDashboardRoute && !hasValidSession) {
        const loginUrl = new URL(ROUTES.AUTH.LOGIN, request.url)
        loginUrl.searchParams.set('redirect', pathname)
        return NextResponse.redirect(loginUrl)
    }

    // If user is authenticated and trying to access auth pages (sign-in or register), redirect to dashboard
    const isAuthRoute =
        pathname === ROUTES.AUTH.LOGIN ||
        pathname === ROUTES.AUTH.REGISTER ||
        pathname.startsWith('/auth')
    if (isAuthRoute && hasValidSession) {
        return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url))
    }

    // Create response
    const response = NextResponse.next()

    // Set security headers
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

    // Cookie setting/management is handled centrally in server actions and cookie helpers.

    return response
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
}
