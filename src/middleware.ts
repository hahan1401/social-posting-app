import { auth } from '@/auth';
import { NextRequest, NextResponse } from 'next/server';

const PUBLIB_URL = ['/login'];

// export default auth((req) => {
//   console.log('req===', req);
//   // req.auth
// });

const authMiddleware = auth((req) => {
  if (!req.auth || (req.auth.user?.expiresAt ?? 0) < parseInt(new Date().valueOf().toString().slice(0, -3))) {
    // return signOut({ redirect: true, redirectTo: '/login' });
    return NextResponse.redirect(new URL('/logout', req.url));
  }
  return NextResponse.next();
});

export default function middleware(req: NextRequest) {
  const isPublicPage = req.nextUrl.pathname.includes(PUBLIB_URL[0]);

  if (isPublicPage) {
    return NextResponse.next();
  } else {
    return (authMiddleware as any)(req);
  }
}

// Optionally, don't invoke Middleware on some paths
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|logout).*)'],
};
