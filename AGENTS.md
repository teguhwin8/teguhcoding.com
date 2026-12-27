<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Documentation

**IMPORTANT**: Read `CLAUDE.md` at the start of any work session for complete project context, architecture, API documentation, and development guidelines.

# MCP Servers

Always use the OpenAI developer documentation MCP server if you need to work with the OpenAI API, ChatGPT Apps SDK, Codex,… without me having to explicitly ask.

MCP server configuration is in `.agents/mcp.json`. Current servers:
- **openaiDeveloperDocs**: Real-time access to OpenAI API documentation (SSE server)

# Content Generation Guidelines

When generating blog content via AI:
- Content MUST be in Bahasa Indonesia
- Use natural, conversational yet professional tone
- Avoid rigid AI-like language or cliches
- Max 3 tags per post
- Generate comprehensive excerpts, not just summaries
- Follow the patterns in `app/api/generate-post/route.ts`
- Follow the SEO/GEO structure in `lib/content-guidelines.ts`: answer-first opening paragraph, question-style `##` headings where natural, a `## Catatan Teguh` analysis section, and a closing `## FAQ` with `###` questions (rendered as FAQPage JSON-LD)
- Never invent facts, numbers, quotes, or hands-on test results not present in the source
- The update date of an existing post is recorded automatically by the CMS
- Every post MUST have a `cover_image` and at least one image inside the article body
- Before publishing, verify every referenced image file exists in `public/` with the exact same extension (image generators may save a different format than requested, e.g. `.png` instead of `.webp`)
- AI-generated or decorative images must not pretend to be real data, screenshots, or official diagrams: use honest alt text and add an italic caption below, e.g. `*Ilustrasi konseptual buatan Teguhcoding; bukan ...*`
- Verify claims against primary sources (official announcements, filings, original reporting) before publishing, and set `source_url` to the specific article, not a homepage
- Posts live in the CMS (Payload), not in `content/blog/`. Publish with `POST /api/publish-post`, which goes live immediately. Drafts can only be saved from `/admin`
- Stage only the specific files you changed (`git add <file>`), never whole folders like `public/posts/`, so unrelated user files are not committed

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
