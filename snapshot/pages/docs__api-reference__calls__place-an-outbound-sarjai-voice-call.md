# Create a call - Sarj.ai

- URL: https://platform-docs.sarj.ai/api-reference/calls/place-an-outbound-sarjai-voice-call
- lang/dir: `en` / `ltr`
- Rendered height (desktop 1440px): 2373px
- Captured: 2026-11-30

## Meta

- **description**: Start or schedule an outbound call.
- **og:title**: Create a call - Sarj.ai
- **og:description**: Start or schedule an outbound call.
- **og:image**: https://sarj-f8ecf0ca.mintlify.site/_mintlify/api/og/v2?division=Calls&title=Create+a+call&description=Start+or+schedule+an+outbound+call.&theme=ca843b20b6eab22afd8be4a6&signature=e2dacafb3050b935bef06cf770b8fd416b0905bb77812abc4582ac6e5b797b73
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
- `header` [button] **NavigationCallsCreate a call**
- `header` [a] **Get started** → `/`
- `header` [a] **API Reference** → `/api-reference/overview`
- `header` [a] **Speech models** → `/speech-to-text`

##### Overview

- `nav` API overview

##### Endpoints

- `nav` System
- `nav` [button] **System**
- `nav` Calls POST Create a call POST Cancel a pending call POST Reschedule a call GET Get a call GET Get a recording
- `nav` [button] **Calls**
- `nav` POST Create a call
- `nav` POST Cancel a pending call
- `nav` POST Reschedule a call
- `nav` GET Get a call
- `nav` GET Get a recording
- `nav` Schedule Configs
- `nav` [button] **Schedule Configs**
- `nav` Webhooks
- `nav` [button] **Webhooks**
- [button] **Python**
- [button] **Python (SDK)**
- [button] **202**
- [button] **Example**

### Create a call

- `header` [button] **Copy page**
`header` Start or schedule an outbound call.

- `header` [button] **Copy pageCopy page**
- [button] **Try it**

###### Authorizations

API key from your Sarj.ai dashboard.


###### Body

Phone number to call in E.164 format: + and the country code, with no national trunk 0 (for example +966512345678, not +9660512345678 or 0966512345678). Undialable numbers are rejected with 422.

"+966512345678"

Active scenario UUID from the dashboard.

"550e8400-e29b-41d4-a716-446655440000"

Template variables to inject into the scenario.

Call language.

Future dial time with timezone, 10 minutes to 30 days ahead. Omitted or null: dial now. Outside the scenario's calling window, the call waits for its next opening.

Retry policy ID. Omitted: use the scenario's default policy, if configured.

"01890000-0000-7000-8000-000000000000"


###### Response

- [button] **application/json**
Call accepted. Use the returned ID to track its outcome.

Show child attributes

Show child attributes

Request metadata.

- `nav` [a] **Check health** → `/api-reference/system/health-check`
- `nav` [a] **Cancel a pending call** → `/api-reference/calls/cancel-a-pending-scheduled-sarjai-call`
[textarea name= type=textarea placeholder="Ask a question" required=false]

- `footer` [a] **github** → `https://github.com/sarj-ai`
- `footer` [a] **website** → `https://platform.sarj.ai`
- `footer` [a] **Powered by This documentation is built and hosted on Mintlify, a developer documentation platform** → `https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=sarj-f8ecf0ca`
[textarea name= type=textarea placeholder="" required=false]


## Images

- `https://mintcdn.com/sarj-f8ecf0ca/TiRAj4sAdv0pRqOm/logo.png?fit=max&auto=format&n=TiRAj4sAdv0pRqOm&q=85&s=29e68a743e46c96399bfec8650b427c4` — alt: "light logo"
- `https://mintcdn.com/sarj-f8ecf0ca/vXqW4YBXZDlUGoiQ/logo-dark.png?fit=max&auto=format&n=vXqW4YBXZDlUGoiQ&q=85&s=ab4b910a580f0cc5fbea29db66c92c0d` — alt: "dark logo"
