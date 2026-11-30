# Sarj AI — Platform Revamp

This repository is the working home for the **Sarj AI platform revamp**. It starts with a full
reference capture of the current public platform (as of **2026-11-30**), so the redesign and
rebuild can be planned against what exists today.

## What's in here

| Path | What it is |
|---|---|
| [`legacy-site/`](legacy-site) | **Runnable static mirror of the current sarj.ai** (HTML, JS, CSS, fonts, images): `node legacy-site/serve.mjs` |
| [`docs/01-platform-map.md`](docs/01-platform-map.md) | Every public property, URL, nav structure and external service |
| [`docs/02-marketing-site.md`](docs/02-marketing-site.md) | sarj.ai page by page: sections, copy, CTAs, forms (EN + AR) |
| [`docs/03-products-and-capabilities.md`](docs/03-products-and-capabilities.md) | Product catalog: what Sarj claims and what the API actually exposes |
| [`docs/04-developer-platform.md`](docs/04-developer-platform.md) | Platform API, MCP server, SDKs, webhooks, STT/TTS, and the dashboard's information architecture inferred from them |
| [`docs/05-design-system.md`](docs/05-design-system.md) | Current design tokens: colors, type, spacing, motion, imagery |
| [`docs/06-tech-stack.md`](docs/06-tech-stack.md) | How each property is built and hosted |
| [`docs/07-content.md`](docs/07-content.md) | Inventory of Journal, Information Desk and Blog content |
| [`docs/08-audit-findings.md`](docs/08-audit-findings.md) | Bugs, inconsistencies and gaps found during the crawl |
| [`docs/09-revamp-starting-points.md`](docs/09-revamp-starting-points.md) | Suggested scope, IA and next steps for the revamp |
| [`snapshot/pages/`](snapshot/pages) | Per-page content capture (Markdown), 47 pages |
| [`snapshot/screenshots/`](snapshot/screenshots) | Full-page screenshots, desktop (1440px) and mobile (390px) |
| [`snapshot/platform-docs/`](snapshot/platform-docs) | Developer docs as Markdown + `openapi.json` (v1.1.0) |
| [`snapshot/assets/site.css`](snapshot/assets/site.css) | Production stylesheet of sarj.ai (source of the tokens) |
| [`snapshot/data/`](snapshot/data) | URL lists, FAQ (EN/AR), page index |

## Scope of the capture

Covered (all public, no login):

- **sarj.ai** marketing site, English and Arabic (`/ar`), including legal pages and forms
- **sarj.ai/journal** (Content hub), **sarj.ai/information-desk/**, **sarj.ai/blog/** (`blog.sarj.ai` redirects here)
- **platform-docs.sarj.ai** developer documentation and OpenAPI spec

Not covered:

- The logged-in dashboard at `platform.sarj.ai` (needs an account). Its structure is
  inferred from the public API and MCP docs in `docs/04`.
- `/legal/`, which `robots.txt` disallows.
- Third-party pages: Cal.com booking, Ashby careers, LinkedIn, X.

## How the capture was made

Pages came from the site's sitemaps (`/sitemap.xml`, `/journal/sitemap.xml`,
`/information-desk/sitemap-index.xml`, the blog index, and the docs `sitemap.xml` / `llms.txt`).
Each page was rendered in headless Chromium, scrolled to trigger lazy content, screenshotted,
and its DOM text extracted. FAQ accordions were expanded one by one to capture the answers.
Design tokens were read from the production CSS.
