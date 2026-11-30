# Create a retry policy - Sarj.ai

- URL: https://platform-docs.sarj.ai/api-reference/schedule-configs/create-a-sarjai-schedule-config-retry-policy-for-outbound-calls
- lang/dir: `en` / `ltr`
- Rendered height (desktop 1440px): 2601px
- Captured: 2026-11-30

## Meta

- **description**: Create a reusable dial-retry policy. This API is create-only.
- **og:title**: Create a retry policy - Sarj.ai
- **og:description**: Create a reusable dial-retry policy. This API is create-only.
- **og:image**: https://sarj-f8ecf0ca.mintlify.site/_mintlify/api/og/v2?division=Schedule+Configs&title=Create+a+retry+policy&description=Create+a+reusable+dial-retry+policy.+This+API+is+create-only.&theme=ca843b20b6eab22afd8be4a6&signature=621deb82d115b80c6aca294f9d6b539a4e3248ba3b575d6f96782b01fec458bb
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
- `header` [button] **NavigationSchedule ConfigsCreate a retry policy**
- `header` [a] **Get started** → `/`
- `header` [a] **API Reference** → `/api-reference/overview`
- `header` [a] **Speech models** → `/speech-to-text`

##### Overview

- `nav` API overview

##### Endpoints

- `nav` System
- `nav` [button] **System**
- `nav` Calls
- `nav` [button] **Calls**
- `nav` Schedule Configs POST Create a retry policy
- `nav` [button] **Schedule Configs**
- `nav` POST Create a retry policy
- `nav` Webhooks
- `nav` [button] **Webhooks**
- [button] **cURL**
- [button] **201**
- [button] **400**
- [button] **401**
- [button] **403**
- [button] **422**
- [button] **500**

### Create a retry policy

- `header` [button] **Copy page**
`header` Create a reusable dial-retry policy. This API is create-only.

- `header` [button] **Copy pageCopy page**
- [button] **Try it**

###### Authorizations

API key from your Sarj.ai dashboard.


###### Body

Policy retries after eligible unsuccessful calls.

Infrastructure failure redials use separate rules; the 7-day platform expiry applies to both.

Maximum additional policy retries; infrastructure failure redials do not count.

2

Delay from the terminal-status update (60 seconds to 30 days).

"PT2H"

Enable policy retries.

Daily policy retry window in timezone; edges must differ and may span midnight. Omitted: any hour.

Show child attributes

Show child attributes

IANA zone for retry_window; omitted: scenario timezone.

"Asia/Riyadh"

Policy retry lifetime from the first call's end (1 hour to 7 days). Omitted: 7-day ceiling. max_retries may stop retries earlier.

"P3D"


###### Response

- [button] **application/json**
The schedule config was created.

Request metadata.

- `nav` [a] **Get a recording** → `/api-reference/calls/redirect-to-a-fresh-download-url-for-a-sarjai-call-recording`
- `nav` [a] **Receive a call outcome** → `/api-reference/webhooks/receive-a-call-outcome`
[textarea name= type=textarea placeholder="Ask a question" required=false]

- `footer` [a] **github** → `https://github.com/sarj-ai`
- `footer` [a] **website** → `https://platform.sarj.ai`
- `footer` [a] **Powered by This documentation is built and hosted on Mintlify, a developer documentation platform** → `https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=sarj-f8ecf0ca`
[textarea name= type=textarea placeholder="" required=false]


## Images

- `https://mintcdn.com/sarj-f8ecf0ca/TiRAj4sAdv0pRqOm/logo.png?fit=max&auto=format&n=TiRAj4sAdv0pRqOm&q=85&s=29e68a743e46c96399bfec8650b427c4` — alt: "light logo"
- `https://mintcdn.com/sarj-f8ecf0ca/vXqW4YBXZDlUGoiQ/logo-dark.png?fit=max&auto=format&n=vXqW4YBXZDlUGoiQ&q=85&s=ab4b910a580f0cc5fbea29db66c92c0d` — alt: "dark logo"
