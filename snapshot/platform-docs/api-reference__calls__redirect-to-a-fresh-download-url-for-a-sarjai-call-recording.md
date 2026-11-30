> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Get a recording

> Redirect to a fresh recording download. API keys take precedence; invalid keys never fall back to tokens.



## OpenAPI

````yaml /api-reference/openapi.json get /calls/{call_id}/recording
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
  /calls/{call_id}/recording:
    get:
      tags:
        - Calls
      summary: Get a recording
      description: >-
        Redirect to a fresh recording download. API keys take precedence;
        invalid keys never fall back to tokens.
      operationId: getCallRecording
      parameters:
        - name: call_id
          in: path
          required: true
          schema:
            type: string
            description: Call id (UUID), as returned in the `id` field.
            title: Call Id
          description: Call id (UUID), as returned in the `id` field.
        - name: t
          in: query
          required: false
          schema:
            anyOf:
              - type: string
              - type: 'null'
            description: >-
              Call-scoped token for header-less clients. Prefer the header; URLs
              expose credentials.
            title: T
          description: >-
            Call-scoped token for header-less clients. Prefer the header; URLs
            expose credentials.
        - name: x-sarj-recording-token
          in: header
          required: false
          schema:
            anyOf:
              - type: string
              - type: 'null'
            description: Call-scoped token used when no API key is sent; overrides t.
            title: X-Sarj-Recording-Token
          description: Call-scoped token used when no API key is sent; overrides t.
      responses:
        '302':
          description: Redirect (Location header) to a short-lived recording download URL.
          headers:
            Location:
              description: Short-lived signed recording download URL.
              schema:
                type: string
                format: uri
          content: {}
        '401':
          description: >-
            Invalid API key, or (token path) a
            missing/invalid/expired/mismatched token.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '403':
          description: API key not associated with an organization.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '404':
          description: Call not found or recording unavailable.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '500':
          description: Unexpected server error with a request ID for support correlation.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
      security:
        - ApiKeyAuth: []
        - {}
components:
  schemas:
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