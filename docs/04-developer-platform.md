# 04 — Developer platform and dashboard

Source: `platform-docs.sarj.ai` (Mintlify) and the OpenAPI spec `snapshot/platform-docs/openapi.json`
(title "Sarj.ai Developer API", **v1.1.0**, Apache-2.0). The dashboard (`platform.sarj.ai`) was not
accessed. Its structure below is **inferred** from the API, the MCP tool list and links in the docs.

## Surfaces

| Surface | Endpoint | Auth |
|---|---|---|
| REST API | `https://platform-api.sarj.ai/api/v1` | `Authorization: Bearer <API key>`; `GET /health` is public |
| MCP server ("sarj-voice") | `https://platform-api.sarj.ai/api/v1/mcp` (HTTP transport) | OAuth (authorization code + S256 PKCE) or Bearer API key |
| Python SDK | `pip install sarj-platform-sdk` (`from sarj_platform_sdk import SDK`) | Sync and async; typed |
| AI SDK integration | Call-read tools for server-side Vercel AI SDK apps | API key |
| Webhooks | Your URL, receives call outcomes | Optional receiver credential (Bearer); **no HMAC signatures yet** |
| Speech-to-Text v2 | `wss://sarj-stt-v2.sarj.ai/stream` | n/a |
| Text-to-Speech | `https://sarj-omni-tts.sarj.ai/v1/…` (`/audio/speech`, `/audio/speech/clone`, `/audio/speech/prepare`, `/voices`, `/voices/profiles`, `/capabilities`) | n/a |
| Docs MCP + `llms.txt` | `platform-docs.sarj.ai/llms.txt` | Public |

## API keys and scopes

- Created in the dashboard at `/api-keys`. Shown once. Expiry is required (max 365 days).
- Scopes: `calls:read`, `calls:write`, `scenarios:read`, `scenarios:write`. MCP pilot capability groups: `reads`, `kb_writes`, `prompt_writes`, `scenario_writes`, `test_starts`.
- Keys are bound to the organization and the owner's current permissions. `401` means expired or revoked, `403` means a missing scope.
- Envelope: success `{data, meta}`, error `{error, meta}`. Branch on `error.type`. Keep `meta.request_id` (falls back to the `X-Request-ID` header).

## Endpoints (44)

| Area | Endpoints |
|---|---|
| System | `GET /health` |
| Calls | `POST /calls` (create or schedule, returns `202`), `GET /calls`, `GET /calls/{id}`, `POST /calls/{id}/cancel`, `POST /calls/{id}/reschedule`, `GET /calls/{id}/recording` (redirect), `GET /calls/{id}/transcript`, `GET /calls/{id}/analysis` |
| Retry policies | `POST /schedule-configs` (create-only) |
| Scenarios | `GET/POST /scenarios`, `GET/PATCH /scenarios/{id}`, `PUT /scenarios/{id}/quality-flags`, `GET /scenarios/{id}/tools`, `PUT/DELETE /scenarios/{id}/tools/{tool_name}`, `GET/PUT /scenarios/{id}/prompt`, `POST /scenarios/{id}/languages`, `DELETE /scenarios/{id}/languages/{language}` |
| Scenario tests | `POST/GET /scenario-tests/runs`, `GET /scenario-tests/runs/{id}`, `POST …/{id}/rerun`, `POST …/{id}/cancel` |
| Knowledge bases | `GET /knowledge-bases`, `GET /knowledge-bases/{id}`, `GET/PUT …/files/{file_id}/content`, `GET …/files/{file_id}/revisions`, `POST …/revisions/{rev}/restore`, `GET /knowledge-bases/{id}/search` |
| Personas and voices | `GET/POST /personas`, `PATCH /personas/{id}`, `GET /voices` |
| Pronunciation | `GET/PUT/DELETE /pronunciation-lists/{language}/words`, `GET/PUT/DELETE /pronunciation-lists/{language}/verb-families` |
| Integrations | `GET /integrations` |
| Feedback | `POST /feedback` |

Only 9 of these are documented as human-readable pages. The rest are in the OpenAPI spec and the MCP guide.

## Key enums

- `CallStatus`: queued, scheduled, dialing, ringing, in_progress, transferring, transferred, completed, voicemail, timeout, max_duration_reached, user_rejected, failed, cancelled, expired
- `CallNotCompletedType`: failed, automation, user_rejected, user_unavailable, no_answer, rejected_by_carrier, invalid_number, sip_trunk_failure, cancelled, expired
- `CallOutcomeStatus`: success, failure, error · `AgentOutcomeStatus`: helpful, not_helpful, no_answer
- `CallerSentiment`: positive, neutral, frustrated, angry
- `Language`: en, ar, ur · `InteractionType`: voice, chat
- `IntegrationProvider`: zoho, salla, salesforce
- `ToolTypeSlug`: code-switching, collect-digits, transfer-to-human, end-call, zoho-desk-create-ticket, custom-api, salla-tools, ivr-navigation, voicemail-detection, schedule-callback, connector-action

## Call lifecycle and webhooks

1. `POST /calls` with `phone_number` (E.164), `scenario_id` (dashboard UUID) and `language`, plus optional schedule and retry config. Returns `202` and `data.id`.
2. Track the call by polling `GET /calls/{id}` (bounded) or with webhooks.
3. Reports are generated asynchronously, only for `completed` and `max_duration_reached` calls, and may stay null.
4. Recording: prefer `permanent_recording_url`; `recording_url` is deprecated and expiring.
5. Webhooks: `type: "complete"` (includes voicemail) or not-completed types. Deduplicate by `call_id` and correlate retries via `root_call_id` / `retry_attempt_number`. Sarj makes up to **3 delivery attempts** with a **5 s timeout**; any 4xx other than 408/429 is permanent and redirects are not followed. Fixtures live at `platform-docs.sarj.ai/fixtures/webhooks/*.json`.

## Speech

- **STT v2**: Arabic, English, Urdu and mixed speech. Streaming, keyword hints for names, end-of-turn detection, and recording transcription.
- **TTS**: four curated Saudi Najdi + English voices, voice cloning from a 6–12 s clip, saved voice profiles (`clone:<name>`), delivery direction, preview via `prepare`, streaming playback with time-to-first-audio guidance, and multi-speaker dialogue. Other Arabic dialect presets are synthetic, and curated voices for more dialects are planned.

## Dashboard information architecture (inferred)

The objects the API exposes suggest these dashboard sections. A revamp of `platform.sarj.ai` should confirm them against the real app.

```
Organization
├── Scenarios (agents)            /scenarios?status=active
│   ├── Settings: greetings, default language, time zone, variables, retry schedule, live/draft
│   ├── Prompt (per language, draft → publish)
│   ├── Languages (ar / en / ur)
│   ├── Persona per language (voice + persona text + pronunciations)
│   ├── Tools (transfer, end call, collect digits, IVR nav, voicemail detection, callback, custom API, connector actions, Zoho/Salla)
│   ├── Knowledge bases (attached)
│   ├── Success criteria + data extraction
│   ├── Quality flags
│   ├── Post-call CRM sync + recording destinations
│   └── Tests (automated chat test runs: turns, assertions, tool mocks, score)
├── Calls (list, filters by scenario, status and date; detail: transcript, analysis, recording, outcome)
├── Personas & Voices
├── Pronunciation lists (words, verb families) per language
├── Knowledge bases (files, revisions, search)
├── Integrations (Zoho, Salla, Salesforce; connectors and actions)
├── API keys                      /api-keys
└── Webhooks (receiver URL + credential)
```
