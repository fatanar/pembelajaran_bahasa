import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Protected routes for authenticated users
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');
  const isLearningRoute =
    pathname.startsWith('/soal') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/chapters') ||
    pathname.startsWith('/progress');
  const isAdminRoute = pathname.startsWith('/admin');

  // If user tries to access protected learning/admin routes without token
  if ((isLearningRoute || isAdminRoute) && !token) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  // If already logged in and visiting login/register, redirect to soal
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/soal', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/soal/:path*',
    '/dashboard/:path*',
    '/chapters/:path*',
    '/progress/:path*',
    '/admin/:path*',
    '/login',
    '/register',
  ],
};
