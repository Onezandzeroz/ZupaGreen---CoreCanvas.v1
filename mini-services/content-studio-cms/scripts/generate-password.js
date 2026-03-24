#!/usr/bin/env node

/**
 * Password Hash Generation Script
 * 
 * This script generates the required authentication environment variables
 * for the CMS authentication system.
 * 
 * Usage:
 *   node scripts/generate-password.js <your-password>
 *   node scripts/generate-password.js "my-secure-password"
 * 
 * Output:
 *   Copy the output to your .env.local file in the CMS directory
 */

const crypto = require('crypto');

// scrypt configuration
const SALT_LENGTH = 32;
const KEY_LENGTH = 64;

/**
 * Hash a password using scrypt
 */
function hashPassword(password, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, KEY_LENGTH, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey.toString('hex'));
    });
  });
}

/**
 * Generate random hex string
 */
function generateRandomHex(length) {
  return crypto.randomBytes(length).toString('hex');
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('');
    console.log('Content Studio CMS - Password Generator');
    console.log('======================================');
    console.log('');
    console.log('Usage:');
    console.log('  node scripts/generate-password.js <your-password>');
    console.log('');
    console.log('Example:');
    console.log('  node scripts/generate-password.js "MySecureP@ssw0rd!"');
    console.log('');
    console.log('Tips for a strong password:');
    console.log('  - At least 12 characters');
    console.log('  - Mix of uppercase and lowercase letters');
    console.log('  - Include numbers and special characters');
    console.log('  - Avoid common words or patterns');
    console.log('');
    return;
  }
  
  const password = args[0];
  
  // Validate password strength
  if (password.length < 8) {
    console.error('Error: Password must be at least 8 characters long');
    process.exit(1);
  }
  
  // Generate salt
  const salt = generateRandomHex(SALT_LENGTH);
  
  // Generate auth secret
  const secret = generateRandomHex(32);
  
  // Hash the password
  const hash = await hashPassword(password, salt);
  
  console.log('');
  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║           Authentication Configuration Generated               ║');
  console.log('╚════════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log('Add the following to your .env.local file in the CMS directory:');
  console.log('');
  console.log('────────────────────────────────────────────────────────────────');
  console.log(`ADMIN_PASSWORD_HASH=${hash}`);
  console.log(`ADMIN_PASSWORD_SALT=${salt}`);
  console.log(`AUTH_SECRET=${secret}`);
  console.log('────────────────────────────────────────────────────────────────');
  console.log('');
  console.log('⚠️  IMPORTANT:');
  console.log('   - Keep these values secret and never commit them to git');
  console.log('   - .env.local is already in .gitignore');
  console.log('   - Store a backup of these values securely');
  console.log('   - To change password, regenerate all values');
  console.log('');
  console.log('📝 Password strength: ' + (password.length >= 12 ? '✓ Strong' : '⚠ Consider using 12+ characters'));
  console.log('');
}

main().catch(console.error);
