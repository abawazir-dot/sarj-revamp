# 09 — Revamp starting points

These are proposals to discuss, based on docs 01–08. Nothing here is decided.

## 1. Decide the scope first

| Option | What's included | Notes |
|---|---|---|
| A. Marketing site only | `sarj.ai` EN/AR + unify Journal, Information Desk and Blog | Fastest, biggest brand win |
| B. A + docs | Re-theme or rebuild `platform-docs.sarj.ai` in the new brand, narrative pages for all endpoints | Developer funnel |
| C. A + B + dashboard | Redesign `platform.sarj.ai` (scenarios, calls, personas, KB, tests, integrations) | Needs dashboard access and product input |

## 2. Proposed sitemap (marketing)

```
/                         Home (keep the strong narrative: problem → what Sarj does → channels → trust → industries)
/platform                 Platform overview (agent engine, Sara)
  /platform/voice-agents      Inbound + outbound calls, dialects, barge-in, latency
  /platform/chat-agents       WhatsApp, web chat, in-app (mobile SDK)
  /platform/document-ai       Structure unstructured data
  /platform/automation        Conversation → data → decision → system update
  /platform/speech            STT/TTS models + benchmarks (from blog research)
/solutions
  /solutions/<industry>       8 industry pages (banking, insurance, healthcare, government, retail, logistics, real estate, hospitality)
  /solutions/<use-case>       Support deflection, collections, lead follow-up, claims intake, appointment booking
/integrations             Salesforce, SAP, Oracle, Zoho, Salla, core banking, WhatsApp, custom API, MCP
/security                 Sovereignty, hosting, SAMA/NCA/SDAIA, ECC/CCC, on-prem, data isolation
/customers                Logos + case studies with metrics
/developers               API, MCP, SDKs, webhooks → links into docs; "Get API key" → platform.sarj.ai
/resources                One hub: blog (engineering), insights (Information Desk), comparisons (Journal)
/company                  About, careers (Ashby), contact
/book-a-demo  /contact  /privacy  /privacy-request  /terms
All of the above mirrored under /ar with RTL layouts.
```

## 3. Keep, fix, add

**Keep**: the editorial serif + Geist pairing, the dithered Saudi-landscape art direction, bilingual
wordmark, glass product cards, hairline grid, the strong problem-led copy, the FAQ content and
the Arabic letter-spacing handling.

**Fix**: everything in `docs/08` (redirect loop, duplicate FAQ, typo, mobile truncation, orphaned Journal,
nav labels, three different editorial templates).

**Add**: a header CTA plus "Sign in"; a live or recorded voice demo per dialect; case studies;
integration and security pages; Urdu/English in the language story; analytics and conversion events;
an Arabic version of the resources hub (at least the industry articles).

## 4. Suggested build approach

- One Next.js (App Router) codebase for marketing + resources, with locale routing (`/` and `/ar`)
  that **avoids parenthesised route groups leaking into public asset paths** (or fix the redirect).
- Design tokens carried over from `docs/05` into a shared theme (light/dark, LTR/RTL).
- Content in MDX or a headless CMS so the editors behind "Editor sign-in" can keep publishing.
- Keep `llms.txt`, the agent search endpoint and sitemaps. Add structured data (Organization,
  Product, FAQPage, Article).

## 5. Next steps

1. Confirm scope (A/B/C) and owners.
2. Get dashboard access or screenshots if C is in scope, to validate the inferred IA in `docs/04`.
3. Gather brand assets in source form (logo SVGs, the display font license, photography originals).
4. Produce the sitemap and wireframes, then the visual design in Figma.
5. Scaffold the new app in this repo (`apps/web`) and set up CI and preview deploys.
