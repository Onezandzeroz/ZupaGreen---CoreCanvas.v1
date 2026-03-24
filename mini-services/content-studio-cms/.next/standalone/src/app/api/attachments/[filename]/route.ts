import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

/**
 * Resolves the shared-content directory path.
 * Uses the same logic as content-generator.ts for consistency.
 */
const getSharedContentDir = (): string => {
  // 1. Check for environment variable (recommended for production)
  if (process.env.SHARED_CONTENT_PATH) {
    return path.resolve(process.env.SHARED_CONTENT_PATH);
  }
  
  // 2. Try to find project root by looking for the main package.json
  const findProjectRoot = (startDir: string): string | null => {
    let currentDir = startDir;
    
    for (let i = 0; i < 5; i++) {
      const packageJsonPath = path.join(currentDir, 'package.json');
      
      try {
        if (require('fs').existsSync(packageJsonPath)) {
          const packageJson = JSON.parse(require('fs').readFileSync(packageJsonPath, 'utf-8'));
          if (packageJson.name === 'zupagreen-backend') {
            return currentDir;
          }
        }
      } catch {
        // Ignore errors
      }
      
      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break;
      currentDir = parentDir;
    }
    
    return null;
  };
  
  const cwd = process.cwd();
  const projectRoot = findProjectRoot(cwd);
  
  if (projectRoot) {
    return path.join(projectRoot, 'shared-content');
  }
  
  // 3. Fallback based on cwd patterns
  if (cwd.includes('content-studio-cms')) {
    return path.join(cwd, '..', '..', 'shared-content');
  }
  
  if (cwd.includes('.next') || cwd.includes('standalone')) {
    return path.join(cwd, '..', '..', '..', '..', 'shared-content');
  }
  
  return path.join(cwd, 'shared-content');
};

const SHARED_CONTENT_DIR = getSharedContentDir();
const ATTACHMENT_CATEGORIES = ['news', 'team', 'case-studies', 'testimonials', 'general', 'examples'];

// GET - Serve attachment file (searches all category folders)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;
    
    // Security: prevent directory traversal
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return NextResponse.json(
        { success: false, error: 'Invalid filename' },
        { status: 400 }
      );
    }
    
    // Try to find the file in each category folder
    for (const category of ATTACHMENT_CATEGORIES) {
      const filePath = path.join(SHARED_CONTENT_DIR, 'attachments', category, filename);
      try {
        const fileBuffer = await fs.readFile(filePath);
        
        // Determine content type based on extension
        const ext = path.extname(filename).toLowerCase();
        const contentTypes: Record<string, string> = {
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.png': 'image/png',
          '.gif': 'image/gif',
          '.webp': 'image/webp',
          '.svg': 'image/svg+xml',
          '.pdf': 'application/pdf',
          '.doc': 'application/msword',
          '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          '.txt': 'text/plain',
          '.csv': 'text/csv',
          '.json': 'application/json',
          '.xml': 'application/xml'
        };
        
        const contentType = contentTypes[ext] || 'application/octet-stream';
        
        return new NextResponse(fileBuffer, {
          headers: {
            'Content-Type': contentType,
            'Content-Disposition': `inline; filename="${filename}"`,
            'Cache-Control': 'public, max-age=31536000'
          }
        });
      } catch {
        // File not found in this category, try next
        continue;
      }
    }
    
    return NextResponse.json(
      { success: false, error: 'File not found' },
      { status: 404 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'File not found' },
      { status: 404 }
    );
  }
}
