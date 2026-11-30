# 03 — Products and capabilities

This is what Sarj sells (marketing site) next to what is publicly built and documented
(API, docs, blog). The gaps are input for the revamp's messaging and information architecture.

## Positioning

- Category: **"Enterprise AI Automation Platform"**. Footer: "The next-gen agent engine for sovereign enterprise AI."
- Privacy policy: "an Arabic-first enterprise AI platform for voice and chat agents"
- Docs: "Voice AI platform — build production AI-powered phone calls"
- Book-a-demo H1: "Voice, document, and chat AI - deployed in days. Zero legacy friction."
- Core promise: handle conversations, documents and back-office operations "without adding more people to the process"
- Differentiators: native Arabic dialects, in-Kingdom/GCC hosting (sovereignty), action-taking rather than chat-only, fast deployment ("go live within days"), regulatory readiness (SAMA, NCA, SDAIA)

## Solution pillars (homepage "What Sarj Does")

| Pillar | Outcome claim | Proof points |
|---|---|---|
| Cut Support Costs | "Cut Contact Center Costs By Up To 80%" | 24/7, dialects, warm transfer with context, flat cost on peak days |
| Increase Revenue | Close leads, recover overdue payments | Lead callback "usually within minutes", respectful collections, CRM auto-logging, SAMA guidelines |
| Structure Unstructured Data | Turn intake into structured fields | Arabic handwriting, stamps, mixed AR/EN forms, calls, chats, emails, rule validation |
| Custom End-to-End Automation | Agents built around your process | Conversation → Data → Decision → System update; Salesforce, SAP, Oracle, core banking; in-Kingdom hosting, audit log |

## Channels ("Where It's Deployed")

Call Centre (inbound phone) · Mobile App (in-app voice agents, iOS/Android SDK per the blog) · Web (on-site copilot) · Chat (WhatsApp, web chat)

## Industries (8)

| Industry | Card copy |
|---|---|
| Banking & Financial Services | SAMA-compliant voice agents for collections and inquiries. |
| Insurance | Automate claims and policies without data entry. |
| Healthcare | 24/7 patient support for scheduling and inquiries. |
| Government | NCA-compliant automation for high-volume citizen services. |
| Retail & E-Commerce | Automate order tracking and recover abandoned carts. |
| Logistics | Streamline delivery scheduling and resolve routing issues. |
| Real Estate | Qualify high-intent buyers and schedule viewings instantly. |
| Hospitality | Automate guest bookings with instant dialect support. |

## Enterprise and trust

- Forward-deployed team · On-prem deployment · Enterprise support and SLAs · SAMA-ready (NCA and SDAIA frameworks, ECC and CCC audits available)
- FAQ claims: data stays in-region on sovereign GCC cloud; tenant isolation, no training of shared models on customer data; private fine-tuning; human handoff with transcript, extracted entities and confidence score; sub-second latency on a single in-region streaming pipeline; barge-in (interruptions) supported
- Customers shown: Abyan Capital, SiFi, Mrsool, Vision Bank, Manafa, Jadwa Investment

## Languages and dialects

| Source | Claim |
|---|---|
| Homepage FAQ | Najdi, Hijazi, Gulf, Egyptian, Levantine + MSA |
| Homepage panel | Najdi, Hijazi, Gulf |
| API `Language` enum | `en`, `ar`, `ur` |
| Blog (Speech models) | STT: Arabic, English, Urdu and code-switched speech. Arabic ASR leaderboard avg **22.00% WER**, English **4.77%**. Streaming final transcript ≈**110 ms** median after end of turn |
| TTS docs | Saudi Najdi and English voices, voice cloning, streaming, dialogue generation |

Urdu is a real capability (API, blog) but is not mentioned on the marketing site.

## Integrations

| Source | Systems |
|---|---|
| Marketing site | Salesforce, SAP, Oracle, core banking systems, CRM (generic), Google Calendar (visual), WhatsApp |
| API `IntegrationProvider` | `zoho`, `salla`, `salesforce` |
| API scenario tools (`ToolTypeSlug`) | `code-switching`, `collect-digits`, `transfer-to-human`, `end-call`, `zoho-desk-create-ticket`, `custom-api`, `salla-tools`, `ivr-navigation`, `voicemail-detection`, `schedule-callback`, `connector-action` |
| Docs | MCP (Claude Code, Cursor, any MCP client), Vercel AI SDK, Python SDK (`sarj-platform-sdk`), webhooks |

## Platform building blocks (from the API; see `docs/04`)

Scenarios (agents) · Prompts per language with drafts and publishing · Personas and voices · Pronunciation lists (words, Arabic verb families) · Knowledge bases (versioned files, search that ignores Arabic diacritics) · Tools and connector actions · Integrations (Zoho, Salla, Salesforce) · Calls (outbound, scheduled, retries, cancel, reschedule) · Transcripts · Post-call analysis (outcome, success criteria, extracted data, caller sentiment, quality flags) · Recordings · Automated scenario chat tests with assertions and tool mocks · Webhooks · API keys with scopes · Feedback channel

## Not represented anywhere public

- **Document AI / unstructured-data product**: marketed heavily, but no docs or API.
- **Inbound call and chat APIs**: the public API is outbound-calls-first.
- **Pricing**: none published (the Terms mention fees).
- **Case studies and metrics per customer**: logos only.
