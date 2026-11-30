> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# API overview

> Base URL, authentication, and errors.

## Base URL

```text theme={null}
https://platform-api.sarj.ai/api/v1
```

## Authentication

Send your dashboard API key as a Bearer token on API operations. `GET /health` is public, and recording links can also use the call-scoped token embedded in the link.

```bash theme={null}
Authorization: Bearer $SARJ_API_KEY
```

Create and copy an API key from the [Sarj.ai dashboard](https://platform.sarj.ai/api-keys). The key is shown only once.

Choose the permissions your integration needs and an expiration within 12 months (365 days).
Both are required; neither has a default. Include `calls:read` to read calls and
`calls:write` to create,
cancel or reschedule calls and create retry policies. Reading call details and
recordings requires `calls:read`.

Keys remain limited to their organization and their owner's current permissions.
An expired or revoked key returns `401`; a valid key missing the required scope
returns `403`. Rotate a key by creating a replacement, updating your integration,
verifying access, then revoking the old key. API keys cannot create other keys.

## Responses and errors

JSON success responses contain `data` and `meta`; errors contain `error` and `meta`. The generated reference documents each endpoint's fields and responses.

Branch on `error.type`, not the human-readable message. Retain `meta.request_id` for support, falling back to the `X-Request-ID` header when it is null.

Follow the [quickstart](https://platform-docs.sarj.ai/getting-started.md) for a first call and the [SDK recovery guide](https://platform-docs.sarj.ai/python-sdk.md#errors-timeouts-and-retries) for errors, timeouts, and retries.

[Download OpenAPI](https://platform-docs.sarj.ai/api-reference/openapi.json).


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.