import { cookies } from 'next/headers';
import crypto from 'crypto';

/**
 * CMS Authentication System
 * 
 * Uses scrypt for password hashing (Node.js built-in, no external dependencies)
 * Session management via secure HTTP-only cookies with HMAC-signed tokens
 * 
 * Environment Variables Required:
 * - ADMIN_PASSWORD_HASH: scrypt hash of the admin password (hex encoded)
 * - ADMIN_PASSWORD_SALT: Random salt used for hashing (hex encoded, 32 bytes)
 * - AUTH_SECRET: Secret key for session tokens (random 32+ char string)
 * 
 * To generate password hash:
 * 1. Run: node scripts/generate-password.js <your-password>
 * 2. Add the output to your .env.local file
 */

// Session configuration
const SESSION_COOKIE_NAME = 'cms_session';
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Hash a password using scrypt
 * @param password - Plain text password
 * @param salt - Salt as hex string
 * @returns Hashed password as hex string
 */
export async function hashPassword(password: string, salt: string): Promise<string> {
  const saltBuffer = Buffer.from(salt, 'hex');
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, saltBuffer, 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey.toString('hex'));
    });
  });
}

/**
 * Verify a password against a stored hash
 * @param password - Plain text password to verify
 * @param hash - Stored password hash (hex)
 * @param salt - Stored salt (hex)
 * @returns True if password matches
 */
export async function verifyPassword(
  password: string,
  hash: string,
  salt: string
): Promise<boolean> {
  try {
    const computedHash = await hashPassword(password, salt);
    // Use timing-safe comparison to prevent timing attacks
    return crypto.timingSafeEqual(
      Buffer.from(computedHash, 'hex'),
      Buffer.from(hash, 'hex')
    );
  } catch {
    return false;
  }
}

/**
 * Create a session token with HMAC signature
 * Format: timestamp:randomData:signature
 * This can be validated statelessly in middleware
 */
export function createSessionToken(secret: string): string {
  const timestamp = Date.now().toString(36);
  const randomData = crypto.randomBytes(16).toString('hex');
  const payload = `${timestamp}:${randomData}`;
  
  // Create HMAC signature
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  
  return `${payload}:${signature}`;
}

/**
 * Validate a session token
 * Checks signature and expiration
 */
export function validateSessionToken(token: string, secret: string): boolean {
  try {
    const parts = token.split(':');
    if (parts.length !== 3) {
      return false;
    }
    
    const [timestamp, randomData, signature] = parts;
    const payload = `${timestamp}:${randomData}`;
    
    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');
    
    if (!crypto.timingSafeEqual(
      Buffer.from(signature, 'hex'),
      Buffer.from(expectedSignature, 'hex')
    )) {
      return false;
    }
    
    // Check expiration
    const createdAt = parseInt(timestamp, 36);
    const expiresAt = createdAt + SESSION_DURATION_MS;
    
    if (Date.now() > expiresAt) {
      return false;
    }
    
    return true;
  } catch {
    return false;
  }
}

/**
 * Get session token from cookie
 */
export async function getSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value || null;
}

/**
 * Set session cookie
 */
export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set({
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: SESSION_DURATION_MS / 1000, // in seconds
    path: '/',
  });
}

/**
 * Clear session cookie
 */
export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Check if user is authenticated
 * Combines getting token from cookie and validating it
 */
export async function isAuthenticated(): Promise<boolean> {
  const token = await getSessionToken();
  if (!token) {
    return false;
  }
  
  const { secret } = getAuthConfig();
  return validateSessionToken(token, secret);
}

/**
 * Get auth configuration from environment
 * Throws if not properly configured
 */
export function getAuthConfig(): { hash: string; salt: string; secret: string } {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  const salt = process.env.ADMIN_PASSWORD_SALT;
  const secret = process.env.AUTH_SECRET;
  
  if (!hash || !salt || !secret) {
    throw new Error(
      'Missing authentication configuration. Please set ADMIN_PASSWORD_HASH, ADMIN_PASSWORD_SALT, and AUTH_SECRET in your environment.'
    );
  }
  
  return { hash, salt, secret };
}

/**
 * Generate a random salt (for initial setup)
 */
export function generateSalt(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Generate a random secret (for initial setup)
 */
export function generateSecret(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Export for middleware (Edge runtime compatible)
export { SESSION_COOKIE_NAME, SESSION_DURATION_MS };
