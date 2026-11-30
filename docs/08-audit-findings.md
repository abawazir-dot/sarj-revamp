# 08 — Audit findings

Found during the 2026-11-30 crawl. Severity reflects impact on the revamp, not on production
operations. Items marked *verify* were observed in a headless browser and should be confirmed in a
real browser before acting.

## Bugs and defects

1. **English pages can fail to hydrate because of a redirect loop on `(en)` chunks** (*verify*, high).
   The English route group emits script URLs such as `/_next/static/chunks/app/(en)/layout-….js`.
   A request for the percent-encoded form `%28en%29` returns `307 → (en)`. Any client or proxy that
   encodes the parentheses therefore loops (`ERR_TOO_MANY_REDIRECTS`), and the page shows
   "This page couldn't load · Reload / Back". Headless Chromium hit this on every English page;
   Arabic pages (no parenthesised group in the URL) rendered fine. The server-rendered HTML is still
   delivered, so crawlers see the content, but interactivity (tabs, FAQ, forms) is lost.
   Fix: avoid parentheses in emitted asset paths, or serve both encodings with `200` instead of redirecting.
2. **Duplicate FAQ item** (low). "Can Sarj handle natural interruptions during voice calls?" appears as
   item 2 and again as item 7, in both EN and AR. The Arabic duplicate even has a slightly different answer.
3. **Typo in a product visual** (low). "Dialiect" in the Increase Revenue card (`increase-revenue` art).
4. **Mobile shows 4 of 10 pain-point tiles** (low). The problem grid is truncated on 390px. This may be
   intentional, but it drops most of the argument.
5. **Headline line breaks on mobile** (cosmetic). Forced breaks in display headings create orphans
   ("New customers cost / you / calls, paperwork…").
6. **Sub-sites miss `dir`** (low). Information Desk and Blog declare `lang="en"` with no `dir`. That is
   harmless today, but they have no Arabic versions.

## Information architecture and consistency

7. **Three editorial properties, three templates**: Journal (Next.js, plain), Information Desk (Astro),
   Blog (Astro, plus `blog.sarj.ai` redirect). Each has its own header and footer, logo treatment and
   navigation. Users leave the brand experience when they click "Information Desk" or "Blog".
8. **Journal is orphaned**. It is in the sitemap but not linked from nav or footer, and its "S Sarj"
   header doesn't match the brand.
9. **Nav labels don't match their targets**. "Use-Cases" jumps to "Where It's Deployed" (channels),
   and "Features" jumps to "What Sarj Does".
10. **Single-page marketing site**. There are no dedicated pages for products, industries, security and
    compliance, integrations, customers, pricing or company. That limits SEO depth and makes the site
    hard to share by topic (e.g. "send me your SAMA compliance page").
11. **CTA language**. Every CTA says "Talk to a Human" (`/book-a-demo`). There is no self-serve path:
    no sign-in link to `platform.sarj.ai`, no "Get API key" and no "Try a voice demo", even though
    the developer platform, MCP and SDK exist.
12. **Contact form topics** cover support, privacy and security only. There is no "Sales / Partnership"
    option; sales is funneled to Cal.com.

## Messaging gaps between the site and the product

13. **Integrations**: the site promises Salesforce, SAP, Oracle and core banking. The API's native
    providers are Zoho, Salla and Salesforce. Zoho and Salla (the latter important for Saudi e-commerce)
    never appear on the site.
14. **Languages**: the site lists Arabic dialects + MSA; the API also supports **Urdu**, and the blog
    reports strong Urdu results. Neither Urdu nor English is marketed explicitly.
15. **Document AI**: "Structure Unstructured Data" is a headline pillar but has no docs, API or demo.
16. **Developer platform**: a substantial API (44 endpoints), an MCP server, a Python SDK, STT/TTS
    APIs and automated scenario testing exist. The site exposes them only as a footer link,
    "Platform Docs".
17. **Proof**: six customer logos and no case studies, metrics per customer, testimonials or
    certifications pages. The "up to 80%" claim has no supporting story.
18. **Speech research** (benchmarks, latency) lives only in a blog post. It is strong evidence for the
    homepage "dialects" and "latency" FAQ claims.

## Measurement

19. Only Cloudflare Web Analytics is present (CSP-restricted). There is no product analytics or
    conversion tracking on the CTA, Cal.com bookings or forms. Define tracking before the relaunch so
    the old and new sites can be compared.

## Developer docs

20. Only 9 of 44 API endpoints have narrative reference pages. Scenarios, knowledge bases, personas,
    pronunciation lists and tests are documented only via the OpenAPI spec and the MCP guide.
21. Webhooks have **no HMAC signatures yet** (documented). This is worth prioritizing for enterprise
    and banking buyers.
22. The docs headline is "REST API and MCP server for **outbound** voice calls". This is narrower than
    the marketed inbound + chat + document platform.
