> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Create a call

> Start or schedule an outbound call.



## OpenAPI

````yaml /api-reference/openapi.json post /calls
openapi: 3.1.0
info:
  title: Sarj.ai Developer API
  description: >
    Create calls, schedule retries, and retrieve outcomes.


    [Quickstart](https://platform-docs.sarj.ai/getting-started) ·

    [Authentication and
    errors](https://platform-docs.sarj.ai/api-reference/overview) ·

    [MCP guide](https://platform-docs.sarj.ai/mcp-server)
  license:
    name: Apache 2.0
    identifier: Apache-2.0
  version: 1.1.0
servers:
  - url: https://platform-api.sarj.ai/api/v1
    description: Production
security:
  - ApiKeyAuth: []
tags:
  - name: System
    description: Service health and status.
  - name: Calls
    description: Create outbound voice calls and retrieve call details and transcripts.
  - name: Call History
    description: List calls and read call transcripts with timestamps.
  - name: Schedule Configs
    description: Create and manage retry policies for scheduled outbound calls.
  - name: Scenarios
    description: Read scenario configuration.
  - name: Knowledge Bases
    description: Read and replace knowledge base content.
  - name: Scenario Tests
    description: >-
      Run automated chat tests against a scenario with mocked tools and read
      their results.
  - name: Scenario Prompts
    description: Read scenario prompts and save prompt drafts.
  - name: Integrations
    description: >-
      List the connections and integrations an organization can use, without
      secrets.
  - name: Scenario Tools
    description: Read and change a scenario's tools without values that could be secrets.
  - name: Personas
    description: Read, create and update personas, and read voices.
  - name: Pronunciation
    description: Read and change the pronunciation list every organization's calls use.
  - name: Feedback
    description: Send feedback about these tools to the Sarj team.
  - name: Webhooks
    description: Receive call outcomes at your configured endpoint.
externalDocs:
  description: Sarj.ai Documentation
  url: https://platform-docs.sarj.ai
paths:
  /calls:
    post:
      tags:
        - Calls
      summary: Create a call
      description: Start or schedule an outbound call.
      operationId: createCall
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CreateCallRequest'
      responses:
        '202':
          description: Call accepted. Use the returned ID to track its outcome.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ApiResponse_PublicCall_'
              example:
                data:
                  id: 8f9b2c1e-4a5d-4f6e-8b1a-2c3d4e5f6a7b
                  status: queued
                  phone_number: '+966512345678'
                  scenario_id: 550e8400-e29b-41d4-a716-446655440000
                  created_at: '2026-04-12T10:30:00Z'
                meta:
                  request_id: 550e8400-e29b-41d4-a716-446655440000
        '400':
          description: Outbound call failed.
          content:
            application/json:
              example:
                error:
                  type: outbound_call_failed
                  message: Outbound call could not be initiated.
                  reason: telephony_provider_unavailable
                meta:
                  request_id: 550e8400-e29b-41d4-a716-446655440000
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '401':
          description: Missing or invalid API key.
          content:
            application/json:
              example:
                error:
                  type: unauthorized
                  message: Authentication required.
                meta: {}
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '403':
          description: Forbidden — phone number blocked or scenario access denied.
          content:
            application/json:
              examples:
                phone_number_blocked:
                  summary: Phone number is blocked
                  value:
                    error:
                      type: phone_number_blocked
                      message: Phone number +966512345678 is blocked.
                      phone_number: '+966512345678'
                    meta:
                      request_id: 550e8400-e29b-41d4-a716-446655440000
                scenario_forbidden:
                  summary: Scenario belongs to a different organization
                  value:
                    error:
                      type: scenario_forbidden
                      message: >-
                        Access denied to scenario
                        550e8400-e29b-41d4-a716-446655440000.
                      scenario_id: 550e8400-e29b-41d4-a716-446655440000
                    meta:
                      request_id: 550e8400-e29b-41d4-a716-446655440000
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '404':
          description: >-
            Scenario not found, or the requested schedule_config_id does not
            exist.
          content:
            application/json:
              examples:
                scenario_not_found:
                  summary: Scenario does not exist
                  value:
                    error:
                      type: scenario_not_found
                      message: >-
                        Scenario 550e8400-e29b-41d4-a716-446655440000 was not
                        found.
                      scenario_id: 550e8400-e29b-41d4-a716-446655440000
                    meta:
                      request_id: 550e8400-e29b-41d4-a716-446655440000
                schedule_config_not_found:
                  summary: Requested schedule_config_id does not exist
                  value:
                    error:
                      type: schedule_config_not_found
                      message: >-
                        Schedule config 01890000-0000-7000-8000-000000000000 was
                        not found.
                      schedule_config_id: 01890000-0000-7000-8000-000000000000
                    meta:
                      request_id: 550e8400-e29b-41d4-a716-446655440000
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '409':
          description: The organization has no phone number that can place outbound calls.
          content:
            application/json:
              example:
                error:
                  type: conflict
                  code: no_outbound_number
                  message: >-
                    This organization has no phone number that can place
                    outbound calls
                meta:
                  request_id: 550e8400-e29b-41d4-a716-446655440000
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '422':
          description: Validation error.
          content:
            application/json:
              example:
                error:
                  type: validation_error
                  message: Request validation failed.
                  field_violations:
                    - field: body.phone_number
                      message: >-
                        Saudi numbers must drop the 0 after +966 (e.g.,
                        +966512345678, not +9660512345678)
                meta:
                  request_id: 550e8400-e29b-41d4-a716-446655440000
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '429':
          description: Call limit exceeded.
          content:
            application/json:
              example:
                error:
                  type: call_limit_exceeded
                  message: Call limit of 10 reached for phone number +966512345678.
                  phone_number: '+966512345678'
                  call_limit: 10
                meta:
                  request_id: 550e8400-e29b-41d4-a716-446655440000
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '500':
          description: Unexpected server error with a request ID for support correlation.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
      x-codeSamples:
        - label: Python (SDK)
          lang: Python
          source: >-
            import os

            from sarj_platform_sdk import SDK


            with SDK(api_key_auth=os.environ["SARJ_API_KEY"], timeout_ms=10_000)
            as sdk:
                res = sdk.calls.create_call(
                    phone_number=os.environ["TEST_PHONE_NUMBER"],
                    scenario_id=os.environ["SARJ_SCENARIO_ID"],
                    language="ar",
                )
                print(f"Call queued: {res.data.id}")
        - label: curl
          lang: bash
          source: >-
            curl --fail-with-body --max-time 10
            https://platform-api.sarj.ai/api/v1/calls \
              -H "Authorization: Bearer $SARJ_API_KEY" \
              -H "Content-Type: application/json" \
              -d '{
                "phone_number": "+966512345678",
                "scenario_id": "550e8400-e29b-41d4-a716-446655440000",
                "language": "ar"
              }'
        - label: Python (requests)
          lang: Python
          source: |-
            import os
            import requests

            response = requests.post(
                "https://platform-api.sarj.ai/api/v1/calls",
                headers={
                    "Authorization": f"Bearer {os.environ['SARJ_API_KEY']}",
                },
                json={
                    "phone_number": os.environ["TEST_PHONE_NUMBER"],
                    "scenario_id": os.environ["SARJ_SCENARIO_ID"],
                    "language": "ar",
                },
                timeout=10,
            )
            response.raise_for_status()
            call = response.json()["data"]
            print(f"Call queued: {call['id']}")
        - label: TypeScript
          lang: TypeScript
          source: >-
            const response = await
            fetch("https://platform-api.sarj.ai/api/v1/calls", {
              method: "POST",
              headers: {
                "Authorization": `Bearer ${process.env.SARJ_API_KEY}`,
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

            const { data: call } = await response.json();

            console.log(`Call queued: ${call.id}`);
components:
  schemas:
    CreateCallRequest:
      properties:
        phone_number:
          type: string
          title: Phone Number
          description: >-
            Phone number to call in E.164 format: + and the country code, with
            no national trunk 0 (for example +966512345678, not +9660512345678
            or 0966512345678). Undialable numbers are rejected with 422.
          examples:
            - '+966512345678'
        scenario_id:
          type: string
          minLength: 1
          title: Scenario Id
          description: Active scenario UUID from the dashboard.
          examples:
            - 550e8400-e29b-41d4-a716-446655440000
        variables:
          additionalProperties: true
          type: object
          title: Variables
          description: Template variables to inject into the scenario.
        language:
          $ref: '#/components/schemas/Language'
          description: Call language.
          default: ar
        scheduled_at:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Scheduled At
          description: >-
            Future dial time with timezone, 10 minutes to 30 days ahead. Omitted
            or null: dial now. Outside the scenario's calling window, the call
            waits for its next opening.
        schedule_config_id:
          anyOf:
            - type: string
            - type: 'null'
          title: Schedule Config Id
          description: >-
            Retry policy ID. Omitted: use the scenario's default policy, if
            configured.
          examples:
            - 01890000-0000-7000-8000-000000000000
      additionalProperties: false
      type: object
      required:
        - phone_number
        - scenario_id
      title: CreateCallRequest
    ApiResponse_PublicCall_:
      properties:
        data:
          $ref: '#/components/schemas/PublicCall'
        meta:
          $ref: '#/components/schemas/ResponseMeta'
      additionalProperties: false
      type: object
      required:
        - data
        - meta
      title: ApiResponse[PublicCall]
    ErrorResponse:
      properties:
        error:
          oneOf:
            - $ref: '#/components/schemas/ValidationErrorPayload'
            - $ref: '#/components/schemas/UnauthorizedPayload'
            - $ref: '#/components/schemas/ForbiddenPayload'
            - $ref: '#/components/schemas/NotFoundPayload'
            - $ref: '#/components/schemas/InternalErrorPayload'
            - $ref: '#/components/schemas/PhoneNumberBlockedPayload'
            - $ref: '#/components/schemas/CallLimitExceededPayload'
            - $ref: '#/components/schemas/OutboundCallFailedPayload'
            - $ref: '#/components/schemas/ScenarioNotFoundPayload'
            - $ref: '#/components/schemas/ScenarioForbiddenPayload'
            - $ref: '#/components/schemas/ScenarioInvalidConfigPayload'
            - $ref: '#/components/schemas/NoOrganizationPayload'
            - $ref: '#/components/schemas/CallNotFoundPayload'
            - $ref: '#/components/schemas/OauthInvalidRedirectUriPayload'
            - $ref: '#/components/schemas/InvalidScheduleTimePayload'
            - $ref: '#/components/schemas/ScheduleConfigNotFoundPayload'
            - $ref: '#/components/schemas/CallNotPendingPayload'
            - $ref: '#/components/schemas/ConflictPayload'
          title: Error
          discriminator:
            propertyName: type
            mapping:
              call_limit_exceeded: '#/components/schemas/CallLimitExceededPayload'
              call_not_found: '#/components/schemas/CallNotFoundPayload'
              call_not_pending: '#/components/schemas/CallNotPendingPayload'
              conflict: '#/components/schemas/ConflictPayload'
              forbidden: '#/components/schemas/ForbiddenPayload'
              internal_error: '#/components/schemas/InternalErrorPayload'
              invalid_schedule_time: '#/components/schemas/InvalidScheduleTimePayload'
              no_organization: '#/components/schemas/NoOrganizationPayload'
              not_found: '#/components/schemas/NotFoundPayload'
              oauth_invalid_redirect_uri: '#/components/schemas/OauthInvalidRedirectUriPayload'
              outbound_call_failed: '#/components/schemas/OutboundCallFailedPayload'
              phone_number_blocked: '#/components/schemas/PhoneNumberBlockedPayload'
              scenario_forbidden: '#/components/schemas/ScenarioForbiddenPayload'
              scenario_invalid_config: '#/components/schemas/ScenarioInvalidConfigPayload'
              scenario_not_found: '#/components/schemas/ScenarioNotFoundPayload'
              schedule_config_not_found: '#/components/schemas/ScheduleConfigNotFoundPayload'
              unauthorized: '#/components/schemas/UnauthorizedPayload'
              validation_error: '#/components/schemas/ValidationErrorPayload'
        meta:
          $ref: '#/components/schemas/ResponseMeta'
      additionalProperties: false
      type: object
      required:
        - error
        - meta
      title: ErrorResponse
      description: >-
        Public API error. Branch on `error.type`; SDKs preserve raw payloads for
        unknown variants.
    Language:
      type: string
      enum:
        - en
        - ar
        - ur
      title: Language
      description: Language codes in ISO 639-1
    PublicCall:
      properties:
        id:
          type: string
          title: Id
          description: Call ID.
          examples:
            - 550e8400-e29b-41d4-a716-446655440000
        status:
          $ref: '#/components/schemas/CallStatus'
          description: >-
            Call status. `scheduled` when the call waits for the scenario's
            calling window.
          examples:
            - queued
        phone_number:
          type: string
          title: Phone Number
          description: Destination phone number.
        scenario_id:
          type: string
          title: Scenario Id
          description: Call scenario ID.
        created_at:
          type: string
          format: date-time
          title: Created At
          description: Created at; booking time for scheduled calls.
        scheduled_at:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Scheduled At
          description: >-
            Booked dial time, including the opening a call waits for; null for
            calls dialing now.
        booking_outcome:
          anyOf:
            - type: string
              enum:
                - created
                - rescheduled_existing
                - kept_existing
            - type: 'null'
          title: Booking Outcome
          description: >-
            Set on 202 booking responses; null otherwise. `created` adds a
            booking. `rescheduled_existing` or `kept_existing` reuses a pending
            call for the same scenario and phone; use its returned ID and time.
      additionalProperties: false
      type: object
      required:
        - id
        - status
        - phone_number
        - scenario_id
        - created_at
      title: PublicCall
    ResponseMeta:
      properties:
        request_id:
          anyOf:
            - type: string
            - type: 'null'
          title: Request Id
          description: >-
            Opaque correlation ID, also in `X-Request-ID`. Reuses that request
            header when non-empty, otherwise generates an ID. If null, use the
            response header.
          examples:
            - 550e8400-e29b-41d4-a716-446655440000
      additionalProperties: false
      type: object
      title: ResponseMeta
      description: Request metadata.
    ValidationErrorPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: validation_error
          title: Type
          default: validation_error
        field_violations:
          items:
            $ref: '#/components/schemas/FieldViolation'
          type: array
          title: Field Violations
          description: Per-field validation details.
      additionalProperties: false
      type: object
      required:
        - message
        - field_violations
        - type
      title: ValidationErrorPayload
    UnauthorizedPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: unauthorized
          title: Type
          default: unauthorized
      additionalProperties: false
      type: object
      required:
        - message
        - type
      title: UnauthorizedPayload
    ForbiddenPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: forbidden
          title: Type
          default: forbidden
      additionalProperties: false
      type: object
      required:
        - message
        - type
      title: ForbiddenPayload
    NotFoundPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: not_found
          title: Type
          default: not_found
      additionalProperties: false
      type: object
      required:
        - message
        - type
      title: NotFoundPayload
    InternalErrorPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: internal_error
          title: Type
          default: internal_error
      additionalProperties: false
      type: object
      required:
        - message
        - type
      title: InternalErrorPayload
    PhoneNumberBlockedPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: phone_number_blocked
          title: Type
          default: phone_number_blocked
        phone_number:
          type: string
          title: Phone Number
          description: The phone number that is blocked.
      additionalProperties: false
      type: object
      required:
        - message
        - phone_number
        - type
      title: PhoneNumberBlockedPayload
    CallLimitExceededPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: call_limit_exceeded
          title: Type
          default: call_limit_exceeded
        phone_number:
          type: string
          title: Phone Number
          description: The phone number that hit the limit.
        call_limit:
          type: integer
          title: Call Limit
          description: The per-number call limit that was reached.
      additionalProperties: false
      type: object
      required:
        - message
        - phone_number
        - call_limit
        - type
      title: CallLimitExceededPayload
    OutboundCallFailedPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: outbound_call_failed
          title: Type
          default: outbound_call_failed
        reason:
          type: string
          title: Reason
          description: Call-service failure reason; for diagnostics.
      additionalProperties: false
      type: object
      required:
        - message
        - reason
        - type
      title: OutboundCallFailedPayload
    ScenarioNotFoundPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: scenario_not_found
          title: Type
          default: scenario_not_found
        scenario_id:
          type: string
          title: Scenario Id
      additionalProperties: false
      type: object
      required:
        - message
        - scenario_id
        - type
      title: ScenarioNotFoundPayload
    ScenarioForbiddenPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: scenario_forbidden
          title: Type
          default: scenario_forbidden
        scenario_id:
          type: string
          title: Scenario Id
      additionalProperties: false
      type: object
      required:
        - message
        - scenario_id
        - type
      title: ScenarioForbiddenPayload
    ScenarioInvalidConfigPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: scenario_invalid_config
          title: Type
          default: scenario_invalid_config
        scenario_id:
          type: string
          title: Scenario Id
      additionalProperties: false
      type: object
      required:
        - message
        - scenario_id
        - type
      title: ScenarioInvalidConfigPayload
    NoOrganizationPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: no_organization
          title: Type
          default: no_organization
      additionalProperties: false
      type: object
      required:
        - message
        - type
      title: NoOrganizationPayload
    CallNotFoundPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: call_not_found
          title: Type
          default: call_not_found
        call_id:
          type: string
          title: Call Id
      additionalProperties: false
      type: object
      required:
        - message
        - call_id
        - type
      title: CallNotFoundPayload
    OauthInvalidRedirectUriPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: oauth_invalid_redirect_uri
          title: Type
          default: oauth_invalid_redirect_uri
        redirect_uri:
          type: string
          title: Redirect Uri
      additionalProperties: false
      type: object
      required:
        - message
        - redirect_uri
        - type
      title: OauthInvalidRedirectUriPayload
    InvalidScheduleTimePayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: invalid_schedule_time
          title: Type
          default: invalid_schedule_time
      additionalProperties: false
      type: object
      required:
        - message
        - type
      title: InvalidScheduleTimePayload
    ScheduleConfigNotFoundPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: schedule_config_not_found
          title: Type
          default: schedule_config_not_found
        schedule_config_id:
          type: string
          title: Schedule Config Id
      additionalProperties: false
      type: object
      required:
        - message
        - schedule_config_id
        - type
      title: ScheduleConfigNotFoundPayload
    CallNotPendingPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: call_not_pending
          title: Type
          default: call_not_pending
        status:
          anyOf:
            - type: string
            - type: 'null'
          title: Status
      additionalProperties: false
      type: object
      required:
        - message
        - status
        - type
      title: CallNotPendingPayload
    ConflictPayload:
      properties:
        message:
          type: string
          title: Message
          description: For display; branch on `type`, not this text.
        type:
          type: string
          const: conflict
          title: Type
          default: conflict
        code:
          type: string
          title: Code
          description: >-
            Machine-readable reason for the conflict; `conflict` when none is
            given.
      additionalProperties: false
      type: object
      required:
        - message
        - code
        - type
      title: ConflictPayload
    CallStatus:
      type: string
      enum:
        - queued
        - in_progress
        - transferring
        - transferred
        - completed
        - timeout
        - user_rejected
        - max_duration_reached
        - failed
        - ringing
        - voicemail
        - dialing
        - cancelled
        - expired
        - scheduled
      title: CallStatus
    FieldViolation:
      properties:
        field:
          type: string
          title: Field
          description: Dot-separated invalid-field path.
          examples:
            - phone_number.country_code
        message:
          type: string
          title: Message
          description: Validation message.
          examples:
            - Must start with +
      additionalProperties: false
      type: object
      required:
        - field
        - message
      title: FieldViolation
  securitySchemes:
    ApiKeyAuth:
      type: http
      scheme: bearer
      description: API key from your Sarj.ai dashboard.

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.