import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse, type NextRequest } from 'next/server';

// Type for user roles
type UserRole = 'citizen' | 'government';

// Define public routes that don't require authentication
const publicPaths = [
  '/',
  '/citizen-auth',
  '/citizen-auth/(.*)',
  '/gov-auth',
  '/gov-auth/(.*)',
  '/api/(.*)',
  '/_next/(.*)',
  '/((?!_next/static|_next/image|favicon.ico).*)',
];

const isPublicPath = (path: string) => {
  return publicPaths.some(publicPath => {
    const regex = new RegExp(`^${publicPath.replace(/\*/g, '.*')}$`);
    return regex.test(path);
  });
};

// Define protected routes and their required roles
const isProtectedRoute = createRouteMatcher([
  '/citizen/(.*)',
  '/gov-portal/(.*)',
  '/dashboard(.*)'
]);

export default clerkMiddleware(async (auth, request) => {
  const req = request as NextRequest;
  const { sessionClaims, userId } = await auth();
  const { pathname } = req.nextUrl;

  // Allow public routes
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // Handle unauthenticated users
  if (!userId) {
    const signInUrl = new URL('/citizen-auth/login', req.url);
    signInUrl.searchParams.set('redirect_url', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Safely get user role from session claims
  const userRole = (sessionClaims?.publicMetadata as any)?.role as UserRole | undefined;

  // Handle citizen routes
  if (pathname.startsWith('/citizen')) {
    if (userRole === 'citizen') {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/gov-portal/dashboard', req.url));
  }

  // Handle government routes
  if (pathname.startsWith('/gov-portal')) {
    if (userRole === 'government') {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/citizen/dashboard', req.url));
  }

  // Default allow for other routes
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};