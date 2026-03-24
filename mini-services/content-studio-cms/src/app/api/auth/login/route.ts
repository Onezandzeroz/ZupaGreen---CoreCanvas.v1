import { NextRequest, NextResponse } from 'next/server';
import { 
  verifyPassword, 
  createSessionToken, 
  setSessionCookie,
  getAuthConfig 
} from '@/lib/auth';

/**
 * POST /api/auth/login
 * 
 * Authenticates admin user and creates a session
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password } = body;
    
    // Validate input
    if (!password || typeof password !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Password is required' },
        { status: 400 }
      );
    }
    
    // Get auth configuration
    const { hash, salt, secret } = getAuthConfig();
    
    // Verify password
    const isValid = await verifyPassword(password, hash, salt);
    
    if (!isValid) {
      // Add small delay to prevent brute force
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return NextResponse.json(
        { success: false, error: 'Invalid password' },
        { status: 401 }
      );
    }
    
    // Create session token
    const token = createSessionToken(secret);
    
    // Create response with session cookie
    const response = NextResponse.json({
      success: true,
      message: 'Authenticated successfully'
    });
    
    // Set cookie on response
    response.cookies.set({
      name: 'cms_session',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60, // 24 hours in seconds
      path: '/',
    });
    
    return response;
  } catch (error) {
    console.error('Login error:', error);
    
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
