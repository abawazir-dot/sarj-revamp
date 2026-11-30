> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Python SDK

> Typed Python client with sync and async methods.

`sarj-platform-sdk` supports Python 3.10+ and defaults to `https://platform-api.sarj.ai/api/v1`.

## Install

```bash pip theme={null}
pip install --upgrade sarj-platform-sdk
```

```bash uv theme={null}
uv add sarj-platform-sdk
```

Store `SARJ_API_KEY` in your environment or a secret manager. Set `SARJ_SCENARIO_ID` to an active [dashboard](https://platform.sarj.ai/scenarios?status=active) scenario UUID and `TEST_PHONE_NUMBER` to an intended recipient.

## Create and inspect a call

```python theme={null}
import os
from sarj_platform_sdk import SDK

with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
    created = sdk.calls.create_call(
        phone_number=os.environ["TEST_PHONE_NUMBER"],
        scenario_id=os.environ["SARJ_SCENARIO_ID"],
        language="ar",
    )
    call = sdk.calls.get_call(call_id=created.data.id)
    print(call.data.id, call.data.status)
```

`create_call` returns on acceptance. Save `created.data.id`; fetch it again or use [webhooks](https://platform-docs.sarj.ai/webhooks.md). Reports arrive asynchronously and may remain null permanently; [the response reference](https://platform-docs.sarj.ai/api-reference/calls/fetch-sarjai-voice-call-details-by-call_id.md) explains eligibility and recording availability. Bound polling by elapsed time.

`with SDK(...)` and `async with SDK(...)` close clients owned by the SDK. There are no public `close()` or `aclose()` methods.

Your application owns supplied HTTPX `client=` or `async_client=` instances and must close them. Reuse the SDK within its context.

## Async calls

Await each operation's `_async` variant:

```python theme={null}
import asyncio
import os
from sarj_platform_sdk import SDK

async def main():
    async with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
        call = await sdk.calls.get_call_async(call_id=os.environ["SARJ_CALL_ID"])
        print(call.data.status)

asyncio.run(main())
```

Set `SARJ_CALL_ID` to a returned call ID. In an existing event loop, use `await main()` instead of `asyncio.run()`.

## Schedule a call

Scheduling requires SDK 0.4.0 or newer. Check [PyPI](https://pypi.org/project/sarj-platform-sdk/) for availability; use the REST reference until that version is published.

Compute `scheduled_at` as a timezone-aware `datetime` when sending: 10 minutes to 30 days ahead. Policy `timezone` belongs beside `retry_window`, not inside it.

Omit `scheduled_at` or pass `None` for an immediate call. Validate untyped input: `{}` can be treated as an omitted timestamp.

```python theme={null}
from datetime import datetime, timedelta, timezone
import os
from sarj_platform_sdk import SDK

with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
    policy = sdk.schedule_configs.create_schedule_config(
        max_retries=2,
        wait_between="PT2H",
        retry_window={
            "start_edge": {"hour": 9, "minute": 0},
            "end_edge": {"hour": 17, "minute": 0},
        },
        timezone="Asia/Riyadh",
        expire_after="P3D",
    )
    call = sdk.calls.create_call(
        phone_number=os.environ["TEST_PHONE_NUMBER"],
        scenario_id=os.environ["SARJ_SCENARIO_ID"],
        scheduled_at=datetime.now(timezone.utc) + timedelta(hours=1),
        schedule_config_id=policy.data.id,
    )
    print(call.data.id, call.data.status)
```

`max_retries=2` permits up to two policy retries after eligible unsuccessful outcomes; infrastructure failure redials do not consume this budget. Policy expiry is one hour to seven days. Cancel or reschedule only while pending; after release for dialing, expect `409 call_not_pending`.

Infrastructure redials use a separate delay and bypass policy windows and expiry; the seven-day platform ceiling still applies.

For `call.data.booking_outcome` of `rescheduled_existing` or `kept_existing`, use the returned ID and time: they identify an existing pending booking for the same scenario and number. Omitted `schedule_config_id` uses the scenario's default policy, if configured. Save policy IDs: the policy API is create-only (no fetch, list, update, or disable).

Set `SARJ_CALL_ID` to the returned booking ID. These actions are alternatives; cancelling after rescheduling cancels the moved booking:

```python theme={null}
from datetime import datetime, timedelta, timezone
import os
from sarj_platform_sdk import SDK

with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
    moved = sdk.calls.reschedule_scheduled_call(
        call_id=os.environ["SARJ_CALL_ID"],
        scheduled_at=datetime.now(timezone.utc) + timedelta(hours=2),
    )
    print(moved.data.id, moved.data.scheduled_at)
```

```python theme={null}
import os
from sarj_platform_sdk import SDK

with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
    cancelled = sdk.calls.cancel_scheduled_call(call_id=os.environ["SARJ_CALL_ID"])
    print(cancelled.data.id, cancelled.data.status)
```

## Errors, timeouts, and retries

```python theme={null}
import os
import httpx
from sarj_platform_sdk import SDK, errors

try:
    with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000) as sdk:
        call = sdk.calls.get_call(call_id=os.environ["SARJ_CALL_ID"])
        print(call.data.status)
except errors.ErrorResponse as exc:
    request_id = exc.data.meta.request_id or exc.headers.get("x-request-id")
    print(exc.data.error.type, request_id)
except errors.SDKError as exc:
    print(exc.status_code, exc.headers.get("x-request-id"))
except httpx.TimeoutException:
    print("Request timed out; reconcile any write before resubmitting.")
except httpx.RequestError:
    print("Transport failed; reconcile any write before resubmitting.")
```

Branch on `error.type`, retain the request ID, and handle HTTPX failures separately. Unknown HTTP response shapes can raise `SDKError`.

If `meta.request_id` is null, as with some authentication rejections, use `X-Request-ID`.

| Result | Next action |
| - | - |
| `401 unauthorized` | Check the key, organization, and revocation. `/health` does not validate keys. |
| `403 phone_number_blocked`, `scenario_forbidden`, or `no_organization` | Resolve access or policy before retrying. |
| `404 call_not_found`, `scenario_not_found`, or `schedule_config_not_found` | Check the ID and owning organization. |
| `409 call_not_pending` | Fetch current state. Calls released for dialing cannot be moved or cancelled. |
| `422 validation_error`, `invalid_schedule_time`, or `scenario_invalid_config` | Correct input/scenario; inspect `field_violations` for validation errors. |
| `429 call_limit_exceeded` | Respect the per-number limit; backoff alone does not make another dial eligible. |
| Other `429`, `500`, `502`, `503`, `504`, or a transport failure | Retry reads with bounded backoff; reconcile ambiguous writes before resubmitting. |

`timeout_ms` sets a per-request HTTPX network timeout in milliseconds. Without an SDK setting, it inherits the HTTPX client's timeout: **5 seconds for clients created by the SDK**; supplied clients may differ. A method's non-null `timeout_ms` overrides the SDK setting; `None` inherits it. Set an explicit workload timeout. It does not bound total retries, call duration, or polling.

HTTP retries are off by default. Enabled retries cover `429`, `500`, `502`, `503`, `504`; `retry_connection_errors=True` also covers HTTPX network errors and timeouts. Method `retries=` overrides client `retry_config=`; `retries=None` disables that method's retries. Configure reads individually:

```python theme={null}
from sarj_platform_sdk import SDK
from sarj_platform_sdk.utils import BackoffStrategy, RetryConfig

with SDK(timeout_ms=10_000) as sdk:
    result = sdk.system.get_health(
        retries=RetryConfig(
            strategy="backoff",
            backoff=BackoffStrategy(500, 5_000, 2, 10_000),
            retry_connection_errors=True,
        ),
    )
    print(result.data.status)
```

Backoff intervals and `max_elapsed_time` use milliseconds. The SDK honors positive `Retry-After`; otherwise it jitters exponential backoff. `max_elapsed_time` is checked after failed attempts, so a sleep or request can exceed it. Use an application deadline to bound total time.

Immediate `create_call` requests have no documented idempotency guarantee. After a timeout or connection loss, the call may already be accepted; reconcile before resubmitting to avoid duplicate calls. HTTP retries and scheduled dial retries are separate.

## Resources

* [API reference](https://platform-docs.sarj.ai/api-reference/overview.md)
* [PyPI package](https://pypi.org/project/sarj-platform-sdk/)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.