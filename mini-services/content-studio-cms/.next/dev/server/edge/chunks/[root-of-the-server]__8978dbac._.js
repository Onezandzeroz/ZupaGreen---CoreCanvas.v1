(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__8978dbac._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/exports/index.js [middleware-edge] (ecmascript)");
;
/**
 * CMS Authentication Middleware
 * 
 * Protects all routes except:
 * - /api/auth/* (login/logout endpoints)
 * - /login (login page)
 * - /_next/* (Next.js internals)
 * - Static files
 * 
 * Uses HMAC-signed session tokens stored in HTTP-only cookies
 */ // Session duration must match auth.ts
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
// Public paths that don't require authentication
const PUBLIC_PATHS = [
    '/api/auth/login',
    '/api/auth/logout',
    '/login'
];
// Paths patterns that should be accessible without auth
const PUBLIC_PATTERNS = [
    /^\/_next\//,
    /^\/static\//,
    /\.(ico|png|jpg|jpeg|svg|gif|webp|woff|woff2|ttf|eot)$/
];
/**
 * Check if path is public (doesn't require authentication)
 */ function isPublicPath(pathname) {
    // Check exact matches
    if (PUBLIC_PATHS.includes(pathname)) {
        return true;
    }
    // Check patterns
    for (const pattern of PUBLIC_PATTERNS){
        if (pattern.test(pathname)) {
            return true;
        }
    }
    return false;
}
/**
 * Validate session token with HMAC verification
 * Uses Web Crypto API for Edge runtime compatibility
 */ async function validateSessionToken(token, secret) {
    try {
        const parts = token.split(':');
        if (parts.length !== 3) {
            return false;
        }
        const [timestamp, randomData, signature] = parts;
        const payload = `${timestamp}:${randomData}`;
        // Check if timestamp is valid
        const createdAt = parseInt(timestamp, 36);
        if (isNaN(createdAt)) {
            return false;
        }
        // Check if session has expired
        if (Date.now() > createdAt + SESSION_DURATION_MS) {
            return false;
        }
        // Verify signature format (should be 64 hex chars for SHA-256)
        if (!/^[a-f0-9]{64}$/.test(signature)) {
            return false;
        }
        // Verify HMAC signature using Web Crypto API
        const encoder = new TextEncoder();
        const keyData = encoder.encode(secret);
        const messageData = encoder.encode(payload);
        const key = await crypto.subtle.importKey('raw', keyData, {
            name: 'HMAC',
            hash: 'SHA-256'
        }, false, [
            'sign'
        ]);
        const signatureBuffer = await crypto.subtle.sign('HMAC', key, messageData);
        const expectedSignature = Array.from(new Uint8Array(signatureBuffer)).map((b)=>b.toString(16).padStart(2, '0')).join('');
        // Timing-safe comparison
        if (signature.length !== expectedSignature.length) {
            return false;
        }
        let equal = true;
        for(let i = 0; i < signature.length; i++){
            if (signature[i] !== expectedSignature[i]) {
                equal = false;
            }
        }
        return equal;
    } catch  {
        return false;
    }
}
async function middleware(request) {
    const { pathname } = request.nextUrl;
    // Allow public paths
    if (isPublicPath(pathname)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // Get secret from environment
    const secret = process.env.AUTH_SECRET;
    // If auth is not configured, allow access (for initial setup)
    if (!secret) {
        console.warn('AUTH_SECRET not configured - authentication disabled');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // Check for session cookie
    const sessionCookie = request.cookies.get('cms_session');
    // Validate session
    if (sessionCookie && await validateSessionToken(sessionCookie.value, secret)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // Not authenticated - redirect to login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(loginUrl);
}
const config = {
    matcher: [
        /*
     * Match all request paths except for the ones starting with:
     * - api/auth (auth endpoints)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */ '/((?!api/auth|_next/static|_next/image|favicon.ico).*)'
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__8978dbac._.js.map