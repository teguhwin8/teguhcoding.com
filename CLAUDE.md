# Teguh Coding - Personal Website & Tech Blog

## Project Overview

Teguh Coding adalah personal website dan tech blog yang dibangun dengan Next.js 16. Website ini menampilkan portfolio, blog posts tentang teknologi, dan berbagai fitur AI-powered untuk content generation.

**Live URL**: teguhcoding.com  
**Tech Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Radix UI  
**Content**: Payload CMS + PostgreSQL, isi artikel ditulis dalam Markdown  
**Deployment**: Vercel

**Tampilan**: baca `DESIGN.md` sebelum mengubah UI. Warna, ukuran tulisan, dan komponen yang boleh dipakai ada di sana.

## Architecture & Technology Stack

### Core Technologies
- **Framework**: Next.js 16.5.3 dengan App Router
- **React**: Version 19.3.1
- **TypeScript**: 5.3.3
- **Styling**: Tailwind CSS 3.4.1 dengan tailwindcss-animate
- **UI Components**: Radix UI (comprehensive component library)
- **Forms**: React Hook Form + Zod validation
- **AI Integration**: OpenAI API untuk content generation

### Key Libraries
- **Content Processing**:
  - `gray-matter`: Frontmatter parsing untuk markdown files
  - `react-markdown`: Markdown rendering
  - `cheerio`: Web scraping untuk content extraction
  
- **UI/UX**:
  - `lucide-react`: Icon library
  - `sonner`: Toast notifications
  - `cmdk`: Command menu
  - `embla-carousel-react`: Carousel component
  - `react-resizable-panels`: Resizable panel layouts
  
- **Utilities**:
  - `date-fns`: Date manipulation
  - `clsx` + `tailwind-merge`: Conditional classnames
  - `class-variance-authority`: Component variants

## File Structure

```
teguhcoding.com/
├── app/
│   ├── (frontend)/               # Alamat halaman Indonesia. Isinya memanggil components/pages
│   │   ├── [...rest]/            # Mengarahkan alamat asal ke not-found.tsx
│   │   └── preview/[id]/         # Pratinjau draft, hanya untuk admin yang login
│   ├── (frontend-en)/en/         # Alamat halaman Inggris, isi dan layout yang sama
│   ├── (payload)/                # Dashboard /admin dan REST API /cms-api milik Payload
│   ├── api/                      # contact, chat, search, generate-*, publish-post, delete-post
│   ├── llms.txt/, robots.ts, sitemap.ts
├── payload.config.ts             # Konfigurasi CMS
├── payload-types.ts              # Dibuat otomatis: pnpm cms:types
├── cms/
│   ├── collections/, globals/    # Artikel, Project, Gambar, Calon klien, Admin, Layanan & Harga
│   ├── components/content-editor/ # Editor visual artikel (MDXEditor, disimpan sebagai Markdown)
│   ├── hooks/                    # Hapus cache dan kirim IndexNow setelah publish
│   ├── migrations/               # Perubahan skema database
│   ├── import.ts, seed/          # Impor sekali jalan dari konten berbasis file
├── components/                   # React components
│   ├── pages/                    # Isi tiap halaman publik, menerima prop `locale`
│   ├── site-layout.tsx           # Layout publik untuk kedua bahasa
│   ├── locale-switcher.tsx       # Tombol ganti bahasa
│   ├── ui/                       # Radix UI components (shadcn/ui style)
│   ├── hero.tsx                  # Homepage hero
│   ├── navigation.tsx            # Main navigation
│   ├── footer.tsx                # Site footer
│   ├── article-card.tsx          # Blog post card
│   ├── page-header.tsx, section-heading.tsx # Judul halaman dan judul bagian
│   ├── project-card.tsx, price-list.tsx, history-item.tsx, cta-band.tsx
│   ├── cover-image.tsx, article-cover.tsx # Cover artikel, dibuat otomatis kalau gambarnya tidak ada
│   ├── featured-projects.tsx    # Project showcase
│   ├── latest-blog.tsx          # Latest blog posts
│   ├── contact-form.tsx         # Contact form component
│   ├── search-bar.tsx           # Search component
│   ├── tag-filter.tsx           # Tag filtering
│   └── table-of-contents.tsx    # ToC for blog posts
├── lib/                          # Utility functions
│   ├── i18n.ts                   # Daftar bahasa, alamat per bahasa, format tanggal
│   ├── cms.ts                    # Semua pembacaan konten dari Payload (dengan cache)
│   ├── leads.ts                  # Simpan calon klien ke dashboard
│   ├── toc.ts                    # Table of contents generation
│   ├── html-text.ts              # HTML to text conversion
│   ├── types.ts                  # TypeScript type definitions
│   └── utils.ts                  # General utilities
├── content/
│   └── blog/                     # Arsip artikel lama. TIDAK dibaca situs lagi
├── public/                       # Static assets
├── .agents/
│   └── mcp.json                  # MCP server configuration
├── AGENTS.md                     # Agent-specific instructions
└── .env.local                    # Environment variables (not in git)
```

## Key Features

### 1. CMS (Payload)
- **Dashboard**: `/admin`. Mengelola artikel, project, gambar, layanan & harga, dan calon klien
- **Sumber data**: PostgreSQL di VPS Sumopod (`teguhcoding_cms`). Development memakai database lokal `teguhcoding_dev`
- **Membaca konten**: selalu lewat `lib/cms.ts`, jangan panggil Payload langsung dari halaman
- **Editor**: artikel ditulis di editor visual dan disimpan sebagai Markdown. Tombol "Mode Markdown" di toolbar membuka teks aslinya
- **Simpan otomatis**: perubahan tersimpan sebagai draft setelah 1,5 detik. Artikel yang tayang baru berubah setelah klik Publikasikan
- **Pratinjau**: tampil di samping editor dan ikut berubah setiap draft tersimpan (`/preview/<id>`, Inggris `/en/preview/<id>`)
- **Draft & jadwal**: draft hanya terlihat di pratinjau. Artikel berstatus terbit dengan tanggal tayang di masa depan muncul otomatis, paling lambat 10 menit setelah jadwal
- **Cache**: hook `cms/hooks/revalidate.ts` menghapus cache setiap ada perubahan di dashboard
- **Skema berubah**: edit file di `cms/`, lalu `pnpm cms:types`, `pnpm payload migrate:create <nama>`, dan `pnpm cms:migrate`. `push` sengaja dimatikan
- **Migrasi produksi**: buka tunnel `ssh -N -L 55432:127.0.0.1:5432 sumopod`, lalu jalankan `cms:migrate` dengan `CMS_DATABASE_URL` berisi nilai `CMS_PROD_TUNNEL_URL`
- **Koneksi produksi**: Vercel masuk lewat PgBouncer di VPS (port 6432, wajib TLS, mode transaksi, hanya database `teguhcoding_cms`). Sertifikatnya self-signed dan dipin lewat `CMS_DATABASE_CA_CERT`. Konfigurasi di `/etc/pgbouncer/`. Kalau password role `teguhcoding` diganti, perbarui juga `userlist.txt` di sana lalu restart PgBouncer. Migrasi tetap lewat tunnel
- **Upload gambar**: butuh `BLOB_READ_WRITE_TOKEN` di Vercel, karena disk Vercel tidak permanen

### Dua Bahasa
- **Alamat**: Indonesia di alamat biasa, Inggris di `/en/...` dengan slug yang sama
- **Di dashboard**: pilih bahasa lewat menu "Lokal" di kanan atas. Yang diterjemahkan hanya teks. Slug, tag, tanggal, dan gambar dipakai bersama
- **Menerbitkan**: "Publikasikan perubahan" menerbitkan draft semua bahasa. "Publikasikan di Inggris" (panah di sebelahnya) hanya menerbitkan bahasa yang sedang dibuka
- **Belum diterjemahkan**: artikel tidak muncul di versi Inggris. Project dan Layanan & Harga memakai teks Indonesia
- **Teks halaman**: ditulis di konstanta `TEXT` (`id` dan `en`) di file komponennya. Menambah teks berarti mengisi keduanya
- **Halaman baru**: buat isinya di `components/pages/`, lalu tambahkan file `page.tsx` di `app/(frontend)` dan `app/(frontend-en)/en`, dan daftarkan di `app/sitemap.ts`
- **Gambar berteks**: simpan versi Inggrisnya di `public/posts/en/` dengan nama file yang sama. Halaman Inggris otomatis memakainya untuk sampul dan gambar di isi artikel, tanpa mengubah alamat gambar di dashboard. Setelah menambah file, jalankan ulang `pnpm dev`
- **Isi awal Inggris**: `pnpm cms:import-english` mengisi project serta Layanan & Harga yang belum diterjemahkan

### 2. AI-Powered Content Generation
- **Auto Blog Generation**: AI generates blog posts dari URL atau manual text input
- **YouTube Content**: AI-powered YouTube content generation
- **Model Selection**: Support untuk multiple OpenAI models (gpt-5.4-mini, dll)
- **Smart Extraction**: Web scraping dengan Cheerio untuk extract content
- **Metadata Generation**: AI generates title, tags, dan excerpt dalam Bahasa Indonesia

### 3. Content Management
- **Publish**: lewat dashboard, atau `/api/publish-post` untuk otomasi
- **Delete**: API endpoint untuk delete posts
- **Authentication**: Bearer token authentication untuk protected endpoints

### 4. Contact System
- **Resend Integration**: Email handling via Resend API
- **Form Validation**: React Hook Form + Zod validation
- **Error Handling**: Comprehensive error handling dan user feedback

### 5. UI/UX Features
- **Tema**: satu tema terang
- **Responsive**: Mobile-first responsive design
- **Toast Notifications**: Sonner untuk user feedback
- **SEO**: Optimized meta tags, sitemap, robots.txt

## Environment Variables

File `.env.local` harus berisi:

```bash
# WordPress Integration (optional)
WORDPRESS_API_URL=https://wordpress.teguhcoding.com/wp-json/wp/v2
WORDPRESS_USERNAME=your_username
WORDPRESS_APP_PASSWORD="your_app_password"

# Email (Resend)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL="Teguh Coding <contact@teguhcoding.com>"
CONTACT_TO_EMAIL=teguhwin8@gmail.com

# OpenAI API
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxx

# Authentication
API_SECRET_TOKEN=your_secret_token_here

# CMS (Payload)
CMS_DATABASE_URL=postgres://user@localhost:5432/teguhcoding_dev
CMS_DATABASE_CA_CERT=            # sertifikat server database, hanya untuk koneksi TLS
PAYLOAD_SECRET=              # openssl rand -hex 32
BLOB_READ_WRITE_TOKEN=       # hanya di Vercel
```

**IMPORTANT**: Jangan commit `.env.local` ke git. Gunakan `.env.local.example` sebagai template.

## API Routes Documentation

### POST `/api/generate-post`
Generate blog post dari URL atau manual text menggunakan OpenAI.

**Authentication**: Bearer token required

**Request Body**:
```json
{
  "url": "https://example.com/article",
  "manualText": "Optional manual text content",
  "model": "gpt-5.4-mini"
}
```

**Response**:
```json
{
  "success": true,
  "markdownContent": "---\ntitle: \"...\"\n...",
  "slug": "article-slug"
}
```

**Flow**:
1. Fetch URL content atau gunakan manual text
2. Extract text dengan Cheerio (remove scripts, styles, nav, footer)
3. Extract cover image dari og:image meta tag
4. Send ke OpenAI dengan sistem prompt dalam Bahasa Indonesia
5. Generate title, tags (max 3), dan excerpt (comprehensive blog post)
6. Return markdown dengan frontmatter

### POST `/api/publish-post`
Buat atau perbarui artikel di CMS dari Markdown + frontmatter. `originalSlug` (opsional) dipakai saat mengganti slug. `locale: "en"` (opsional) mengisi versi Inggris dari artikel yang sudah ada; hanya judul dan isi yang dipakai.

**Authentication**: Bearer token required

**Request Body**:
```json
{
  "slug": "article-slug",
  "markdownContent": "---\ntitle: \"...\"\n..."
}
```

### DELETE `/api/delete-post`
Hapus artikel dari CMS.

**Authentication**: Bearer token required

**Request Body**:
```json
{
  "slug": "article-slug"
}
```

### POST `/api/contact`
Send contact form email via Resend.

**Public endpoint** (no auth required)

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Contact message"
}
```

### POST `/api/chat`
Chatbot "Asisten Teguh" (OpenAI Responses API, streaming teks biasa).

**Public endpoint** (no auth required). Rate limit per IP (in-memory), maks 20 pesan user per sesi, maks 500 karakter per pesan.

**Request Body**:
```json
{ "locale": "id", "messages": [{ "role": "user", "content": "Berapa biaya website sekolah?" }] }
```

**Catatan**:
- Pengetahuan bot (profil dan aturan) ada di `lib/chatbot/knowledge.ts`. Harga, ketentuan, dan project diambil dari dashboard ("Layanan & Harga" dan "Project").
- Fungsi `kirim_ke_teguh` menyimpan calon klien ke dashboard dan meneruskannya ke Telegram (`lib/telegram.ts`) setelah pengunjung setuju.
- UI: `components/chat-widget.tsx`, dipasang di `components/site-layout.tsx` (disembunyikan di `/contact`).
- Env: `OPENAI_CHAT_API_KEY` (key khusus chatbot dengan budget limit), `OPENAI_CHAT_MODEL` (default `gpt-6-luna`), `TELEGRAM_LEADS_BOT_TOKEN`, `TELEGRAM_LEADS_CHAT_ID`.

### POST `/api/generate-youtube`
Generate YouTube-related content menggunakan AI.

**Authentication**: Bearer token required

### GET/POST `/api/search`
Search blog posts by keyword.

## MCP Server Configuration

Project ini sudah dikonfigurasi dengan **Model Context Protocol (MCP)** servers untuk enhance AI capabilities.

### Active MCP Servers

File `.agents/mcp.json`:
```json
{
  "mcpServers": {
    "openaiDeveloperDocs": {
      "type": "sse",
      "url": "https://developers.openai.com/mcp"
    }
  }
}
```

### OpenAI Developer Docs MCP Server

**Purpose**: Akses real-time ke OpenAI developer documentation  
**Type**: Server-Sent Events (SSE)  
**Usage**: Otomatis digunakan ketika bekerja dengan OpenAI API, ChatGPT Apps SDK, Codex, dll.

**Kapan Digunakan**:
- Saat implement atau debug OpenAI API calls
- Saat perlu referensi tentang API parameters, model capabilities
- Saat troubleshoot authentication atau error handling
- Saat explore new OpenAI features atau models

**Cara Kerja**:
MCP server ini otomatis di-load oleh AI agents sesuai instruksi di `AGENTS.md`:
> "Always use the OpenAI developer documentation MCP server if you need to work with the OpenAI API, ChatGPT Apps SDK, Codex,… without me having to explicitly ask."

### Adding More MCP Servers

Untuk menambah MCP servers, edit `.agents/mcp.json`:

```json
{
  "mcpServers": {
    "openaiDeveloperDocs": {
      "type": "sse",
      "url": "https://developers.openai.com/mcp"
    },
    "yourNewServer": {
      "type": "sse",
      "url": "https://your-mcp-server.com/endpoint"
    }
  }
}
```

## Development Workflow

### Setup
```bash
# Install dependencies (pakai Node di .nvmrc)
pnpm install

# Setup environment variables
cp .env.local.example .env.local
# Edit .env.local dengan values yang sesuai

# Siapkan database lokal
createdb teguhcoding_dev
pnpm cms:migrate
pnpm cms:import
pnpm cms:import-english

# Run development server
pnpm dev
```

### Development
```bash
# Development dengan Turbopack (faster)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

### Working with Blog Posts

**Dari dashboard**: `/admin` > Artikel > Buat Baru. Tulis di editor visual, hasilnya terlihat di pratinjau sebelah kanan.

**Dari agent atau otomasi**: `POST /api/publish-post` dengan Bearer token. Frontmatter yang dibaca: `title`, `tags`, `date`, `cover_image`, `source_url`.

Menambah file di `content/blog/` tidak lagi menerbitkan artikel.

## Important Patterns & Conventions

### Next.js Specifics
**CRITICAL**: Always read Next.js docs from `node_modules/next/dist/docs/` before coding. Training data is outdated - docs are source of truth.

### Code Style
- **TypeScript**: Strict mode enabled
- **Components**: Functional components dengan TypeScript
- **Styling**: Tailwind utility classes
- **State Management**: React hooks (useState, useEffect, etc.)
- **Forms**: React Hook Form + Zod validation

### Component Patterns
- **UI Components**: Follow shadcn/ui patterns (Radix UI + Tailwind)
- **Client Components**: Use `"use client"` directive when needed
- **Server Components**: Default untuk data fetching
- **Layout**: Nested layouts via `layout.tsx`

### Content Processing
- **Markdown**: Gray-matter untuk parsing frontmatter
- **Slugs**: Lowercase, hyphens, no special chars
- **Dates**: ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)
- **Reading Time**: 200 words per minute calculation

### API Security
- **Authentication**: Bearer token
- **Protected Routes**: `/api/generate-*`, `/api/publish-*`, `/api/delete-*`
- **Public Routes**: `/api/contact`, `/api/search`
- **Token Check**: `process.env.API_SECRET_TOKEN`
- **Cookie auth**: sudah dihapus karena nilainya tetap dan bisa dipalsukan. Jangan dipakai lagi

### Error Handling
- API routes return JSON dengan `{ error: string }` untuk errors
- Status codes: 200 (success), 400 (bad request), 401 (unauthorized), 500 (server error)
- User-facing errors via Sonner toast notifications

## Testing & Verification

### Manual Testing Checklist
- [ ] Homepage loads dengan hero, featured projects, latest blog
- [ ] Blog page displays all posts dengan proper pagination
- [ ] Individual blog post renders markdown correctly
- [ ] Search functionality works
- [ ] Tag filtering works
- [ ] Contact form submits successfully
- [ ] Responsive design works on mobile
- [ ] Navigation works across all pages

### AI Content Generation Testing
- [ ] Generate post dari URL works
- [ ] Generate post dengan manual text works
- [ ] Model selection works (different OpenAI models)
- [ ] Publish post creates file correctly
- [ ] Delete post removes file
- [ ] Authentication blocks unauthorized access

## Deployment

### Vercel Deployment
Project ini di-deploy ke Vercel. `.vercelignore` file sudah configured.

**Environment Variables di Vercel**:
Pastikan semua env vars dari `.env.local` sudah di-set di Vercel dashboard:
- OPENAI_API_KEY
- RESEND_API_KEY
- CONTACT_FROM_EMAIL
- CONTACT_TO_EMAIL
- API_SECRET_TOKEN
- CMS_DATABASE_URL, CMS_DATABASE_CA_CERT, PAYLOAD_SECRET, BLOB_READ_WRITE_TOKEN
- (Optional) WORDPRESS_* variables

### Build Process
```bash
npm run build
```

Build command akan:
1. Compile TypeScript
2. Generate Next.js production build
3. Optimize images dan assets
4. Generate static pages where possible

## Troubleshooting

### Common Issues

**"OpenAI API Error"**:
- Check OPENAI_API_KEY is set
- Verify API key is valid dan has credits
- Check model name is correct (e.g., "gpt-5.4-mini")

**"Unauthorized" pada API calls**:
- Verify API_SECRET_TOKEN is set
- Include Bearer token in Authorization header

**"Failed to fetch content" pada generate-post**:
- Website might be blocking scraper
- Try using manual text input instead
- Check User-Agent headers

**Build errors**:
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run lint`

## AI Agent Instructions

### When Working with This Project

1. **Always check Next.js docs** di `node_modules/next/dist/docs/` sebelum coding
2. **Use OpenAI MCP server** automatically untuk OpenAI API reference
3. **Follow existing patterns** di codebase untuk consistency
4. **Test changes locally** dengan `npm run dev`
5. **Verify TypeScript** dengan `npm run lint`
6. **Check responsive design** untuk mobile compatibility

### Content Generation
- Content harus dalam **Bahasa Indonesia** (natural, professional, conversational)
- Avoid AI-like rigid language atau cliches
- Use paragraphs, lists, headers naturally
- Max 3 tags per post
- Generate comprehensive excerpt (not just summary)

### Code Changes
- Follow TypeScript strict mode
- Use existing UI components dari `components/ui/`
- Follow Tailwind utility-first approach
- Test API endpoints dengan proper authentication
- Verify changes don't break existing functionality

---

**Last Updated**: 2026-12-26  
**Maintained By**: Teguh Widodo  
**Questions**: Refer ke code comments atau contact via website
