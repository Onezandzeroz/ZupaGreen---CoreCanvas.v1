# ZupaGreen---Backend

A production-ready, full-stack web platform with an integrated template-based Content Management System. Built for flexibility, scalability, and ease of content management across any industry or business type.

---

## 🌟 What is ZupaGreen---Backend?

ZupaGreen---Backend is a modern web architecture that separates the public-facing website from the content management system, while sharing a unified content storage layer. This design enables:

- **Non-technical content management** via an intuitive CMS interface
- **Developer-friendly architecture** with type-safe APIs and components
- **Flexible content modeling** through JSON-based templates
- **Zero-database deployment** using file-based content storage
- **Multi-service scalability** with independent service lifecycles

---

## 🏗️ Architecture

### Multi-Service Design

```
                                    ┌─────────────────────────────────┐
                                    │         Caddy Gateway           │
                                    │       (Reverse Proxy)           │
                                    │       Port 81 (External)        │
                                    └─────────────────────────────────┘
                                                    │
                              ┌─────────────────────┴─────────────────────┐
                              │                                           │
                              ▼                                           ▼
              ┌───────────────────────────────┐       ┌───────────────────────────────┐
              │        Main Website           │       │      Content Studio CMS       │
              │         (Frontend)            │       │       (Admin Panel)           │
              │        Next.js 16             │       │        Next.js 16             │
              │         Port 3000             │       │         Port 3006             │
              │                               │       │                               │
              │  • Public pages               │       │  • Content creation           │
              │  • Service/Business pages     │       │  • Template management        │
              │  • Team/About pages           │       │  • Image uploads              │
              │  • Contact forms              │       │  • CRUD operations            │
              │  • Content display            │       │  • Content organization       │
              └───────────────────────────────┘       └───────────────────────────────┘
                              │                                           │
                              └─────────────────────┬─────────────────────┘
                                                    │
                                                    ▼
                              ┌─────────────────────────────────────────────┐
                              │            Shared Content Layer             │
                              │                                             │
                              │  ┌─────────────────┐  ┌─────────────────┐  │
                              │  │   JSON Files    │  │   Attachments   │  │
                              │  │   /json/        │  │   /attachments/ │  │
                              │  │                 │  │                 │  │
                              │  │  • News         │  │  • Images       │  │
                              │  │  • Team         │  │  • Documents    │  │
                              │  │  • Case Studies │  │  • Media        │  │
                              │  │  • Testimonials │  │                 │  │
                              │  │  • Templates    │  │                 │  │
                              │  └─────────────────┘  └─────────────────┘  │
                              └─────────────────────────────────────────────┘
```

### Core Architectural Principles

| Principle | Implementation | Benefit |
|-----------|---------------|---------|
| **Separation of Concerns** | Frontend and CMS run as independent services | Each can be scaled, updated, or deployed independently |
| **Shared Content Layer** | Both services read/write to the same file system | Real-time content sync without database complexity |
| **Gateway Routing** | Caddy proxy with `XTransformPort` parameter | Single external port, clean internal routing |
| **Template-Based Content** | JSON schemas define content structure | Consistent data models, automatic form generation |
| **API-First Design** | RESTful APIs for all content operations | Easy integration with external systems |

---

## 📦 What's Included

### Main Website (Port 3000)

The public-facing web application that displays your business content:

| Feature | Description |
|---------|-------------|
| **Homepage** | Configurable hero, featured content, testimonials, news |
| **About Section** | Company overview, history, leadership team |
| **Team Pages** | Staff profiles with expertise, departments, roles |
| **Services/Products** | Customizable offering pages |
| **Case Studies/Portfolio** | Project showcases with client, challenge, solution, results |
| **Resources/Blog** | News articles, blog posts, FAQ |
| **Contact** | Contact forms with validation and rate limiting |
| **Responsive Design** | Mobile-first, works on all devices |

### Content Studio CMS (Port 3006)

The administrative interface for managing all website content:

| Feature | Description |
|---------|-------------|
| **Template Selection** | Choose from predefined content templates |
| **Rich Text Editing** | Markdown/HTML editor for long-form content |
| **Image Management** | Upload, organize, and attach images to content |
| **Content Organization** | Tabs by content type, search, and filter |
| **CRUD Operations** | Create, read, update, delete any content |
| **Live Previews** | See how content will appear before publishing |
| **Drag & Drop Ordering** | Reorder content display with drag-and-drop |
| **Metadata Management** | Tags, featured status, publication dates |

---

## 🔧 Technology Stack

### Core Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.x | React framework with App Router |
| **React** | 19.x | UI component library |
| **TypeScript** | 5.x | Type-safe development |

### Frontend

| Technology | Purpose |
|------------|---------|
| **Tailwind CSS 4** | Utility-first styling |
| **shadcn/ui** | Production-ready component library (New York style) |
| **Framer Motion** | Animations and transitions |
| **Lucide Icons** | Icon library |

### State Management

| Technology | Purpose |
|------------|---------|
| **TanStack Query** | Server state, caching, data fetching |
| **Zustand** | Client state management |

### Content System

| Technology | Purpose |
|------------|---------|
| **File-based JSON** | Content storage (no database required) |
| **MDX Editor** | Rich text content editing |
| **React Markdown** | Content rendering |

### Infrastructure

| Technology | Purpose |
|------------|---------|
| **Bun** | JavaScript runtime and package manager |
| **Caddy** | Reverse proxy and gateway |
| **Prisma** | ORM available for future database needs |

---

## 📁 Project Structure

```
ZupaGreen---Backend/
│
├── src/                                # Main Website Source
│   ├── app/                            # Next.js App Router
│   │   ├── page.tsx                   # Homepage
│   │   ├── layout.tsx                 # Root layout
│   │   │
│   │   ├── about/                     # About Section
│   │   │   ├── page.tsx               # About overview
│   │   │   ├── team/                  # Team pages
│   │   │   ├── cases/                 # Portfolio/cases
│   │   │   └── history/               # Company history
│   │   │
│   │   ├── services/                  # Services/Products
│   │   │   └── [service-slug]/        # Individual service pages
│   │   │
│   │   ├── resources/                 # Resources
│   │   │   ├── page.tsx               # Resources overview
│   │   │   ├── blog/                  # Blog listing
│   │   │   └── faq/                   # FAQ page
│   │   │
│   │   ├── contact/                   # Contact
│   │   │   └── page.tsx               # Contact form
│   │   │
│   │   └── api/                       # API Routes
│   │       ├── content/               # Content API
│   │       ├── attachments/           # File serving
│   │       └── contact/               # Form submission
│   │
│   ├── components/                    # React Components
│   │   ├── ui/                        # shadcn/ui components
│   │   └── [custom]/                  # Custom components
│   │
│   ├── lib/                           # Utilities
│   │   ├── content-reader.ts          # Content fetching
│   │   ├── utils.ts                   # Helper functions
│   │   └── rate-limit.ts              # Rate limiting
│   │
│   └── hooks/                         # Custom Hooks
│       ├── use-toast.ts               # Toast notifications
│       └── use-mobile.ts              # Mobile detection
│
├── mini-services/
│   └── content-studio-cms/            # CMS Service
│       ├── src/
│       │   ├── app/
│       │   │   ├── page.tsx           # CMS interface
│       │   │   └── api/               # CMS API routes
│       │   │       ├── content/       # Content CRUD
│       │   │       ├── templates/     # Template API
│       │   │       └── upload/        # File uploads
│       │   └── lib/
│       │       └── content-generator.ts # Form generation
│       └── package.json
│
├── shared-content/                    # Shared Content Layer
│   │
│   ├── content/                       # Content Files (organized by type)
│   │   ├── news/                      # News/blog posts
│   │   │   └── news-*.json
│   │   ├── team/                      # Team members
│   │   │   └── team-*.json
│   │   ├── case-studies/              # Case studies/projects
│   │   │   └── case-*.json
│   │   └── testimonials/              # Testimonials/reviews
│   │       └── testimonial-*.json
│   │
│   ├── templates/                     # Content Templates (by type)
│   │   ├── news-post/
│   │   │   └── template.json          # News post template
│   │   ├── team-member/
│   │   │   └── template.json          # Team member template
│   │   ├── case-study/
│   │   │   └── template.json          # Case study template
│   │   └── testimonial/
│   │       └── template.json          # Testimonial template
│   │
│   ├── attachments/                   # Media Files (organized by type)
│   │   ├── news/                      # News images
│   │   ├── team/                      # Team member photos
│   │   ├── case-studies/              # Project images
│   │   ├── testimonials/              # Testimonial images
│   │   └── general/                   # Misc attachments
│   │
│   └── metadata.json                  # Content index & links
│
├── Caddyfile                          # Gateway configuration
├── package.json                       # Main dependencies
├── tailwind.config.ts                 # Styling configuration
└── README.md                          # Documentation
```

---

## 📝 Content System

### Content Types

The platform supports four primary content types, each with customizable templates:

| Content Type | Purpose | Template File |
|--------------|---------|---------------|
| **News Posts** | Blog articles, announcements, updates | `news-post.template.json` |
| **Team Members** | Staff profiles, leadership, specialists | `team-member.template.json` |
| **Case Studies** | Projects, portfolio items, work examples | `case-study.template.json` |
| **Testimonials** | Client reviews, recommendations | `testimonial.template.json` |

### Template System

Templates define the structure and fields for each content type. They enable:

- **Automatic form generation** in the CMS
- **Consistent data structure** across all content
- **Validation rules** for required fields
- **Field type hints** (text, textarea, select, boolean, array, date)

#### Example Template Structure

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "template": "content-type-name",
  "description": "Description of this content type",
  "structure": {
    "fieldName": "type - description (required/optional)",
    "title": "string - Content title (required)",
    "content": "textarea - Main content body (required)",
    "category": "select - Category name (optional)",
    "tags": "array - Comma-separated tags (optional)",
    "featured": "boolean - Highlight this content (optional)"
  },
  "example": {
    "title": "Example Title",
    "content": "Example content...",
    "category": "Category Name",
    "tags": ["tag1", "tag2"],
    "featured": true
  }
}
```

### Content Storage

All content is stored as JSON files in the `shared-content/json/` directory:

```
shared-content/json/
├── news-product-launch.json           # A news post
├── news-company-update.json           # Another news post
├── team-john-smith.json               # A team member
├── team-jane-doe.json                 # Another team member
├── case-website-redesign.json         # A case study
├── testimonial-client-review.json     # A testimonial
└── ...
```

**Naming Convention:** `{type}-{identifier}.json`

This approach provides:
- **Version control** - Track content changes in Git
- **Easy migration** - Copy files to deploy
- **Human-readable** - Direct file inspection
- **No database** - Simplified infrastructure

---

## 🔌 API Reference

### Main Website API

All API routes are located at `/api/` on the main website (port 3000).

#### Content Endpoints

```
GET /api/content/news
GET /api/content/news?limit=5&featured=true
```
Returns news posts. Supports `limit` and `featured` query parameters.

```
GET /api/content/team
GET /api/content/team?leadersOnly=true
GET /api/content/team?nonLeaders=true
```
Returns team members. Filter by leadership status.

```
GET /api/content/case-studies
GET /api/content/case-studies?featured=true&limit=3
```
Returns case studies. Supports filtering.

```
GET /api/content/testimonials
GET /api/content/testimonials?featured=true
```
Returns testimonials.

#### Contact Endpoint

```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 234 567 890",
  "company": "Company Name",
  "message": "Your message here"
}
```
Submits a contact form with rate limiting.

#### Attachments

```
GET /api/attachments/[filename]
```
Serves uploaded files from the shared content directory.

---

### CMS API

The CMS provides CRUD operations for all content types.

#### List Content

```
GET /api/content?type=news
GET /api/content?type=team
GET /api/content?type=case-study
GET /api/content?type=testimonial
```

#### Create Content

```
POST /api/content
Content-Type: application/json

{
  "type": "news-post",
  "data": {
    "title": "New Article",
    "content": "Article content...",
    "tags": ["tag1", "tag2"]
  },
  "template": "news-post"
}
```

#### Update Content

```
PUT /api/content
Content-Type: application/json

{
  "type": "news-post",
  "filename": "news-article-name",
  "data": {
    "title": "Updated Title",
    "content": "Updated content..."
  }
}
```

#### Delete Content

```
DELETE /api/content?type=news&filename=article-name
```

#### Get Templates

```
GET /api/templates
```
Returns all available content templates.

#### Upload Files

```
POST /api/upload
Content-Type: multipart/form-data

file: [image file]
```
Uploads an image to the attachments directory.

---

## 🚀 Getting Started

### Prerequisites

- **Bun** >= 1.0.0 (recommended) or Node.js >= 18
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ZupaGreen---Backend
   ```

2. **Install main website dependencies**
   ```bash
   bun install
   ```

3. **Install CMS dependencies**
   ```bash
   cd mini-services/content-studio-cms
   bun install
   cd ../..
   ```

### Development

Start both services in separate terminals:

**Terminal 1 - Main Website:**
```bash
bun run dev
# Runs on http://localhost:3000
```

**Terminal 2 - CMS:**
```bash
cd mini-services/content-studio-cms
bun run dev
# Runs on http://localhost:3006
```

### Production

```bash
# Build for production
bun run build

# Start production server
bun run start
```

### Production Deployment with PM2 (Recommended for VPS)

This project includes a PM2 ecosystem configuration for production deployment.

#### Prerequisites
```bash
# Install PM2 globally
npm install -g pm2

# Install dependencies (both main app and CMS)
bun install
cd mini-services/content-studio-cms && bun install && cd ../..
```

#### Build for Production
```bash
# Build both main website and CMS
bun run build:all

# Or build individually:
bun run build                           # Main website
cd mini-services/content-studio-cms && bun run build && cd ../..  # CMS
```

#### Start with PM2
```bash
# Start both services with PM2
pm2 start ecosystem.config.js

# Or use npm script
bun run start:pm2

# View logs
pm2 logs

# Monitor processes
pm2 monit

# Stop services
pm2 stop all

# Restart services
pm2 restart all
```

#### PM2 Commands
| Command | Description |
|---------|-------------|
| `pm2 start ecosystem.config.js` | Start all services |
| `pm2 stop all` | Stop all services |
| `pm2 restart all` | Restart all services |
| `pm2 logs` | View all logs |
| `pm2 logs corecanvas-main` | View main website logs |
| `pm2 logs corecanvas-cms` | View CMS logs |
| `pm2 monit` | Real-time monitoring |
| `pm2 save` | Save process list |
| `pm2 startup` | Generate startup script |

#### Production Checklist
- [ ] Install dependencies: `bun install` (both main and CMS)
- [ ] Build both applications: `bun run build:all`
- [ ] Verify `.next/standalone` directories exist
- [ ] Verify `.next/standalone/server.js` files exist (not nested in subfolders)
- [ ] Start PM2: `pm2 start ecosystem.config.js`
- [ ] Save PM2 process list: `pm2 save`
- [ ] Configure PM2 startup: `pm2 startup`
- [ ] Verify logs directory exists: `./logs/`

#### Services
| Service | Port | PM2 Name |
|---------|------|----------|
| Main Website | 3000 | `corecanvas-main` |
| CMS | 3006 | `corecanvas-cms` |

---

## 🔧 Troubleshooting

### Common Issues on Linux/VPS

#### 1. Missing `server.js` in standalone directory

**Symptom:** Error: `Cannot find module '.next/standalone/server.js'`

**Cause:** Next.js detects multiple lockfiles (workspace) and generates the standalone output with nested paths.

**Solution:** Ensure `turbopack.root` is set in `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root: __dirname,
  },
};
```

#### 2. CMS cannot find shared-content directory

**Symptom:** CMS fails to read/write content files.

**Cause:** Path resolution fails in production due to different working directory.

**Solution:** The `ecosystem.config.js` includes `SHARED_CONTENT_PATH` environment variable. Verify it's set correctly:
```javascript
env: {
  SHARED_CONTENT_PATH: '/var/www/ZupaGreen---CoreCanvas/shared-content'
}
```

#### 3. Build fails with `--turbopack` flag

**Symptom:** Build fails or standalone folder is not generated.

**Cause:** Turbopack doesn't support standalone output in some Next.js versions.

**Solution:** The build script should NOT include `--turbopack`:
```json
"build": "next build && shx cp -r .next/static .next/standalone/.next/ && shx cp -r public .next/standalone/"
```

#### 4. Case-sensitivity issues (Windows vs Linux)

**Symptom:** Works on Windows, fails on Linux with "module not found" errors.

**Cause:** Linux is case-sensitive; Windows is not.

**Solution:** Ensure all import paths match the actual file casing exactly.

#### 5. Permission denied on shared-content

**Symptom:** CMS fails to write files.

**Cause:** Process user lacks write permissions.

**Solution:**
```bash
# Fix permissions
chmod -R 755 shared-content/
chown -R www-data:www-data shared-content/  # Or your process user
```

### Debugging Tips

1. **Check CMS logs:**
   ```bash
   pm2 logs corecanvas-cms
   ```

2. **Verify standalone structure:**
   ```bash
   ls -la mini-services/content-studio-cms/.next/standalone/
   # Should show server.js directly, not in a nested folder
   ```

3. **Test content path resolution:**
   The CMS logs the resolved content directory in development mode. Check the console output when starting.

---

## 🔐 CMS Authentication

The Content Studio CMS includes a secure, lightweight authentication system using hashed passwords with HMAC-signed session tokens.

### How It Works

1. **Password Hashing**: Uses Node.js built-in `scrypt` for secure password hashing
2. **Session Tokens**: HMAC-signed tokens with expiration (24 hours default)
3. **Cookie-based Sessions**: HTTP-only, secure cookies for session management
4. **Zero Dependencies**: Uses only Node.js built-in crypto module

### Initial Setup

1. **Generate password hash:**
   ```bash
   cd mini-services/content-studio-cms
   node scripts/generate-password.js "your-secure-password"
   ```

2. **Copy the output to `.env.local`:**
   ```env
   ADMIN_PASSWORD_HASH=<generated-hash>
   ADMIN_PASSWORD_SALT=<generated-salt>
   AUTH_SECRET=<generated-secret>
   ```

3. **For PM2 deployment, set environment variables:**
   ```bash
   export CMS_AUTH_SECRET="<generated-secret>"
   export CMS_ADMIN_PASSWORD_HASH="<generated-hash>"
   export CMS_ADMIN_PASSWORD_SALT="<generated-salt>"
   ```

### Authentication Flow

1. Navigate to `http://localhost:3006/login`
2. Enter the admin password
3. On success, a session cookie is created
4. Session is valid for 24 hours
5. Access `/logout` to clear the session

### Security Features

| Feature | Implementation |
|---------|----------------|
| Password Hashing | scrypt with 64-byte key length |
| Salt | 32-byte random salt per password |
| Session Tokens | HMAC-SHA256 signed with expiration |
| Cookie Security | HTTP-only, Secure, SameSite=strict |
| Timing Attacks | Constant-time comparison for verification |

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ADMIN_PASSWORD_HASH` | Yes | scrypt hash of admin password (hex) |
| `ADMIN_PASSWORD_SALT` | Yes | Random salt used for hashing (hex) |
| `AUTH_SECRET` | Yes | Secret key for session token signing |
| `SHARED_CONTENT_PATH` | No | Absolute path to shared-content directory |

### Changing the Password

1. Generate new credentials:
   ```bash
   node scripts/generate-password.js "new-password"
   ```

2. Update all three environment variables (hash, salt, and secret)

3. Restart the CMS:
   ```bash
   pm2 restart corecanvas-cms
   ```

### Disabling Authentication

For development or private networks, you can disable authentication by:
- Not setting the `AUTH_SECRET` environment variable
- The CMS will log a warning and allow all access

⚠️ **Warning**: Never disable authentication on public-facing servers.

---

## 🎨 Customization

### Adapting for Your Business

The platform is designed to be easily customized for any business type:

#### 1. Update Templates

Edit the template files in `shared-content/json/*.template.json`:

```json
{
  "structure": {
    "category": "select - Your categories here",
    "department": "select - Your departments here"
  }
}
```

#### 2. Modify Categories

Update `content-generator.ts` in the CMS to provide your category options:

```typescript
if (fieldName === 'category') {
  options = ['Category 1', 'Category 2', 'Category 3'];
}
```

#### 3. Customize Pages

Edit the page files in `src/app/` to match your business structure:

- Add new service pages in `src/app/services/`
- Modify team page in `src/app/about/team/`
- Update homepage in `src/app/page.tsx`

#### 4. Style Customization

Update the theme colors in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: "your-brand-color",
    }
  }
}
```

### Adding New Content Types

1. **Create a template** in `shared-content/json/new-type.template.json`
2. **Add CMS support** in `content-generator.ts`
3. **Create API route** in `src/app/api/content/`
4. **Build frontend components** to display the content

---

## 🔐 Gateway Configuration

The Caddy gateway routes requests between services:

```caddyfile
:81 {
    # Route to CMS when XTransformPort=3006
    @cms query XTransformPort=3006
    handle @cms {
        reverse_proxy localhost:3006
    }
    
    # Default: route to main website
    handle {
        reverse_proxy localhost:3000
    }
}
```

### Cross-Service Requests

When making requests between services, use the `gatewayFetch` wrapper:

```typescript
// From CMS to Main Website API
const response = await gatewayFetch('/api/content/team');
```

This automatically adds the `XTransformPort` parameter for proper routing.

---

## 🧪 Quality Assurance

### Code Quality

```bash
# Run ESLint
bun run lint
```

### Type Checking

TypeScript provides compile-time type checking:

```bash
# Check types
bunx tsc --noEmit
```

---

## 🌐 Deployment

### Docker Deployment

```dockerfile
FROM oven/bun:1 AS base
WORKDIR /app

# Install dependencies
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copy source
COPY . .

# Build
RUN bun run build

# Expose port
EXPOSE 3000

# Start server
CMD ["bun", "run", "start"]
```

### Platform Deployment

| Platform | Notes |
|----------|-------|
| **Vercel** | Main website deploys directly; CMS needs separate hosting |
| **Docker** | Containerize both services with shared volume |
| **VPS** | Run both services with Caddy or Nginx reverse proxy |
| **Kubernetes** | Deploy as separate pods with shared PVC for content |

---

## 📋 Feature Checklist

### Main Website
- [x] Responsive design (mobile-first)
- [x] Dark/light theme support
- [x] SEO-optimized pages
- [x] Contact form with validation
- [x] Rate limiting on forms
- [x] Dynamic content loading
- [x] Image optimization
- [x] Accessible components (WCAG 2.1)

### Content Studio CMS
- [x] Template-based content creation
- [x] Rich text editing (Markdown)
- [x] Image upload and management
- [x] Content preview
- [x] CRUD operations
- [x] Drag-and-drop reordering
- [x] Content organization by type
- [x] Search and filter

### Architecture
- [x] Multi-service design
- [x] Shared content layer
- [x] Gateway routing
- [x] File-based storage
- [x] RESTful APIs
- [x] Type-safe development

---

## 📄 License

Proprietary software. Contact the development team for licensing information.

---

## 🤝 Contributing

This is a private project. Contact the development team for contribution guidelines.

---

**ZupaGreen---Backend** - A production-ready web platform with integrated content management.
