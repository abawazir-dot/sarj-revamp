> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Getting Started

> REST quickstart — API key, health check, first call.

## Prerequisites

* A Sarj.ai account
* An API key — see Step 1 below
* Python: `pip install sarj-platform-sdk` (recommended over raw `requests`)

> [!NOTE]
>
> If you're using the [MCP Server](https://platform-docs.sarj.ai/mcp-server.md) with an OAuth-capable client
> instead of the REST API, skip Step 1. The client receives an API key through
> Sarj sign-in on first connect. Other MCP clients need a dashboard API key.

**1. Get your API key**

1. Sign in at [platform.sarj.ai](https://platform.sarj.ai/api-keys)
2. Click **Create API key** and choose an expiration
3. Select `calls:write` to place calls and `calls:read` to retrieve results
4. Copy the key and store it securely

> [!WARNING]
>
> Your API key is shown **only once**. Replace `...` with it and store it as an environment variable:
>
> ```bash theme={null}
> export SARJ_API_KEY="..."
> ```

**2. Verify your setup**

Confirm the API is reachable with a health check. This endpoint is public, so a successful response does not validate your API key.

```python Python (SDK) theme={null}
from sarj_platform_sdk import SDK

with SDK(timeout_ms=10_000) as sdk:
    print(sdk.system.get_health().data.status)  # "ok"
```

```bash curl theme={null}
curl --fail-with-body --max-time 10 https://platform-api.sarj.ai/api/v1/health
```

```python Python (requests) theme={null}
import requests

response = requests.get("https://platform-api.sarj.ai/api/v1/health", timeout=10)
response.raise_for_status()
print(response.json())
```

```typescript TypeScript theme={null}
const response = await fetch("https://platform-api.sarj.ai/api/v1/health", {
  signal: AbortSignal.timeout(10_000),
});
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();
console.log(data);
```

Expected result: `data.status` is `"ok"`.

**3. Create your first call**

Trigger an outbound voice call. Requires your API key and a scenario ID.

Run the TypeScript example on Node.js 22 or newer, in a server or trusted local script. Keep your API key out of browser code.

> [!TIP]
>
> Create an active scenario at [platform.sarj.ai/scenarios](https://platform.sarj.ai/scenarios?status=active) and copy its UUID. Set `SARJ_SCENARIO_ID` to that value and `TEST_PHONE_NUMBER` to a number you intend to call, in E.164 format. The UUID below is illustrative; replace it with your own scenario.

```bash theme={null}
export SARJ_SCENARIO_ID="550e8400-e29b-41d4-a716-446655440000"
export TEST_PHONE_NUMBER="+966512345678"
```

```python Python (SDK) theme={null}
import os
from sarj_platform_sdk import SDK

with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
    res = sdk.calls.create_call(
        phone_number=os.environ["TEST_PHONE_NUMBER"],
        scenario_id=os.environ["SARJ_SCENARIO_ID"],
        language="ar",
    )
    print(f"Call ID: {res.data.id}")
```

```bash curl theme={null}
curl --fail-with-body --max-time 10 https://platform-api.sarj.ai/api/v1/calls \
  -H "Authorization: Bearer $SARJ_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"phone_number\":\"$TEST_PHONE_NUMBER\",\"scenario_id\":\"$SARJ_SCENARIO_ID\",\"language\":\"ar\"}"
```

```python Python (requests) theme={null}
import os
import requests

response = requests.post(
    "https://platform-api.sarj.ai/api/v1/calls",
    headers={"Authorization": f"Bearer {os.environ['SARJ_API_KEY']}"},
    json={
        "phone_number": os.environ["TEST_PHONE_NUMBER"],
        "scenario_id": os.environ["SARJ_SCENARIO_ID"],
        "language": "ar",
    },
    timeout=10,
)
response.raise_for_status()
call = response.json()
print(f"Call ID: {call['data']['id']}")
```

```typescript TypeScript theme={null}
const apiKey = process.env.SARJ_API_KEY;

const response = await fetch("https://platform-api.sarj.ai/api/v1/calls", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    phone_number: process.env.TEST_PHONE_NUMBER,
    scenario_id: process.env.SARJ_SCENARIO_ID,
    language: "ar",
  }),
  signal: AbortSignal.timeout(10_000),
});

if (!response.ok) throw new Error(`HTTP ${response.status}`);
const call = await response.json();
console.log(`Call ID: ${call.data.id}`);
```

A successful request returns `202 Accepted`. Save `data.id`; see the [response schema](https://platform-docs.sarj.ai/api-reference/calls/place-an-outbound-sarjai-voice-call.md).

**4. Track the call**

Fetch the returned ID with [GET /calls/{call_id}](https://platform-docs.sarj.ai/api-reference/calls/fetch-sarjai-voice-call-details-by-call_id.md), or use [webhooks](https://platform-docs.sarj.ai/webhooks.md) for push delivery.

Reports are generated asynchronously for `completed` and `max_duration_reached` calls. Other terminal states never receive a report; rare generation failures can leave an eligible call without one too. Bound your polling and handle a missing report. Prefer `permanent_recording_url`; during its rollout, fall back to `recording_url` when the permanent field is null.

See the [Python SDK guide](https://platform-docs.sarj.ai/python-sdk.md) for an inspection example and future-call scheduling.

For response envelopes, authentication, and request IDs, see the [API overview](https://platform-docs.sarj.ai/api-reference/overview.md). Use the [SDK recovery guide](https://platform-docs.sarj.ai/python-sdk.md#errors-timeouts-and-retries) to decide when to retry.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.