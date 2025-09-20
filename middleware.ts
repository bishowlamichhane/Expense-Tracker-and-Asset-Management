import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
    const url = request.nextUrl

    const pathname = url.pathname
    const isAuthPage =
        pathname.startsWith('/login') ||
        pathname.startsWith('/register') ||
        pathname.startsWith('/verifyemail') ||
        pathname.startsWith('/verify-email')

    // Pages that require authentication
    const isProtectedPage =
        pathname === '/' ||
        pathname.startsWith('/profile')

    // If the user is authenticated, keep them away from auth pages
    if (token && isAuthPage) {
        return NextResponse.redirect(new URL('/', request.url))
    }

    // If the user is not authenticated and tries to access a protected page
    if (!token && isProtectedPage) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}


// See "Matching Paths" below to learn more
export const config = {
    matcher: [
        '/',
        '/:path*',
        '/profile',
        '/login',
        '/register',
        '/verify-email'
    ]
}