import { NextResponse } from 'next/server';

/**
 * POST /api/auth/logout
 * 
 * Clears the session cookie and logs out the user
 */
export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Logged out successfully'
  });
  
  // Clear the session cookie
  response.cookies.set({
    name: 'cms_session',
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0, // Expire immediately
    path: '/',
  });
  
  return response;
}

/**
 * GET /api/auth/logout
 * 
 * Also supports GET for simple logout links
 */
export async function GET() {
  const response = NextResponse.redirect(new URL('/login', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3006'));
  
  // Clear the session cookie
  response.cookies.set({
    name: 'cms_session',
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  });
  
  return response;
}
