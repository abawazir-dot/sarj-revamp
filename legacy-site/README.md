# legacy-site: static mirror of sarj.ai (2026-11-30)

A complete, runnable copy of the **deployed** sarj.ai website as it was served on 2026-11-30:
the HTML, JavaScript bundles, CSS, fonts, images and Next.js navigation payloads. It is a
reference for the revamp. It is **not** the original source code.

## Run it

```bash
node legacy-site/serve.mjs        # http://localhost:4173
```

The server is dependency-free (Node 18+). It maps `/path` to `path/index.html` and serves the files as they are.

## What's included

| Path | Property | Built with |
|---|---|---|
| `index.html`, `ar/`, `book-a-demo/`, `contact/`, `privacy/`, `privacy-request/`, `terms/` (+ `ar/…`) | Marketing site, EN + AR | Next.js App Router + Tailwind v4 |
| `journal/` | Content hub (3 comparison articles) | Next.js |
| `information-desk/` | 4 industry articles + images | Astro |
| `blog/` | 8 blog posts + RSS | Astro |
| `_next/static/` | JS chunks, CSS, fonts (Geist, Noto Sans Arabic, display serif), media | Next.js build output |
| `**/__next.*.txt`, `index.txt` | React Server Component payloads used for client-side navigation | Next.js |
| `robots.txt`, sitemaps, favicons, `site.webmanifest`, RSS | Static files | n/a |
| `.mirror-manifest.json` | Local file → original URL map for the browser-captured files | n/a |

Build ID of the captured Next.js deployment: see `"buildId"` in `index.html`.

## Verified offline

All 30 pages were loaded from this mirror in Chromium with every external request blocked. Every
page renders and hydrates with no JavaScript errors or missing files. Clicking internal links does
client-side navigation without 404s. The FAQ accordions, header anchor navigation and the EN ⇄ AR
language switch work.

## What does not work offline (by design)

- **Forms**: Contact, Privacy Request and the newsletter post to the live site's API
  (`/api/contact/requests`, `/api/privacy/requests`, `/api/newsletter/subscriptions`), which is server code and not in the mirror.
- **Demo booking**: `/book-a-demo` embeds Cal.com (`cal.com/team/sarj/demo`), which needs internet access.
- **Site search** on the Journal, and the agent search endpoint `/.well-known/search`.
- **Analytics**: the Cloudflare Web Analytics beacon on the blog.
- **Not captured**: `/legal/` (disallowed by robots.txt), `/blog/admin/` and the Information Desk editor (login-only), and `platform-docs.sarj.ai` (its Markdown and OpenAPI spec are in `snapshot/platform-docs/`).

## Notes

- The JavaScript is minified production output. The site publishes no source maps, so the original
  React/Astro components cannot be recovered from it. Use it to see exact markup, classes, tokens,
  copy and assets, not as a codebase to edit.
- The English route group's chunks live under `_next/static/chunks/app/(en)/` (literal parentheses),
  exactly as deployed. See `docs/08-audit-findings.md`, finding 1.
- Asset files keep their original hashed names so references in HTML and JS resolve unchanged.
