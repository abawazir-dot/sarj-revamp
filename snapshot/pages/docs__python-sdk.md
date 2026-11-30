# Python SDK - Sarj.ai

- URL: https://platform-docs.sarj.ai/python-sdk
- lang/dir: `en` / `ltr`
- Rendered height (desktop 1440px): 6187px
- Captured: 2026-11-30

## Meta

- **description**: Typed Python client with sync and async methods.
- **og:title**: Python SDK - Sarj.ai
- **og:description**: Typed Python client with sync and async methods.
- **og:image**: https://sarj-f8ecf0ca.mintlify.site/_mintlify/api/og/v2?division=Build&title=Python+SDK&description=Typed+Python+client+with+sync+and+async+methods.&theme=ca843b20b6eab22afd8be4a6&signature=201e68d759f5023ff200f434557e5bd866f6902ec6aa631c950351a5fdfb595c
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
- `header` [button] **NavigationBuildPython SDK**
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
- `nav` Install
- `nav` Create and inspect a call
- `nav` Async calls
- `nav` Schedule a call
- `nav` Errors, timeouts, and retries
- `nav` Resources

### Python SDK

- `header` [button] **Copy page**
`header` Typed Python client with sync and async methods.

- `header` [button] **Copy pageCopy page**

#### Install

- [button] **pip**
- [button] **uv**
- [a] **dashboard** → `https://platform.sarj.ai/scenarios?status=active`

#### Create and inspect a call

- [a] **webhooks** → `/webhooks`
- [a] **the response reference** → `/api-reference/calls/fetch-sarjai-voice-call-details-by-call_id`

#### Async calls


#### Schedule a call

- [a] **PyPI** → `https://pypi.org/project/sarj-platform-sdk/`

#### Errors, timeouts, and retries

Result

Next action

401 unauthorized

Check the key, organization, and revocation. /health does not validate keys.

403 phone_number_blocked, scenario_forbidden, or no_organization

Resolve access or policy before retrying.

404 call_not_found, scenario_not_found, or schedule_config_not_found

Check the ID and owning organization.

409 call_not_pending

Fetch current state. Calls released for dialing cannot be moved or cancelled.

422 validation_error, invalid_schedule_time, or scenario_invalid_config

Correct input/scenario; inspect field_violations for validation errors.

429 call_limit_exceeded

Respect the per-number limit; backoff alone does not make another dial eligible.

Other 429, 500, 502, 503, 504, or a transport failure

Retry reads with bounded backoff; reconcile ambiguous writes before resubmitting.


#### Resources

- API reference
- PyPI package
- `nav` [a] **Getting Started** → `/getting-started`
- `nav` [a] **MCP Server** → `/mcp-server`
[textarea name= type=textarea placeholder="Ask a question" required=false]

- `footer` [a] **github** → `https://github.com/sarj-ai`
- `footer` [a] **website** → `https://platform.sarj.ai`
- `footer` [a] **Powered by This documentation is built and hosted on Mintlify, a developer documentation platform** → `https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=sarj-f8ecf0ca`
[textarea name= type=textarea placeholder="" required=false]


## Images

- `https://mintcdn.com/sarj-f8ecf0ca/TiRAj4sAdv0pRqOm/logo.png?fit=max&auto=format&n=TiRAj4sAdv0pRqOm&q=85&s=29e68a743e46c96399bfec8650b427c4` — alt: "light logo"
- `https://mintcdn.com/sarj-f8ecf0ca/vXqW4YBXZDlUGoiQ/logo-dark.png?fit=max&auto=format&n=vXqW4YBXZDlUGoiQ&q=85&s=ab4b910a580f0cc5fbea29db66c92c0d` — alt: "dark logo"
