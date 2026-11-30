# 07 — Content inventory

Full text of every article is in `snapshot/pages/`. There are three separate editorial properties
on `sarj.ai` with overlapping purposes.

## Journal: `/journal` ("Content hub"). SEO comparison pages

| Date | Title | Angle | Competitors named |
|---|---|---|---|
| Nov 24, 2026 | Best Voice AI Agents for Saudi Dialects (2026): 6 Compared | Dialect coverage, hosting, integrations, pricing | Sarj, Maqsam, ZIWO, Nabrah, … |
| Nov 17, 2026 | Best Arabic Conversational AI for Inbound & Outbound Calls: Top 6 Compared (2026) | Dialects, integrations, pricing | Sarj, Maqsam, Ehlan.ai, Nabrah, … |
| Nov 16, 2026 | Best Enterprise AI Platforms for Financial Institutions in Saudi Arabia (2026): 8 Compared | Dialects, hosting | Sarj, UiPath, ServiceNow, Mozn, … |

Not linked from the site nav or footer. It is discoverable only through search and the sitemap.

## Information Desk: `/information-desk/`. Industry and use-case explainers

All four were published Sep 18, 2026:
- From Conversation to Action: How AI Agents Automate Business Workflows
- How Saudi Insurance Companies Can Use Voice AI to Improve Customer Service
- How Voice AI Is Helping Saudi Banks Transform Customer Experience
- How Voice AI Is Improving Patient Communication in Saudi Healthcare

Each has an illustrated cover showing an agent workflow (e.g. "Reschedule a delivery → Order checked → Available options found → Delivery rescheduled → System updated → Change confirmed").

## Blog: `/blog/`. Engineering, research and culture

| Date | Title | Author | Type |
|---|---|---|---|
| Nov 28, 2026 | The Art of Inferencing | Asad Soomro | Engineering (serving a 4B speech model with a 4-bit backbone; Urdu voice) |
| Nov 27, 2026 | SARJ Speech Models: Built for Voice Agents | Ibrahim Salah | Research (STT/TTS benchmarks: AR/EN/UR) |
| Nov 13, 2026 | How we build the Sarj mobile SDK | Shahbaz Sajjad | Engineering (iOS/Android SDK: Core + UI layers, per-customer branded builds, chat + voice) |
| Nov 12, 2026 | A Day in the Life of an Engineer at Sarj | Shahbaz Sajjad | Culture |
| Sep 13, 2026 | How Do You Test a Phone Call? | Mohammed Alshamrani | Interactive story (hourly "Canary" real-phone-line checks) |
| Aug 16, 2026 | Kudos to Kidus: How My Mornings Plan Themselves | Fatma Moanes | Culture / internal tooling |
| Aug 16, 2026 | The Blessings of working at Sarj | Fatma Moanes | Culture (10 countries, values: Proactive, Humble, Respectful, Accountable, Flexible) |
| Aug 10, 2026 | Vim-Fu | Nasr Maswood | Engineering culture (AI-assisted coding, lint standards) |

## Content facts worth reusing in the revamp

- STT: 22.00% average WER on the Arabic ASR leaderboard and 4.77% English; ~110 ms median final transcript after end of turn (12 calls per GPU); vocabulary hints (230-term rare-word test); end-of-turn detection.
- Hourly production "Canary" calls over real phone lines exercise STT → LLM → TTS → CRM.
- A mobile SDK for iOS and Android with chat and voice in one setup call, branded per customer.
- The team works across 10 countries.

## Arabic content

Marketing pages and legal pages are fully translated. **Journal, Information Desk and Blog are English-only.**
