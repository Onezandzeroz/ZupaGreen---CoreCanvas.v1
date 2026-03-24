/**
 * PM2 Ecosystem Configuration
 * 
 * Usage:
 *   pm2 start ecosystem.config.js    # Start all services
 *   pm2 stop all                      # Stop all services
 *   pm2 restart all                   # Restart all services
 *   pm2 logs                          # View all logs
 *   pm2 monit                         # Monitor processes
 * 
 * Important:
 * - Set SHARED_CONTENT_PATH to the absolute path of your shared-content directory
 * - Set AUTH_SECRET, ADMIN_PASSWORD_HASH, ADMIN_PASSWORD_SALT for CMS authentication
 * - Ensure logs directory exists before starting
 * - Build both applications first: bun run build:all
 * 
 * CMS Authentication Setup:
 *   1. cd mini-services/content-studio-cms
 *   2. node scripts/generate-password.js "your-password"
 *   3. Copy the output values below
 */

// Get the absolute path to the project root
const path = require('path');
const projectRoot = __dirname;

// ============================================================================
// CMS AUTHENTICATION CONFIGURATION
// Generate these values using: node scripts/generate-password.js "your-password"
// ============================================================================
const CMS_AUTH = {
  // Session signing secret (random 64-char hex string)
  AUTH_SECRET: process.env.CMS_AUTH_SECRET || '',
  
  // Password hash (generated from scripts/generate-password.js)
  ADMIN_PASSWORD_HASH: process.env.CMS_ADMIN_PASSWORD_HASH || '',
  
  // Password salt (generated from scripts/generate-password.js)
  ADMIN_PASSWORD_SALT: process.env.CMS_ADMIN_PASSWORD_SALT || '',
};

module.exports = {
  apps: [
    {
      name: 'corecanvas-main',
      cwd: projectRoot,
      script: 'node',
      args: '.next/standalone/server.js',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        // Shared content path - uses absolute path for reliability
        SHARED_CONTENT_PATH: path.join(projectRoot, 'shared-content')
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: path.join(projectRoot, 'logs', 'main-error.log'),
      out_file: path.join(projectRoot, 'logs', 'main-out.log'),
      log_file: path.join(projectRoot, 'logs', 'main-combined.log'),
      time: true
    },
    {
      name: 'corecanvas-cms',
      // Run from the CMS directory (required for standalone mode)
      cwd: path.join(projectRoot, 'mini-services', 'content-studio-cms'),
      script: 'node',
      // CMS standalone server.js is at .next/standalone/server.js
      args: '.next/standalone/server.js',
      env: {
        NODE_ENV: 'production',
        PORT: 3006,
        // CRITICAL: Set absolute path to shared-content directory
        SHARED_CONTENT_PATH: path.join(projectRoot, 'shared-content'),
        // Authentication configuration
        AUTH_SECRET: CMS_AUTH.AUTH_SECRET,
        ADMIN_PASSWORD_HASH: CMS_AUTH.ADMIN_PASSWORD_HASH,
        ADMIN_PASSWORD_SALT: CMS_AUTH.ADMIN_PASSWORD_SALT
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      // Log paths relative to project root (using absolute paths)
      error_file: path.join(projectRoot, 'logs', 'cms-error.log'),
      out_file: path.join(projectRoot, 'logs', 'cms-out.log'),
      log_file: path.join(projectRoot, 'logs', 'cms-combined.log'),
      time: true
    }
  ]
};
