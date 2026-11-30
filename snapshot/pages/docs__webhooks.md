# Webhooks - Sarj.ai

- URL: https://platform-docs.sarj.ai/webhooks
- lang/dir: `en` / `ltr`
- Rendered height (desktop 1440px): 6081px
- Captured: 2026-11-30

## Meta

- **description**: Receive, authenticate, and durably process call outcomes.
- **og:title**: Webhooks - Sarj.ai
- **og:description**: Receive, authenticate, and durably process call outcomes.
- **og:image**: https://sarj-f8ecf0ca.mintlify.site/_mintlify/api/og/v2?division=Operate&title=Webhooks&description=Receive%2C+authenticate%2C+and+durably+process+call+outcomes.&theme=ca843b20b6eab22afd8be4a6&signature=b9a66203e7d006d619ed677a8532cae022e15c5856e5c501f6003fef8982e0c3
- **twitter:card**: summary_large_image

## Content (in DOM order)

Documentation Index Fetch the complete documentation index at: /llms.txt Use this file to discover all available pages before exploring further.


#### Documentation Index

Fetch the complete documentation index at: /llms.txt

Use this file to discover all available pages before exploring further.

- [a] **Skip to main content** → `#content-area`
- `header` [a] **Sarj.ai home page** → `https://platform-docs.sarj.ai`
- `header` [button] **Search Sarj.ai docs... Ctrl K**
- `header` Dashboard
- `header` GitHub
- `header` Get an API key
- `header` [button] **Search...**
- `header` [button] **NavigationOperateWebhooks**
- `header` [a] **Get started** → `/`
- `header` [a] **API Reference** → `/api-reference/overview`
- `header` [a] **Speech models** → `/speech-to-text`

##### Overview

- `nav` Sarj.ai Developer API

##### Build

- `nav` Getting Started
- `nav` Python SDK
- `nav` MCP Server
- `nav` AI SDK

##### Operate

- `nav` Webhooks

#### On this page

- `nav` [button] **On this page**
- `nav` Configure and authenticate
- `nav` Payload and schema Started call (type: "complete") Not-completed call
- `nav` Started call (type: "complete")
- `nav` Not-completed call
- `nav` Dial retries and delivery retries
- `nav` Receive and acknowledge
- `nav` Test and recover

### Webhooks

- `header` [button] **Copy page**
`header` Receive, authenticate, and durably process call outcomes.

- `header` [button] **Copy pageCopy page**

#### Configure and authenticate

- [a] **Webhooks in the dashboard** → `https://platform.sarj.ai/webhooks`
- Under Authenticate deliveries, choose Add a credential and select a stored credential.
- Keep Header Name as Authorization and the scheme prefix as Bearer, or choose the header and prefix your receiver expects. An empty prefix sends the bare secret.
- Use an HTTPS URL; credentials cannot be configured with HTTP.
- Save the webhook and use its test control to verify delivery.

#### Payload and schema

- [a] **webhook reference** → `/api-reference/webhooks/receive-a-call-outcome`

##### Started call (type: "complete")

- [a] **Download complete JSON** → `/fixtures/webhooks/complete.json`
- [a] **Download voicemail JSON** → `/fixtures/webhooks/voicemail.json`

##### Not-completed call

type

Meaning

no_answer

- [a] **no_answer** → `/fixtures/webhooks/no_answer.json`
Rang, no pickup

user_rejected

- [a] **user_rejected** → `/fixtures/webhooks/user_rejected.json`
Customer rejected the call; busy lines also report here

user_unavailable

- [a] **user_unavailable** → `/fixtures/webhooks/user_unavailable.json`
Carrier returned unavailable, for example off or out of coverage

automation

- [a] **automation** → `/fixtures/webhooks/automation.json`
Reserved schema value, not currently sent; voicemail uses complete

rejected_by_carrier

- [a] **rejected_by_carrier** → `/fixtures/webhooks/rejected_by_carrier.json`
The carrier refused the call

invalid_number

- [a] **invalid_number** → `/fixtures/webhooks/invalid_number.json`
The number could not be dialed

sip_trunk_failure

- [a] **sip_trunk_failure** → `/fixtures/webhooks/sip_trunk_failure.json`
Telephony trunk failure before ringing

cancelled

- [a] **cancelled** → `/fixtures/webhooks/cancelled.json`
A scheduled call or pending retry was cancelled before dialing

expired

- [a] **expired** → `/fixtures/webhooks/expired.json`
A scheduled call or pending retry expired before dialing

failed

- [a] **failed** → `/fixtures/webhooks/failed.json`
Failure without a more specific dial outcome

- [a] **started call that failed** → `/fixtures/webhooks/started_failed.json`

#### Dial retries and delivery retries

- [a] **retry fixture** → `/fixtures/webhooks/retry.json`
- [a] **no-answer fixture** → `/fixtures/webhooks/no_answer.json`

#### Receive and acknowledge


#### Test and recover

- [a] **GET /calls/{call_id}** → `/api-reference/calls/fetch-sarjai-voice-call-details-by-call_id`
- `nav` [a] **AI SDK** → `/integrations/ai-sdk`
[textarea name= type=textarea placeholder="Ask a question" required=false]

- `footer` [a] **github** → `https://github.com/sarj-ai`
- `footer` [a] **website** → `https://platform.sarj.ai`
- `footer` [a] **Powered by This documentation is built and hosted on Mintlify, a developer documentation platform** → `https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=sarj-f8ecf0ca`
[textarea name= type=textarea placeholder="" required=false]


## Images

- `https://mintcdn.com/sarj-f8ecf0ca/TiRAj4sAdv0pRqOm/logo.png?fit=max&auto=format&n=TiRAj4sAdv0pRqOm&q=85&s=29e68a743e46c96399bfec8650b427c4` — alt: "light logo"
- `https://mintcdn.com/sarj-f8ecf0ca/vXqW4YBXZDlUGoiQ/logo-dark.png?fit=max&auto=format&n=vXqW4YBXZDlUGoiQ&q=85&s=ab4b910a580f0cc5fbea29db66c92c0d` — alt: "dark logo"
