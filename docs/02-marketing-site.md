# 02 — Marketing site (sarj.ai)

Full page text is in `snapshot/pages/*.md`. Screenshots are in `snapshot/screenshots/{desktop,mobile}/*.webp`.
Copy is quoted verbatim.

## Homepage `/` (≈8,500px tall at 1440px)

Title: **Sarj AI — Enterprise AI Automation Platform**
Meta description: "Sarj AI automates complex customer interactions, extracts critical document intelligence, and executes backend operations end-to-end."
`theme-color` `#6352A2`.

| # | Section (`id`) | Content |
|---|---|---|
| 1 | Hero (`hero`) | Eyebrow "Enterprise AI Automation Platform". H1 **"Your customers talk. Sarj gets the work done."** Sub: "Sarj helps businesses handle customer conversations, documents, and everyday operations without adding more people to the process." CTA **Talk to a Human**. Background: dithered desert photo (`hero-desert`) with a hidden easter egg ("Dither · drift — press D"). |
| 2 | Trust bar (`trust`) | "Used by some of the fastest growing enterprise companies in Saudi Arabia." Logos: **Abyan Capital, SiFi, Mrsool, Vision Bank, Manafa, Jadwa Investment** |
| 3 | The Problem (`problem`) | H2 "New customers cost you calls, paperwork, and headcount." Body: "More customers mean more calls, paperwork, and hiring. Most "AI" tools don't fix this, they were built in English and it shows." A 10-tile pain grid: Callers stuck on hold · Hated IVR phone menus · Bots failing local dialects · Customer data stored abroad · Chatbots taking zero action · Ignored overdue payments · Voice response delays · Failing bilingual Arabic calls · Repeating details on transfer · High agent turnover costs |
| 4 | What Sarj Does (`time-to-value`) | H2 "Cut costs and scale collections, and go live within days." Sub "Deploy specialized AI agents designed to handle your highest-volume operational bottlenecks." Tab strip with 4 anchors, each a text + visual panel (see below). |
| 5 | Where It's Deployed (`deployed`) | H2 "Only one platform, deployed where your customers are." Cards: **Call Centre** ("Sarj answers your phone lines directly. Callers just talk, in their own dialect."), **Mobile App** ("In-app voice agents that complete tasks directly from simple commands."), **Web** ("An on-site copilot that guides visitors and executes requests directly."), **Chat** ("Embedded in WhatsApp or web chat to resolve requests instantly in-thread.") |
| 6 | Security (`security`) | H2 "Enterprise ready". **Forward-Deployed Team** ("Localized support teams serving you across every step."), **On-Prem Deployment** ("On-premise installation for secure infrastructure control."), **Enterprise Support & SLAs** ("Uninterrupted performance backed by guaranteed uptime."), **SAMA-Ready** ("NCA & SDAIA frameworks, with ECC & CCC audits available.") |
| 7 | Industries (`industries`) | H2 "Built for regulated, high-volume industries." Sub "Sarj runs in banking, insurance, healthcare, and government, where every interaction touches compliance and every day brings thousands of them." 8 cards (see `docs/03`) |
| 8 | FAQ (`faq`) | 6 questions; the 2nd is repeated as a 7th item (see `docs/08`). Answers in `snapshot/data/faq-en-ar.txt` |
| 9 | Final CTA (`cta`) | H2 "Automate Conversations. Streamline Workflows." Sub repeats the meta description. CTA **Talk to a Human**. Dithered dunes landscape with an acacia tree. |
| 10 | Footer | See `docs/01` |

### "What Sarj Does" panels

1. **Cut Support Costs** (`#ttv-cut-support-costs`): "Cut Contact Center Costs By Up To 80%." "Most calls come down to the same ten questions. Sarj answers them instantly, in the caller's dialect, around the clock, leaving your team to handle the cases that actually need a human."
   - Customers get answered right away, even at peak hours
   - Understands Najdi, Hijazi, and Gulf speakers properly
   - Transfers calls with full context - no repeated details
   - Same cost at 2pm and 2am, during Ramadan and Eid
   - Visual: voice pill "Sarj AI · Najdi Arabic • Order Status Inquiry"
2. **Increase Revenue** (`#ttv-increase-revenue`): "Close More Leads And Recover Overdue Payments Automatically." "Leads go cold and invoices go unpaid when nobody has time to call. Sarj handles the outreach - following up on every lead, reminding overdue accounts, and logging every promise to pay."
   - Calls every lead back, usually within minutes
   - Handles collection calls respectfully, and keeps at it
   - Everything is logged in your CRM automatically
   - Built for SAMA guidelines, so compliance never loses sleep.
   - Visual: outreach card (Follow-up Inquiry, "Faisal Al Shamari", Engine Sarj AI, "Dialiect" Najdi Arabic, 4s Queue, High intent lead, Outcome: Meeting Booked, auto-logged to CRM, Google Calendar)
3. **Structure Unstructured Data** (`#ttv-structure-unstructured-data`): "We Structure Your Unstructured Data, So Agents Can Automate The Rest." "Voice notes, handwritten forms, and photos usually stall automation. Sarj structures it all upfront—converting Arabic handwriting, audio, and messages into clean system fields for full end-to-end execution."
   - Reads Arabic handwriting, stamps, and mixed Arabic-English forms
   - Structures calls, chats, and emails, not just documents
   - Validates data against your rules, then hands off to agents for immediate completion.
   - Visual: inputs (Handwritten Notes, Voice note/call, WhatsApp Photo, Email, Live Chat) → "Sarj Co-pilot: AI that structures un-structured data" → Structured Data (Customer name, Policy/Account No., Claim type, Phone Number, Date of Incident, Claim Amount)
4. **Custom End-to-End Automation** (`#ttv-custom-automation`): "We Build Automation Around Your Exact Process, End To End." "Your workflows aren't off the shelf, so your automation shouldn't be either. Map out your process - from initial customer contact to the final system update - and we'll build custom agents to run it end to end."
   - Designed around your process, not a template you adapt to
   - Full journey: conversation, data, decision, and system update
   - Works inside Salesforce, SAP, Oracle, and your core banking system
   - Hosted in the Kingdom, every action logged for audit.
   - Visual: Salesforce / Oracle / SAP / Banking System pills → Conversation → Data → Decision → System Update, "Flexible deployment"

## Arabic homepage `/ar`

Same structure and assets, `dir="rtl"`, Noto Sans Arabic. Key headlines:
- H1: "عملاؤك يتحدثون. وسرج ينجز العمل."
- "عملاء جدد يكلفونك مكالمات وأعمالا ورقية وموظفين إضافيين."
- "خفض التكاليف وتوسيع التحصيل، والانطلاق خلال أيام."
- "منصة واحدة، تُنشر أينما يكون عملاؤك."
- "جاهزون للمؤسسات" · "مصمم للقطاعات المنظمة عالية الحجم." · "أسئلة متكررة" · "أتمت المحادثات. وسرع سير العمل."
- Footer columns: الموارد · الشركة · القانون والسيادة

The brand is written as "Sarj AI" in Latin script inside Arabic copy, and as "سرج" in the H1.

## `/book-a-demo`: "Talk to a Human"
- H1 "Voice, document, and chat AI - deployed in days. Zero legacy friction."
- H2 "Talk to a human" with an embedded **Cal.com** scheduler (`cal.com/team/sarj/demo`, month view) and a link to "Open the scheduler in a new tab"
- Trust line + logo strip repeated

## `/contact`
- "How can we help?" · "Send us a message and our team will respond as soon as possible." · "You can also email us at support@sarj.ai."
- Form: Full name\* · Work email\* · Organization (optional) · Topic\* (General inquiry / Service complaint / Privacy complaint / Security concern) · How can we help?\* · **Send message**
- Consent: "We use the information you provide to respond to your request. See our Privacy Policy."

## `/privacy-request`
- Form: Full name\* · Email address\* · Request type\* (Information about my data / Access my data / Receive a copy of my data / Correct my data / Delete my data / Withdraw consent / Privacy complaint / Other privacy request) · Request details (optional) · **Submit request**

## `/privacy` and `/terms`
Legal entity: **Sarj Digital Information Technology Company**. The privacy policy describes Sarj as "an Arabic-first enterprise AI platform for voice and chat agents".
- Privacy Policy sections: 1 Introduction · 2 Scope · 3 Information We Collect (3.1 you provide, 3.2 automatic, 3.3 processed on behalf of clients) · 4 How We Use · 5 Legal Basis · 6 Sharing · 7 International Transfers · 8 Retention · 9 Security · 10 Your Rights · 11 Cookies (11.1 tracker and storage inventory) · 12 Changes
- Terms sections: 1 Acceptance · 2 Description of Service · 3 Eligibility · 4 Account Registration · 5 Acceptable Use · 6 Client Data and Deployed Agents · 7 IP · 8 Confidentiality · 9 Fees and Payment · 10 Third-Party Services · 11 Disclaimers · 12 Limitation of Liability · 13 Indemnification · 14 Term and Termination · 15 Governing Law and Dispute Resolution · 16 Changes

Both have Arabic versions under `/ar/…`.
