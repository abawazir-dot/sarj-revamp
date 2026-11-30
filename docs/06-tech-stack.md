# 06 — Current tech stack (observed)

Inferred from markup, headers and asset paths. Nothing here comes from internal sources.

| Property | Framework | Hosting / edge | Notes |
|---|---|---|---|
| `sarj.ai` (marketing) | **Next.js App Router** (`/_next/static/chunks/app/(en)/…`), React, **Tailwind CSS v4** (`@theme` tokens, oklch neutrals), `next/font` (Geist, Noto Sans Arabic, custom display serif) | **Cloudflare** (`server: cloudflare`, `cf-cache-status: HIT`) | Strict CSP; `form-action 'self'` (forms post to own API); only Cal.com is allowed for frames |
| `sarj.ai/journal` | Next.js (same app, separate layout) | Cloudflare | Client-side article search (`q`) |
| `sarj.ai/information-desk/` | **Astro** | Cloudflare | Own sitemap index; "Editor sign-in" |
| `sarj.ai/blog/` | **Astro** (`/blog/_astro/*.css`) | Cloudflare, with Cloudflare Web Analytics beacon | `/blog/admin/` (302 → editor login), RSS at `/blog/rss.xml`; `blog.sarj.ai` redirects here |
| `platform-docs.sarj.ai` | **Mintlify** | Mintlify | `llms.txt`, OpenAPI 3 spec, Docs MCP |
| Booking | **Cal.com** embed | n/a | `cal.com/team/sarj/demo` |
| Careers | **Ashby** | n/a | `jobs.ashbyhq.com/sarjai` |

## Other observations

- **Analytics**: only Cloudflare Web Analytics is allowed by the CSP (`static.cloudflareinsights.com`). There is no GA, GTM, PostHog, HubSpot, Segment or similar on the marketing site. Conversion tracking for "Talk to a Human" and the forms is therefore minimal or server-side only.
- **Agent/AI discoverability**: the homepage advertises a Cloudflare AI Search endpoint (`/.well-known/search?q=`) through `agent:*` meta tags. The docs ship `llms.txt` and a Docs MCP.
- **i18n**: route-based (`/` EN, `/ar` AR) with `hreflang` alternates and `x-default` → EN. `dir="rtl"` on Arabic pages. The Astro sub-sites declare `lang="en"` without `dir`.
- **SEO**: canonical tags, `robots: index, follow`, `max-image-preview:large`, a sitemap per property.
- **Fonts and assets**: all self-hosted under `/_next/static/media/`, hashed and immutable (`max-age=31536000`).
- The marketing site's English route group `(en)` has parentheses in its chunk URLs. See `docs/08`, finding 1.
