# 01 — Platform map

Captured 2026-11-30.

## Properties

| Host / path | What | Stack | Notes |
|---|---|---|---|
| `sarj.ai` (`www.sarj.ai` → `sarj.ai`) | Marketing site, EN + AR | Next.js (App Router), Tailwind v4, Cloudflare | Route groups `(en)` and Arabic under `/ar` |
| `sarj.ai/journal` | "Content hub": SEO comparison articles | Separate light template | In sitemap, **not linked** from nav or footer |
| `sarj.ai/information-desk/` | Industry articles | Separate template, has "Editor sign-in" | Linked from footer → Resources |
| `sarj.ai/blog/` (`blog.sarj.ai` → 301/308 here) | Engineering and culture blog | Astro (`/blog/_astro/*`), has `/blog/admin/` and RSS | Linked from footer → Company |
| `platform-docs.sarj.ai` | Developer docs | Mintlify | `llms.txt`, OpenAPI, Docs MCP |
| `platform.sarj.ai` | Customer dashboard (login) | n/a (not captured) | API keys at `/api-keys`, scenarios at `/scenarios` |
| `platform-api.sarj.ai/api/v1` | Public REST API + MCP endpoint (`/mcp`) | n/a | OpenAPI 1.1.0 |
| `sarj-stt-v2.sarj.ai` | Speech-to-text (WebSocket `wss://…/stream`) | n/a | From the STT docs |
| `sarj-omni-tts.sarj.ai` | Text-to-speech API (`/docs`, `/openapi.json`) | n/a | From the TTS docs |
| `cal.com/team/sarj/demo` | Demo booking, embedded in `/book-a-demo` | Cal.com | Month view, light theme |
| `jobs.ashbyhq.com/sarjai` | Careers | Ashby | Footer "Careers [Hiring]" |
| `linkedin.com/company/sarj_ai`, `x.com/sarj_ai` | Social | n/a | Footer icons |

## sarj.ai sitemap

| EN | AR | Title |
|---|---|---|
| `/` | `/ar` | Sarj AI — Enterprise AI Automation Platform / منصة أتمتة الذكاء الاصطناعي للمؤسسات |
| `/book-a-demo` | `/ar/book-a-demo` | Talk to a Human / تحدث مع فريقنا |
| `/contact` | `/ar/contact` | Contact Sarj AI / تواصل مع Sarj AI |
| `/privacy-request` | `/ar/privacy-request` | Privacy Request / طلب متعلق بالخصوصية |
| `/privacy` | `/ar/privacy` | Privacy Policy |
| `/terms` | `/ar/terms` | Terms of Service |

`robots.txt`: `Allow: /`, `Disallow: /legal/`. Sitemaps: `/sitemap.xml`, `/information-desk/sitemap-index.xml`, `/journal/sitemap.xml`.

### Journal (`/journal`)
- `/journal/best-voice-ai-agents-saudi-dialect`: Best Voice AI Agents for Saudi Dialects (2026): 6 Compared (Nov 24, 2026)
- `/journal/arabic-conversational-ai-handle-inbound-outbound-calls`: Best Arabic Conversational AI for Inbound & Outbound Calls: Top 6 Compared (Nov 17, 2026)
- `/journal/best-enterprise-ai-saudi-financial-institutions`: Best Enterprise AI Platforms for Financial Institutions in Saudi Arabia (2026): 8 Compared (Nov 16, 2026)

### Information Desk (`/information-desk/`)
- From Conversation to Action: How AI Agents Automate Business Workflows (Sep 18, 2026)
- How Saudi Insurance Companies Can Use Voice AI to Improve Customer Service (Sep 18, 2026)
- How Voice AI Is Helping Saudi Banks Transform Customer Experience (Sep 18, 2026)
- How Voice AI Is Improving Patient Communication in Saudi Healthcare (Sep 18, 2026)

### Blog (`/blog/`)
- The Art of Inferencing (Nov 28, 2026, Asad Soomro)
- SARJ Speech Models: Built for Voice Agents (Nov 27, 2026, Ibrahim Salah)
- How we build the Sarj mobile SDK (Nov 13, 2026, Shahbaz Sajjad)
- A Day in the Life of an Engineer at Sarj (Nov 12, 2026, Shahbaz Sajjad)
- How Do You Test a Phone Call? (interactive, Sep 13, 2026, Mohammed Alshamrani)
- Kudos to Kidus: How My Mornings Plan Themselves (Aug 16, 2026, Fatma Moanes)
- The Blessings of working at Sarj (Aug 16, 2026, Fatma Moanes)
- Vim-Fu (Aug 10, 2026, Nasr Maswood)

### Platform docs (`platform-docs.sarj.ai`)
Overview · Getting Started · Python SDK · MCP Server · AI SDK integration · Webhooks · Speech-to-Text · Text-to-Speech ·
API reference: overview, health, create / get / cancel / reschedule call, get recording, create retry policy, receive call outcome (webhook).

## Navigation

**Header (marketing site).** Logo · Features (`#time-to-value`) · Use-Cases (`#deployed`) · Security (`#security`) · Industries (`#industries`) · language switcher (EN / عربي).
AR labels: المزايا · حالات الاستخدام · الأمان · القطاعات.
There is no header CTA on desktop. The primary CTA everywhere is **"Talk to a Human"** → `/book-a-demo`.

**Footer.**
- Tagline: "The next-gen agent engine for sovereign enterprise AI." · LinkedIn · X
- **Resources**: Platform Docs (`platform-docs.sarj.ai`), Information Desk
- **Company**: Blog, Careers [Hiring] (Ashby), Contact
- **Legal & Sovereignty**: Privacy Policy, Privacy Request, Terms of Service
- Oversized dithered "سرج sarj.ai" wordmark

**Sub-sites.** Journal, Information Desk and Blog each have their own header and footer (see `docs/08`).
