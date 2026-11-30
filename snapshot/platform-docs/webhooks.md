> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Webhooks

> Receive, authenticate, and durably process call outcomes.

Sarj.ai POSTs a notification to your configured webhook URL after each call attempt is processed. Use it to receive call outcomes without repeatedly polling `getCall`. Delivery is separate from dial retries: each dial has its own `call_id` and notification.

## Configure and authenticate

Open [Webhooks in the dashboard](https://platform.sarj.ai/webhooks) and set your receiver URL. It must accept `POST` with a JSON body and return `2xx` within **5 seconds**.

For authenticated deliveries:

1. Under **Authenticate deliveries**, choose **Add a credential** and select a stored credential.
2. Keep **Header Name** as `Authorization` and the scheme prefix as `Bearer`, or choose the header and prefix your receiver expects. An empty prefix sends the bare secret.
3. Use an **HTTPS** URL; credentials cannot be configured with HTTP.
4. Save the webhook and use its test control to verify delivery.

Sarj reads the selected credential for every delivery, so credential updates apply to subsequent sends. If that credential is unavailable, Sarj records the failure and sends nothing. Redirects are not followed; use your receiver's final URL.

> [!NOTE]
>
> This credential belongs to your receiver. It is separate from the Sarj API key used to call the platform. Webhook HMAC signatures are not currently available; validate the configured credential before accepting an event.

## Payload and schema

Every event contains `call_id` and `payload`. Read `payload.type` to distinguish a started-call payload (`complete`) from a not-completed outcome.

The generated [webhook reference](https://platform-docs.sarj.ai/api-reference/webhooks/receive-a-call-outcome.md) defines the payload. It describes your receiver, not an endpoint on the Sarj API.

### Started call (`type: "complete"`)

`complete` identifies the payload shape, not whether a human answered or the scenario succeeded. Inspect `payload.call_data.status` for the call's outcome. In particular, voicemail uses `type: "complete"` with `call_data.status: "voicemail"`; mid-call voicemail does not produce `type: "automation"`.

[Download complete JSON](https://platform-docs.sarj.ai/fixtures/webhooks/complete.json) · [Download voicemail JSON](https://platform-docs.sarj.ai/fixtures/webhooks/voicemail.json)

`call_started`, `call_data`, duration, transcript, report, and recording fields can be `null`. A missing duration does not turn voicemail into a failed dial. A missing report or recording does not mean webhook delivery failed; the event may be the final available outcome, so do not poll indefinitely waiting for those fields.

> [!TIP]
>
> Prefer `permanent_recording_url` when present: resolve it with your Sarj API key when you need a fresh recording download redirect. It is `null` when no recording exists or endpoint URLs are not enabled. Older payloads also carry the deprecated, expiring `recording_url`; keep that fallback during migration.

### Not-completed call

An attempt that ended before the call started has one of these `payload.type` values:

| `type` | Meaning |
| - | - |
| [`no_answer`](https://platform-docs.sarj.ai/fixtures/webhooks/no_answer.json) | Rang, no pickup |
| [`user_rejected`](https://platform-docs.sarj.ai/fixtures/webhooks/user_rejected.json) | Customer rejected the call; busy lines also report here |
| [`user_unavailable`](https://platform-docs.sarj.ai/fixtures/webhooks/user_unavailable.json) | Carrier returned unavailable, for example off or out of coverage |
| [`automation`](https://platform-docs.sarj.ai/fixtures/webhooks/automation.json) | Reserved schema value, not currently sent; voicemail uses `complete` |
| [`rejected_by_carrier`](https://platform-docs.sarj.ai/fixtures/webhooks/rejected_by_carrier.json) | The carrier refused the call |
| [`invalid_number`](https://platform-docs.sarj.ai/fixtures/webhooks/invalid_number.json) | The number could not be dialed |
| [`sip_trunk_failure`](https://platform-docs.sarj.ai/fixtures/webhooks/sip_trunk_failure.json) | Telephony trunk failure before ringing |
| [`cancelled`](https://platform-docs.sarj.ai/fixtures/webhooks/cancelled.json) | A scheduled call or pending retry was cancelled before dialing |
| [`expired`](https://platform-docs.sarj.ai/fixtures/webhooks/expired.json) | A scheduled call or pending retry expired before dialing |
| [`failed`](https://platform-docs.sarj.ai/fixtures/webhooks/failed.json) | Failure without a more specific dial outcome |

Each type above links to a downloadable fixture, including the reserved `automation` shape. Also test a [started call that failed](https://platform-docs.sarj.ai/fixtures/webhooks/started_failed.json): it still uses `type: "complete"`, with `call_data.status: "failed"`.

## Dial retries and delivery retries

Each dial has its own `call_id`. Correlate retries with `root_call_id` or the first attempt's ID, and deduplicate deliveries by individual `call_id` so later dials are not discarded.

Process attempts independently: delivery order across attempts is not guaranteed. Use `retry_attempt_number` when updating a group's latest outcome so a late event cannot replace a newer attempt's result.

The [retry fixture](https://platform-docs.sarj.ai/fixtures/webhooks/retry.json) is a second dial linked to the [no-answer fixture](https://platform-docs.sarj.ai/fixtures/webhooks/no_answer.json). Store both events. `next_retry_at` is a snapshot when the notification was built, not a promise that a future attempt will run; a later cancellation or expiry can change the booking.

Sarj makes up to **3 delivery attempts** for a notification, each with a **5-second request timeout**. A `4xx` other than `408` or `429` is a permanent rejection. An authenticated redirect is also permanent; no delivery follows redirects. Return `2xx` only after the event is stored durably. Return `5xx` when storage fails so a remaining delivery attempt can retry.

## Receive and acknowledge

This example verifies `Authorization: Bearer <receiver-secret>`, commits a durable inbox row, and then returns `204`. A unique `call_id` makes duplicate deliveries harmless. The synchronous handler runs in FastAPI's thread pool, and SQLite waits at most one second for a database lock.

Install FastAPI and Uvicorn, then save this as `receiver.py`:

```bash theme={null}
pip install fastapi uvicorn pydantic-settings
```

```python receiver.py theme={null}
from contextlib import closing
from http import HTTPStatus
from pathlib import Path
import secrets
import sqlite3
from typing import Annotated
from uuid import UUID

from fastapi import FastAPI, Header, HTTPException, Response
from pydantic import BaseModel, Field, JsonValue, SecretStr
from pydantic_settings import BaseSettings


class CallEvent(BaseModel):
    call_id: UUID
    payload: dict[str, JsonValue]


class ReceiverSettings(BaseSettings):
    secret: SecretStr = Field(alias="SARJ_WEBHOOK_SECRET", min_length=1)
    database: Path = Field(alias="SARJ_WEBHOOK_DB_PATH")


def create_app(*, secret: str, database: Path) -> FastAPI:
    if not secret:
        message = "Configure a non-empty webhook credential"
        raise ValueError(message)

    with closing(sqlite3.connect(database, timeout=1)) as connection, connection:
        connection.execute(
            "CREATE TABLE IF NOT EXISTS webhook_inbox (call_id TEXT PRIMARY KEY, body TEXT NOT NULL, processed_at TEXT)"
        )

    app = FastAPI()

    @app.post("/webhooks/sarj", status_code=HTTPStatus.NO_CONTENT)
    def receive(
        event: CallEvent,
        authorization: Annotated[str | None, Header()] = None,
    ) -> Response:
        if authorization is None or not secrets.compare_digest(authorization.encode(), f"Bearer {secret}".encode()):
            raise HTTPException(status_code=HTTPStatus.UNAUTHORIZED, detail="Invalid webhook credential")

        with closing(sqlite3.connect(database, timeout=1)) as connection, connection:
            connection.execute(
                "INSERT INTO webhook_inbox (call_id, body) VALUES (?, ?) ON CONFLICT(call_id) DO NOTHING",
                (str(event.call_id), event.model_dump_json()),
            )
        return Response(status_code=HTTPStatus.NO_CONTENT)

    return app


def configured_app() -> FastAPI:
    settings = ReceiverSettings.model_validate({})
    return create_app(
        secret=settings.secret.get_secret_value(),
        database=settings.database,
    )
```

Use a stored API key containing a secret your receiver owns for this example. Set `SARJ_WEBHOOK_SECRET` to that same secret, and set `SARJ_WEBHOOK_DB_PATH` to a database file on persistent storage. Start the receiver behind your HTTPS ingress:

```bash theme={null}
uvicorn receiver:configured_app --factory
```

Run a separate worker that reads unprocessed inbox rows, retries processing failures, and sets `processed_at` only after the business update commits. Keep processed rows long enough to deduplicate redeliveries. If processing calls another service, make that side effect idempotent using `call_id` as well.

The SQLite example is for one persistent host. For multiple replicas, use a shared transactional inbox with the same unique key; an in-memory queue, background task, or ephemeral file does not make an acknowledgment durable. Apply your application's access and retention controls to stored call data.

## Test and recover

Use the dashboard's webhook test control to check reachability and credential placement. It sends a synthetic `complete` payload with an all-zero call ID; it does not represent a real call. Keep that ID out of business side effects. Repeated tests share that ID and are duplicates to this inbox. The downloadable fixtures above cover every schema outcome without dialing anyone.

Verify that your receiver accepts an authorized fixture, rejects the wrong credential, acknowledges a duplicate without reprocessing it, and returns a failure when durable storage is unavailable. Then use a deliberate test call in your test environment to verify the full flow.

If delivery is exhausted or permanently rejected, Sarj records the per-call delivery state. Retrieve durable call details with [`GET /calls/{call_id}`](https://platform-docs.sarj.ai/api-reference/calls/fetch-sarjai-voice-call-details-by-call_id) to reconcile the outcome; do not assume another delivery will arrive automatically.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.