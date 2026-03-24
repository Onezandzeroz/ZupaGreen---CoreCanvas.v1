module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[project]/src/lib/content-generator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildContentFromTemplate",
    ()=>buildContentFromTemplate,
    "deleteAttachment",
    ()=>deleteAttachment,
    "deleteContent",
    ()=>deleteContent,
    "deleteContentByType",
    ()=>deleteContentByType,
    "getTemplateDefinition",
    ()=>getTemplateDefinition,
    "getTemplateExample",
    ()=>getTemplateExample,
    "getTemplates",
    ()=>getTemplates,
    "listAttachments",
    ()=>listAttachments,
    "listContent",
    ()=>listContent,
    "parseTemplateFields",
    ()=>parseTemplateFields,
    "readContent",
    ()=>readContent,
    "readContentByType",
    ()=>readContentByType,
    "readTemplate",
    ()=>readTemplate,
    "saveAttachment",
    ()=>saveAttachment,
    "saveContent",
    ()=>saveContent
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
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
 */ const getContentDir = ()=>{
    // 1. Check for environment variable (recommended for production)
    if (process.env.SHARED_CONTENT_PATH) {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(process.env.SHARED_CONTENT_PATH);
    }
    // 2. Try to find project root by looking for the main package.json
    // This works in both development and standalone production mode
    const findProjectRoot = (startDir)=>{
        let currentDir = startDir;
        // Go up max 5 levels to find the project root
        for(let i = 0; i < 5; i++){
            const packageJsonPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(currentDir, 'package.json');
            try {
                // Check if package.json exists and contains the project name
                if (__turbopack_context__.r("[externals]/fs [external] (fs, cjs)").existsSync(packageJsonPath)) {
                    const packageJson = JSON.parse(__turbopack_context__.r("[externals]/fs [external] (fs, cjs)").readFileSync(packageJsonPath, 'utf-8'));
                    // The main project has name 'zupagreen-backend'
                    if (packageJson.name === 'zupagreen-backend') {
                        return currentDir;
                    }
                }
            } catch  {
            // Ignore errors (file not found, parse errors, etc.)
            }
            const parentDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(currentDir);
            if (parentDir === currentDir) break; // Reached root
            currentDir = parentDir;
        }
        return null;
    };
    // Start from the current working directory
    const cwd = process.cwd();
    const projectRoot = findProjectRoot(cwd);
    if (projectRoot) {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(projectRoot, 'shared-content');
    }
    // 3. Fallback: Use cwd and check common patterns
    // If running from mini-services/content-studio-cms (development or standalone)
    if (cwd.includes('content-studio-cms')) {
        // Go up 2 levels from content-studio-cms directory
        return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(cwd, '..', '..', 'shared-content');
    }
    // If running from .next/standalone (production standalone mode)
    if (cwd.includes('.next') || cwd.includes('standalone')) {
        // Go up from .next/standalone to mini-services/content-studio-cms to project root
        // Path: .next/standalone -> content-studio-cms -> mini-services -> project-root
        return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(cwd, '..', '..', '..', '..', 'shared-content');
    }
    // Default: assume running from project root
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(cwd, 'shared-content');
};
const CONTENT_DIR = getContentDir();
// Log the resolved path for debugging (only in development)
if ("TURBOPACK compile-time truthy", 1) {
    console.log(`[CMS] Content directory resolved to: ${CONTENT_DIR}`);
}
const METADATA_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'metadata.json');
// Template type mapping - template names match their folder names
const TEMPLATE_TYPES = [
    'news-post',
    'team-member',
    'case-study',
    'testimonial'
];
// Template name to content directory mapping (for saving content files)
const TEMPLATE_TO_CONTENT_DIR = {
    'news-post': 'news',
    'team-member': 'team',
    'case-study': 'case-studies',
    'testimonial': 'testimonials'
};
// Content directory to template name mapping
const CONTENT_DIR_TO_TEMPLATE = {
    'news': 'news-post',
    'team': 'team-member',
    'case-studies': 'case-study',
    'testimonials': 'testimonial'
};
// Read metadata file
async function readMetadata() {
    try {
        const data = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(METADATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch  {
        return {};
    }
}
// Write metadata file
async function writeMetadata(metadata) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(CONTENT_DIR, {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(METADATA_FILE, JSON.stringify(metadata, null, 2), 'utf-8');
}
function parseTemplateFields(templateContent, contentType) {
    const fields = [];
    try {
        const jsonTemplate = JSON.parse(templateContent);
        if (jsonTemplate.structure) {
            for (const [fieldName, fieldDescription] of Object.entries(jsonTemplate.structure)){
                const desc = String(fieldDescription);
                const label = fieldName.replace(/([A-Z])/g, ' $1').replace(/^./, (str)=>str.toUpperCase()).trim();
                let fieldType = 'text';
                let options;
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
                    options = [
                        'true',
                        'false'
                    ];
                } else if (fieldName === 'category' && desc.includes('Hotel')) {
                    fieldType = 'select';
                    options = [
                        'Hotel & Erhverv',
                        'Sygehus',
                        'Laboratorium',
                        'Bolig',
                        'Kontor',
                        'Industri',
                        'Institution'
                    ];
                } else if (fieldName === 'department' && desc.includes('Ledelse')) {
                    fieldType = 'select';
                    options = [
                        'Ledelse',
                        'Teknisk Afdeling',
                        'Projekt',
                        'Service',
                        'Installation',
                        'Administration',
                        'Lager'
                    ];
                }
                const isOptional = desc.toLowerCase().includes('optional') || fieldName.toLowerCase() === 'image' || fieldName.toLowerCase() === 'images';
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
    } catch  {
    // If parsing fails, return empty fields
    }
    return fields;
}
async function getTemplates() {
    return TEMPLATE_TYPES;
}
async function readTemplate(contentType, templateName) {
    // Template folder name matches template name exactly
    const templatePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'templates', templateName, 'template.json');
    return __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(templatePath, 'utf-8');
}
async function getTemplateDefinition(templateName) {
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
async function getTemplateExample(templateName) {
    try {
        const examplePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'templates', 'examples', `${templateName}-example.json`);
        const content = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(examplePath, 'utf-8');
        return {
            content,
            path: `templates/examples/${templateName}-example.json`
        };
    } catch  {
        // No example file exists, return null
        return null;
    }
}
// Build JSON content from template and field values
function buildJsonContent(templateContent, fieldValues) {
    try {
        const template = JSON.parse(templateContent);
        const result = {};
        const structure = template.structure || {};
        for (const [fieldName, fieldDescription] of Object.entries(structure)){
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
                result[fieldName] = value.split(',').map((v)=>v.trim()).filter((v)=>v);
            } else {
                result[fieldName] = value;
            }
        }
        return JSON.stringify(result, null, 2);
    } catch  {
        return JSON.stringify(fieldValues, null, 2);
    }
}
function buildContentFromTemplate(templateContent, fieldValues, attachments, links, contentType) {
    return buildJsonContent(templateContent, fieldValues);
}
async function saveContent(content, contentType, filename, attachments, links, template) {
    // Determine content directory based on template type
    const contentDirName = template ? TEMPLATE_TO_CONTENT_DIR[template] : 'content';
    if (!contentDirName) {
        throw new Error(`Unknown template: ${template}`);
    }
    const contentDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'content', contentDirName);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(contentDir, {
        recursive: true
    });
    const finalFilename = filename.endsWith('.json') ? filename : `${filename}.json`;
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(contentDir, finalFilename);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(filePath, content, 'utf-8');
    // Save metadata linking attachments to this content
    const metadata = await readMetadata();
    metadata[`${contentDirName}/${finalFilename}`] = {
        attachments: attachments || [],
        links: links || [],
        createdAt: new Date().toISOString(),
        type: contentDirName,
        template
    };
    await writeMetadata(metadata);
    return filePath;
}
async function listContent(contentType) {
    const items = [];
    const metadata = await readMetadata();
    const contentDirs = [
        'news',
        'team',
        'case-studies',
        'testimonials'
    ];
    for (const dir of contentDirs){
        const typeDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'content', dir);
        try {
            const files = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readdir(typeDir);
            for (const file of files){
                if (file.includes('.template.')) continue;
                const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(typeDir, file);
                const stats = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].stat(filePath);
                const metaKey = `${dir}/${file}`;
                // Extract image from content file for thumbnail
                let image;
                try {
                    const content = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(filePath, 'utf-8');
                    const jsonContent = JSON.parse(content);
                    image = jsonContent.image || undefined;
                } catch  {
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
        } catch  {
        // Directory doesn't exist or is empty
        }
    }
    return items.sort((a, b)=>b.modifiedAt.getTime() - a.modifiedAt.getTime());
}
async function readContent(contentType, filename) {
    const contentDirs = [
        'news',
        'team',
        'case-studies',
        'testimonials'
    ];
    for (const dir of contentDirs){
        const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'content', dir, filename);
        try {
            return await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(filePath, 'utf-8');
        } catch  {
        // Try next directory
        }
    }
    throw new Error(`Content not found: ${filename}`);
}
async function readContentByType(contentType, filename) {
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'content', contentType, filename);
    return __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(filePath, 'utf-8');
}
async function deleteContent(contentType, filename) {
    const contentDirs = [
        'news',
        'team',
        'case-studies',
        'testimonials'
    ];
    for (const dir of contentDirs){
        const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'content', dir, filename);
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].unlink(filePath);
            const metadata = await readMetadata();
            delete metadata[`${dir}/${filename}`];
            await writeMetadata(metadata);
            return;
        } catch  {
        // Try next directory
        }
    }
    throw new Error(`Content not found: ${filename}`);
}
async function deleteContentByType(contentType, filename) {
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'content', contentType, filename);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].unlink(filePath);
    const metadata = await readMetadata();
    delete metadata[`${contentType}/${filename}`];
    await writeMetadata(metadata);
}
async function saveAttachment(file, category) {
    let attachmentCategory = category || 'general';
    const fileName = file.name.toLowerCase();
    if (!category) {
        if (fileName.startsWith('news-')) attachmentCategory = 'news';
        else if (fileName.startsWith('team-')) attachmentCategory = 'team';
        else if (fileName.startsWith('case-')) attachmentCategory = 'case-studies';
        else if (fileName.startsWith('testimonial-')) attachmentCategory = 'testimonials';
    }
    const attachmentsDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'attachments', attachmentCategory);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(attachmentsDir, {
        recursive: true
    });
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const finalFilename = `${timestamp}_${originalName}`;
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(attachmentsDir, finalFilename);
    const buffer = Buffer.from(await file.arrayBuffer());
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(filePath, buffer);
    return {
        filename: finalFilename,
        path: `/api/attachments/${finalFilename}`,
        size: buffer.length,
        category: attachmentCategory
    };
}
async function listAttachments() {
    const items = [];
    const metadata = await readMetadata();
    const attachmentLinks = {};
    for (const [contentFile, data] of Object.entries(metadata)){
        if (data.attachments) {
            for (const att of data.attachments){
                const attName = att.split('/').pop() || att;
                if (!attachmentLinks[attName]) {
                    attachmentLinks[attName] = [];
                }
                attachmentLinks[attName].push(contentFile);
            }
        }
    }
    const attachmentCategories = [
        'news',
        'team',
        'case-studies',
        'testimonials',
        'general',
        'examples'
    ];
    for (const category of attachmentCategories){
        const attachmentsDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'attachments', category);
        try {
            const files = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readdir(attachmentsDir);
            for (const file of files){
                const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(attachmentsDir, file);
                const stats = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].stat(filePath);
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
        } catch  {
        // Directory doesn't exist
        }
    }
    return items.sort((a, b)=>b.modifiedAt.getTime() - a.modifiedAt.getTime());
}
async function deleteAttachment(filename) {
    const attachmentCategories = [
        'news',
        'team',
        'case-studies',
        'testimonials',
        'general',
        'examples'
    ];
    for (const category of attachmentCategories){
        const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(CONTENT_DIR, 'attachments', category, filename);
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].unlink(filePath);
            const metadata = await readMetadata();
            for (const [, data] of Object.entries(metadata)){
                if (data.attachments) {
                    data.attachments = data.attachments.filter((att)=>!att.endsWith(filename));
                }
            }
            await writeMetadata(metadata);
            return;
        } catch  {
        // Try next category
        }
    }
    throw new Error(`Attachment not found: ${filename}`);
}
}),
"[project]/src/app/api/content/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content-generator.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const content = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listContent"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: content
        });
    } catch (error) {
        console.error('Error listing content:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to list content'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { contentType, template, filename, fieldValues, content: rawContent, attachments, links } = body;
        if (!contentType) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Missing required field: contentType'
            }, {
                status: 400
            });
        }
        let finalContent;
        if (template && fieldValues) {
            // Build content from template and field values
            const templateDef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTemplateDefinition"])(template);
            if (!templateDef) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    error: 'Template not found: ' + template
                }, {
                    status: 404
                });
            }
            finalContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildContentFromTemplate"])(templateDef.rawContent, fieldValues, attachments, links, 'json');
        } else if (rawContent) {
            finalContent = rawContent;
        } else {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Either template+fieldValues or content is required'
            }, {
                status: 400
            });
        }
        // Generate filename if not provided
        const timestamp = Date.now();
        const slugName = fieldValues?.title || fieldValues?.name || fieldValues?.slug;
        const slugifiedName = slugName ? slugName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : null;
        let finalFilename = filename || slugifiedName || `content_${timestamp}`;
        // Add template prefix if applicable
        if (template && !finalFilename.startsWith(template.split('-')[0] + '-')) {
            const templatePrefix = template.split('-')[0] + '-';
            finalFilename = templatePrefix + finalFilename;
        }
        // Save the content
        const savedPath = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveContent"])(finalContent, 'json', finalFilename, attachments, links, template);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: {
                content: finalContent,
                filename: `${finalFilename}.json`,
                path: savedPath,
                type: contentType,
                attachmentCount: attachments?.length || 0,
                linkCount: links?.length || 0,
                template
            }
        });
    } catch (error) {
        console.error('Content save error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to save content'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e31b2f18._.js.map