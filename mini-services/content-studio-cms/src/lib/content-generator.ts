import fs from 'fs/promises';
import path from 'path';

/**
 * Resolves the shared-content directory path.
 * 
 * Priority order:
 * 1. SHARED_CONTENT_PATH environment variable (recommended for production/PM2)
 * 2. Relative to project root (detected by finding package.json with name 'zupagreen-backend')
 * 3. Fallback based on cwd detection
 * 
 * For production/PM2, set SHARED_CONTENT_PATH in ecosystem.config.js:
 *   env: {
 *     SHARED_CONTENT_PATH: '/var/www/ZupaGreen---CoreCanvas/shared-content'
 *   }
 */
const getContentDir = (): string => {
  // 1. Check for environment variable (recommended for production)
  if (process.env.SHARED_CONTENT_PATH) {
    return path.resolve(process.env.SHARED_CONTENT_PATH);
  }
  
  // 2. Try to find project root by looking for the main package.json
  // This works in both development and standalone production mode
  const findProjectRoot = (startDir: string): string | null => {
    let currentDir = startDir;
    
    // Go up max 5 levels to find the project root
    for (let i = 0; i < 5; i++) {
      const packageJsonPath = path.join(currentDir, 'package.json');
      
      try {
        // Check if package.json exists and contains the project name
        if (require('fs').existsSync(packageJsonPath)) {
          const packageJson = JSON.parse(require('fs').readFileSync(packageJsonPath, 'utf-8'));
          // The main project has name 'zupagreen-backend'
          if (packageJson.name === 'zupagreen-backend') {
            return currentDir;
          }
        }
      } catch {
        // Ignore errors (file not found, parse errors, etc.)
      }
      
      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break; // Reached root
      currentDir = parentDir;
    }
    
    return null;
  };
  
  // Start from the current working directory
  const cwd = process.cwd();
  const projectRoot = findProjectRoot(cwd);
  
  if (projectRoot) {
    return path.join(projectRoot, 'shared-content');
  }
  
  // 3. Fallback: Use cwd and check common patterns
  // If running from mini-services/content-studio-cms (development or standalone)
  if (cwd.includes('content-studio-cms')) {
    // Go up 2 levels from content-studio-cms directory
    return path.join(cwd, '..', '..', 'shared-content');
  }
  
  // If running from .next/standalone (production standalone mode)
  if (cwd.includes('.next') || cwd.includes('standalone')) {
    // Go up from .next/standalone to mini-services/content-studio-cms to project root
    // Path: .next/standalone -> content-studio-cms -> mini-services -> project-root
    return path.join(cwd, '..', '..', '..', '..', 'shared-content');
  }
  
  // Default: assume running from project root
  return path.join(cwd, 'shared-content');
};

const CONTENT_DIR = getContentDir();

// Log the resolved path for debugging (only in development)
if (process.env.NODE_ENV !== 'production') {
  console.log(`[CMS] Content directory resolved to: ${CONTENT_DIR}`);
}
const METADATA_FILE = path.join(CONTENT_DIR, 'metadata.json');

// Template type mapping - template names match their folder names
const TEMPLATE_TYPES = ['news-post', 'team-member', 'case-study', 'testimonial'] as const;
type TemplateType = typeof TEMPLATE_TYPES[number];

// Content types supported
export type ContentType = 'json';

export interface TemplateField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'date' | 'select';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  defaultValue?: string;
}

export interface TemplateDefinition {
  name: string;
  contentType: ContentType;
  fields: TemplateField[];
  rawContent: string;
}

export interface ContentItem {
  name: string;
  path: string;
  type: string;
  contentType: 'news' | 'team' | 'case-studies' | 'testimonials';
  size: number;
  createdAt: Date;
  modifiedAt: Date;
  template?: string;
  image?: string; // Thumbnail image from content
}

export interface AttachmentItem {
  name: string;
  path: string;
  type: string;
  category: string;
  size: number;
  createdAt: Date;
  modifiedAt: Date;
  linkedContent?: string[];
}

export interface ContentMetadata {
  [contentFile: string]: {
    attachments: string[];
    links: { id: string; url: string; title: string }[];
    createdAt: string;
    type: string;
    template?: string;
  };
}

// Template name to content directory mapping (for saving content files)
const TEMPLATE_TO_CONTENT_DIR: Record<string, string> = {
  'news-post': 'news',
  'team-member': 'team',
  'case-study': 'case-studies',
  'testimonial': 'testimonials'
};

// Content directory to template name mapping
const CONTENT_DIR_TO_TEMPLATE: Record<string, string> = {
  'news': 'news-post',
  'team': 'team-member',
  'case-studies': 'case-study',
  'testimonials': 'testimonial'
};

// Read metadata file
async function readMetadata(): Promise<ContentMetadata> {
  try {
    const data = await fs.readFile(METADATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return {};
  }
}

// Write metadata file
async function writeMetadata(metadata: ContentMetadata): Promise<void> {
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  await fs.writeFile(METADATA_FILE, JSON.stringify(metadata, null, 2), 'utf-8');
}

// Parse template to extract fields
export function parseTemplateFields(templateContent: string, contentType?: ContentType): TemplateField[] {
  const fields: TemplateField[] = [];
  
  try {
    const jsonTemplate = JSON.parse(templateContent);
    if (jsonTemplate.structure) {
      for (const [fieldName, fieldDescription] of Object.entries(jsonTemplate.structure)) {
        const desc = String(fieldDescription);
        
        const label = fieldName
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, str => str.toUpperCase())
          .trim();
        
        let fieldType: TemplateField['type'] = 'text';
        let options: string[] | undefined;
        let placeholder = '';
        
        if (desc.includes('array')) {
          fieldType = 'textarea';
          placeholder = 'Comma-separated values';
        } else if (desc.includes('textarea')) {
          fieldType = 'textarea';
        } else if (desc.includes('HTML') || desc.includes('Markdown') || desc.includes('content')) {
          fieldType = 'textarea';
        } else if (desc.includes('number') || desc.includes('rating')) {
          fieldType = 'number';
        } else if (desc.includes('date') || desc.includes('Time')) {
          fieldType = 'date';
        } else if (desc.includes('boolean')) {
          fieldType = 'select';
          options = ['true', 'false'];
        } else if (fieldName === 'category' && desc.includes('Hotel')) {
          fieldType = 'select';
          options = ['Hotel & Erhverv', 'Sygehus', 'Laboratorium', 'Bolig', 'Kontor', 'Industri', 'Institution'];
        } else if (fieldName === 'department' && desc.includes('Ledelse')) {
          fieldType = 'select';
          options = ['Ledelse', 'Teknisk Afdeling', 'Projekt', 'Service', 'Installation', 'Administration', 'Lager'];
        }
        
        const isOptional = desc.toLowerCase().includes('optional') || 
          fieldName.toLowerCase() === 'image' || 
          fieldName.toLowerCase() === 'images';
        
        const match = desc.match(/-\s*(.+)/);
        if (match && !placeholder) {
          placeholder = match[1];
        }
        
        fields.push({
          name: fieldName,
          label,
          type: fieldType,
          required: !isOptional,
          placeholder,
          options
        });
      }
      return fields;
    }
  } catch {
    // If parsing fails, return empty fields
  }
  
  return fields;
}

// Get available templates
export async function getTemplates(): Promise<string[]> {
  return TEMPLATE_TYPES;
}

// Read template content - template folders use template names directly (news-post, team-member, etc.)
export async function readTemplate(contentType: ContentType, templateName: string): Promise<string> {
  // Template folder name matches template name exactly
  const templatePath = path.join(CONTENT_DIR, 'templates', templateName, 'template.json');
  return fs.readFile(templatePath, 'utf-8');
}

// Get template with parsed fields
export async function getTemplateDefinition(templateName: string): Promise<TemplateDefinition | null> {
  try {
    const rawContent = await readTemplate('json', templateName);
    const fields = parseTemplateFields(rawContent, 'json');
    
    return {
      name: templateName,
      contentType: 'json',
      fields,
      rawContent
    };
  } catch (error) {
    console.error(`Failed to load template: ${templateName}`, error);
    return null;
  }
}

// Get example file for template
export async function getTemplateExample(templateName: string): Promise<{ content: string; path: string } | null> {
  try {
    const examplePath = path.join(CONTENT_DIR, 'templates', 'examples', `${templateName}-example.json`);
    const content = await fs.readFile(examplePath, 'utf-8');
    return {
      content,
      path: `templates/examples/${templateName}-example.json`
    };
  } catch {
    // No example file exists, return null
    return null;
  }
}

// Build JSON content from template and field values
function buildJsonContent(templateContent: string, fieldValues: Record<string, string>): string {
  try {
    const template = JSON.parse(templateContent);
    const result: Record<string, unknown> = {};
    
    const structure = template.structure || {};
    
    for (const [fieldName, fieldDescription] of Object.entries(structure)) {
      const desc = String(fieldDescription);
      const value = fieldValues[fieldName];
      
      if (value === undefined || value === '') {
        continue;
      }
      
      if (desc.includes('boolean')) {
        result[fieldName] = value === 'true';
      } else if (desc.match(/^number|^rating/)) {
        const num = parseFloat(value);
        if (!isNaN(num)) {
          result[fieldName] = num;
        }
      } else if (desc.includes('array of')) {
        result[fieldName] = value.split(',').map(v => v.trim()).filter(v => v);
      } else {
        result[fieldName] = value;
      }
    }
    
    return JSON.stringify(result, null, 2);
  } catch {
    return JSON.stringify(fieldValues, null, 2);
  }
}

// Build content from template and field values
export function buildContentFromTemplate(
  templateContent: string, 
  fieldValues: Record<string, string>,
  attachments?: string[],
  links?: { id: string; url: string; title: string }[],
  contentType?: ContentType
): string {
  return buildJsonContent(templateContent, fieldValues);
}

// Move attachment to the correct category folder
async function moveAttachmentToCategory(attachmentPath: string, targetCategory: string): Promise<string> {
  // Extract filename from path (could be full path or just filename)
  const filename = attachmentPath.split('/').pop() || attachmentPath;
  
  // Find the current location of the attachment
  const attachmentCategories = ['news', 'team', 'case-studies', 'testimonials', 'general', 'examples'];
  let sourcePath: string | null = null;
  let sourceCategory: string | null = null;
  
  for (const category of attachmentCategories) {
    const testPath = path.join(CONTENT_DIR, 'attachments', category, filename);
    try {
      await fs.access(testPath);
      sourcePath = testPath;
      sourceCategory = category;
      break;
    } catch {
      // File not in this category
    }
  }
  
  if (!sourcePath || !sourceCategory) {
    // Attachment not found on disk, return original path
    return attachmentPath;
  }
  
  // If already in the correct category, no need to move
  if (sourceCategory === targetCategory) {
    return attachmentPath;
  }
  
  // Move the file to the target category
  const targetDir = path.join(CONTENT_DIR, 'attachments', targetCategory);
  await fs.mkdir(targetDir, { recursive: true });
  
  const targetPath = path.join(targetDir, filename);
  
  // Check if file with same name exists in target
  try {
    await fs.access(targetPath);
    // File exists in target, remove it first (or we could rename, but let's overwrite)
    await fs.unlink(targetPath);
  } catch {
    // File doesn't exist in target, good
  }
  
  // Move the file
  await fs.rename(sourcePath, targetPath);
  
  // Return the new path
  return `/api/attachments/${filename}`;
}

// Save content directly to filesystem
export async function saveContent(
  content: string,
  contentType: ContentType,
  filename: string,
  attachments?: string[],
  links?: { id: string; url: string; title: string }[],
  template?: string
): Promise<string> {
  // Determine content directory based on template type
  const contentDirName = template ? TEMPLATE_TO_CONTENT_DIR[template] : 'content';
  if (!contentDirName) {
    throw new Error(`Unknown template: ${template}`);
  }
  
  const contentDir = path.join(CONTENT_DIR, 'content', contentDirName);
  await fs.mkdir(contentDir, { recursive: true });
  
  const finalFilename = filename.endsWith('.json') ? filename : `${filename}.json`;
  const filePath = path.join(contentDir, finalFilename);
  
  // Move attachments to the correct category folder
  let updatedAttachments: string[] = [];
  let updatedContent = content;
  
  if (attachments && attachments.length > 0) {
    for (const attachmentPath of attachments) {
      const newPath = await moveAttachmentToCategory(attachmentPath, contentDirName);
      updatedAttachments.push(newPath);
    }
    
    // Update image paths in the content JSON
    try {
      const jsonContent = JSON.parse(content);
      if (jsonContent.image && attachments.includes(jsonContent.image)) {
        const oldPath = jsonContent.image;
        const newPath = updatedAttachments[attachments.indexOf(oldPath)];
        if (newPath) {
          jsonContent.image = newPath;
          updatedContent = JSON.stringify(jsonContent, null, 2);
        }
      }
    } catch {
      // If parsing fails, keep original content
    }
  }
  
  await fs.writeFile(filePath, updatedContent, 'utf-8');
  
  // Save metadata linking attachments to this content
  const metadata = await readMetadata();
  metadata[`${contentDirName}/${finalFilename}`] = {
    attachments: updatedAttachments,
    links: links || [],
    createdAt: new Date().toISOString(),
    type: contentDirName,
    template
  };
  await writeMetadata(metadata);
  
  return filePath;
}

// List all content files
export async function listContent(contentType?: ContentType): Promise<ContentItem[]> {
  const items: ContentItem[] = [];
  const metadata = await readMetadata();
  
  const contentDirs = ['news', 'team', 'case-studies', 'testimonials'] as const;
  
  for (const dir of contentDirs) {
    const typeDir = path.join(CONTENT_DIR, 'content', dir);
    try {
      const files = await fs.readdir(typeDir);
      
      for (const file of files) {
        if (file.includes('.template.')) continue;
        
        const filePath = path.join(typeDir, file);
        const stats = await fs.stat(filePath);
        const metaKey = `${dir}/${file}`;
        
        // Extract image from content file for thumbnail
        let image: string | undefined;
        try {
          const content = await fs.readFile(filePath, 'utf-8');
          const jsonContent = JSON.parse(content);
          image = jsonContent.image || undefined;
        } catch {
          // If parsing fails, no image
        }
        
        items.push({
          name: file,
          path: `/content/${dir}/${file}`,
          type: 'json',
          contentType: dir,
          size: stats.size,
          createdAt: stats.birthtime,
          modifiedAt: stats.mtime,
          template: metadata[metaKey]?.template || CONTENT_DIR_TO_TEMPLATE[dir],
          image
        });
      }
    } catch {
      // Directory doesn't exist or is empty
    }
  }

  return items.sort((a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime());
}

// Read content file
export async function readContent(contentType: ContentType, filename: string): Promise<string> {
  const contentDirs = ['news', 'team', 'case-studies', 'testimonials'];
  
  for (const dir of contentDirs) {
    const filePath = path.join(CONTENT_DIR, 'content', dir, filename);
    try {
      return await fs.readFile(filePath, 'utf-8');
    } catch {
      // Try next directory
    }
  }
  
  throw new Error(`Content not found: ${filename}`);
}

// Read content file by type
export async function readContentByType(contentType: string, filename: string): Promise<string> {
  const filePath = path.join(CONTENT_DIR, 'content', contentType, filename);
  return fs.readFile(filePath, 'utf-8');
}

// Delete content file
export async function deleteContent(contentType: ContentType, filename: string): Promise<void> {
  const contentDirs = ['news', 'team', 'case-studies', 'testimonials'];
  
  for (const dir of contentDirs) {
    const filePath = path.join(CONTENT_DIR, 'content', dir, filename);
    try {
      await fs.unlink(filePath);
      
      const metadata = await readMetadata();
      delete metadata[`${dir}/${filename}`];
      await writeMetadata(metadata);
      
      return;
    } catch {
      // Try next directory
    }
  }
  
  throw new Error(`Content not found: ${filename}`);
}

// Delete content file by type
export async function deleteContentByType(contentType: string, filename: string): Promise<void> {
  const filePath = path.join(CONTENT_DIR, 'content', contentType, filename);
  await fs.unlink(filePath);
  
  const metadata = await readMetadata();
  delete metadata[`${contentType}/${filename}`];
  await writeMetadata(metadata);
}

// Save attachment
export async function saveAttachment(file: File, category?: string): Promise<{ filename: string; path: string; size: number; category: string }> {
  let attachmentCategory = category || 'general';
  const fileName = file.name.toLowerCase();
  
  if (!category) {
    if (fileName.startsWith('news-')) attachmentCategory = 'news';
    else if (fileName.startsWith('team-')) attachmentCategory = 'team';
    else if (fileName.startsWith('case-')) attachmentCategory = 'case-studies';
    else if (fileName.startsWith('testimonial-')) attachmentCategory = 'testimonials';
  }
  
  const attachmentsDir = path.join(CONTENT_DIR, 'attachments', attachmentCategory);
  await fs.mkdir(attachmentsDir, { recursive: true });
  
  // Use the original filename, only add suffix if file already exists (collision handling)
  const originalName = file.name;
  let finalFilename = originalName;
  let filePath = path.join(attachmentsDir, finalFilename);
  
  // Check if file exists and add a counter suffix if needed
  try {
    await fs.access(filePath);
    // File exists, need to find a new name
    const ext = path.extname(originalName);
    const baseName = path.basename(originalName, ext);
    let counter = 1;
    while (true) {
      finalFilename = `${baseName}-${counter}${ext}`;
      filePath = path.join(attachmentsDir, finalFilename);
      try {
        await fs.access(filePath);
        counter++;
      } catch {
        // File doesn't exist, use this name
        break;
      }
    }
  } catch {
    // File doesn't exist, use original name
  }
  
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(filePath, buffer);
  
  return {
    filename: finalFilename,
    path: `/api/attachments/${finalFilename}`,
    size: buffer.length,
    category: attachmentCategory
  };
}

// List attachments with linked content info
export async function listAttachments(): Promise<AttachmentItem[]> {
  const items: AttachmentItem[] = [];
  const metadata = await readMetadata();
  
  const attachmentLinks: Record<string, string[]> = {};
  for (const [contentFile, data] of Object.entries(metadata)) {
    if (data.attachments) {
      for (const att of data.attachments) {
        const attName = att.split('/').pop() || att;
        if (!attachmentLinks[attName]) {
          attachmentLinks[attName] = [];
        }
        attachmentLinks[attName].push(contentFile);
      }
    }
  }
  
  const attachmentCategories = ['news', 'team', 'case-studies', 'testimonials', 'general', 'examples'];
  
  for (const category of attachmentCategories) {
    const attachmentsDir = path.join(CONTENT_DIR, 'attachments', category);
    try {
      const files = await fs.readdir(attachmentsDir);
      
      for (const file of files) {
        const filePath = path.join(attachmentsDir, file);
        const stats = await fs.stat(filePath);
        
        let type = 'file';
        if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file)) type = 'image';
        else if (/\.(mp4|webm|mov|avi)$/i.test(file)) type = 'video';
        else if (/\.pdf$/i.test(file)) type = 'pdf';
        
        items.push({
          name: file,
          path: `/api/attachments/${file}`,
          type,
          category,
          size: stats.size,
          createdAt: stats.birthtime,
          modifiedAt: stats.mtime,
          linkedContent: attachmentLinks[file] || []
        });
      }
    } catch {
      // Directory doesn't exist
    }
  }
  
  return items.sort((a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime());
}

// Delete attachment and update metadata
export async function deleteAttachment(filename: string): Promise<void> {
  const attachmentCategories = ['news', 'team', 'case-studies', 'testimonials', 'general', 'examples'];
  
  for (const category of attachmentCategories) {
    const filePath = path.join(CONTENT_DIR, 'attachments', category, filename);
    try {
      await fs.unlink(filePath);
      
      const metadata = await readMetadata();
      for (const [, data] of Object.entries(metadata)) {
        if (data.attachments) {
          data.attachments = data.attachments.filter(
            att => !att.endsWith(filename)
          );
        }
      }
      await writeMetadata(metadata);
      
      return;
    } catch {
      // Try next category
    }
  }
  
  throw new Error(`Attachment not found: ${filename}`);
}
