// middleware.ts
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req: any) {
  const token = req.headers.get('authorization')?.split(' ')[1];

  if (!token) return NextResponse.redirect(new URL('/login', req.url));

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL('/login', req.url));
  }
}

export const config = {
  matcher: ['/profile/:path*', '/dashboard/:path*'], // protect these routes
};
