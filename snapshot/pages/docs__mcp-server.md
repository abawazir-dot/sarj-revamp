# MCP Server - Sarj.ai

- URL: https://platform-docs.sarj.ai/mcp-server
- lang/dir: `en` / `ltr`
- Rendered height (desktop 1440px): 14885px
- Captured: 2026-11-30

## Meta

- **description**: Expose the Sarj.ai API as MCP tools for AI agents.
- **og:title**: MCP Server - Sarj.ai
- **og:description**: Expose the Sarj.ai API as MCP tools for AI agents.
- **og:image**: https://sarj-f8ecf0ca.mintlify.site/_mintlify/api/og/v2?division=Build&title=MCP+Server&description=Expose+the+Sarj.ai+API+as+MCP+tools+for+AI+agents.&theme=ca843b20b6eab22afd8be4a6&signature=de1ef031e0842519024c550985e90cf86f9ade50bfebd276985eda295e98864c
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
- `header` [button] **NavigationBuildMCP Server**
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
- `nav` Prerequisites
- `nav` How changes reach calls
- `nav` Secrets stay out of the model
- `nav` Pilot capabilities
- `nav` Available tools Calls Call history Scenarios Prompts and languages Personas Knowledge bases Integrations Connector actions Automated chat tests Feedback to Sarj
- `nav` Calls
- `nav` Call history
- `nav` Scenarios
- `nav` Prompts and languages
- `nav` Personas
- `nav` Knowledge bases
- `nav` Integrations
- `nav` Connector actions
- `nav` Automated chat tests
- `nav` Feedback to Sarj
- `nav` Errors
- `nav` Data handling

### MCP Server

- `header` [button] **Copy page**
`header` Expose the Sarj.ai API as MCP tools for AI agents.

- `header` [button] **Copy pageCopy page**
- [a] **MCP** → `https://modelcontextprotocol.io`
Server

Purpose

Authentication

https://platform-docs.sarj.ai/mcp

Search and read documentation

Public

https://platform-api.sarj.ai/api/v1/mcp

Calls, and pilot scenario, knowledge base and test tools

Your Sarj account

- [a] **published agent skill** → `/skill.md`

#### Prerequisites

- A Sarj.ai account: sign in at platform.sarj.ai
- An MCP-compatible client (Claude Code, Cursor, or any MCP SDK)
- For pilot tools: an organization in the MCP pilot and a key with the permissions listed below
Connect your MCP client

- [button] **Claude Code (sign-in)**
- [button] **Claude Code (API key)**
- [button] **Cursor / JSON config**
Authenticate

Method

Permissions of the key

Expires

Sign-in (OAuth)

The scopes the client requests and you approve

90 days after sign-in

Dashboard API key

The permissions you choose on the API keys page

- [a] **API keys page** → `https://platform.sarj.ai/api-keys`
A date you choose, within 365 days

Scope

Lets the agent

calls:read

View calls, transcripts and call analysis

calls:write

Start calls, and cancel or reschedule scheduled calls

scenarios:read

View scenarios, prompts, personas, tools, integrations, knowledge bases and chat test results

scenarios:write

Edit scenarios, tools and personas, draft prompts, edit knowledge base files and run chat tests

- [a] **dashboard key** → `https://platform.sarj.ai/api-keys`
Prompt your agent

- [button] **Trigger a call**
- [button] **Track status**
- [button] **Batch calls**
- [button] **Review calls (pilot)**
- [button] **Draft and test (pilot)**

#### How changes reach calls

- Prompts and languages are drafts. saveScenarioPrompt, addScenarioLanguage and removeScenarioLanguage save a draft. New calls keep the published prompt until a person publishes the draft in the dashboard. There is no publish tool.
- Settings change only on scenarios that are not live. Scenario settings, tools, quality flags, CRM updates and recording destinations are refused with 409 on a live scenario; make those changes in the dashboard. On other scenarios they apply to new calls at once. A persona cannot change while a live scenario uses it.
- Creating is always allowed. A new scenario starts active and not live. A new persona is not used until a scenario is set to use it.
- Knowledge base edits apply at once. A replace or restore affects every scenario that uses the knowledge base, live or not. Calls that start after it returns use the new text; a call already in progress may keep the earlier text.
- Configuration edits are checked against what you read. Tools that change an existing scenario, prompt, tool, persona or knowledge base file declare expected_updated_at: send the updated_at from your last read. If the item changed since, the write fails with 409: read it again and retry. cancelScheduledCall, rescheduleScheduledCall and cancelScenarioTestRun have no such check and take no expected_updated_at.

#### Secrets stay out of the model

- Tools refer to connections your organization already has, by id. Values that could be secrets read back as null: fixed header values other than Content-Type, Accept and Accept-Language, every fixed query value, an endpoint with a query string or a user name or password, keys, tokens and encrypted values. A tool that holds one is not editable through MCP and can change only in the dashboard, but deleteScenarioTool can still remove it. Writes that include such values are refused.
- A custom API tool sends credentials only by reference to a connection. saveScenarioTool keeps a credential only when the stored tool with the same name already sends that same credential to the same host, written out in the endpoint. A new credential, or a credential sent to another host, is refused with 422 and the dashboard link where a person adds it. createScenario refuses every credential.
- getScenario never includes credentials, headers, endpoints or the values custom API tools send. A private variable’s default reads as null. Setting one is refused with 422, and sending the variable back as read keeps the stored default; a person sets it in the dashboard. A variable is private when a custom API tool sends it anywhere (path, header, query or body), or when its name contains auth, key, token, secret, password, passwd, signature, session, cookie or bearer (any case).
- A connector action leaves out inputs whose fixed values could carry secrets: encrypted values, inputs sent in a header, query, path or cookie, and inputs with names like those above. See Connector actions.
- A person connects integrations and enters secrets in the dashboard, through the links listIntegrations returns.
- MCP results never include recording links.

#### Pilot capabilities

Capability

reads

Read scenarios, prompts, personas, knowledge bases, integrations, calls and chat test runs; cancel test runs

kb_writes

Replace knowledge base file content and restore earlier versions

prompt_writes

Save prompt drafts and add or remove languages as drafts

scenario_writes

Create scenarios and personas; change settings, tools, quality flags and personas

test_starts

Start automated chat tests


#### Available tools


##### Calls

Tool

Permission

Description

createCall

Place an outbound voice call (see POST /calls)

- [a] **POST /calls** → `/api-reference/calls/place-an-outbound-sarjai-voice-call`
getCall

Fetch call details by call_id (see GET /calls/)

- [a] **GET /calls/** → `/api-reference/calls/fetch-sarjai-voice-call-details-by-call_id`
cancelScheduledCall

Cancel a pending scheduled call or retry attempt

rescheduleScheduledCall

Move a pending scheduled call to another time


##### Call history

listCalls

List calls newest first. Filter by scenario, status and creation time (created_from inclusive, created_to exclusive). 20 per page by default, up to 100. Automated chat test calls are left out.

getCallTranscript

Read the caller and agent turns of a call, each with a UTC timestamp and offset_ms, its offset in milliseconds from the call start, when they are known. Returns the transcript corrected by post-call analysis when there is one, and the live transcript otherwise. Empty until the call ends.

getCallAnalysis

Read the data a call collected, its outcome, caller experience and quality flags. Fields stay null until post-call analysis finishes.

- A turn’s timestamp is null when no time was recorded for it, and in the corrected transcript also when the call has neither a recording start nor a started_at. Its offset_ms is null when timestamp is, or when the call has no started_at.
- Polling again does not fill in a null time. Times change only when the corrected transcript replaces the live one after post-call analysis.

##### Scenarios

listScenarios

List scenarios newest first, up to 100 per page.

getScenario

Read a scenario’s languages, prompts, greetings, personas, tools, knowledge bases, variables, success criteria, data extraction, retry schedule, time zone, quality flags, whether it is live, and updated_at.

getScenarioTools

Read every tool of a scenario with its settings, and whether each one can change here.

createScenario

Create a scenario with its languages, prompts, greetings, personas, variables, knowledge bases, success criteria, data extraction, retry schedule, time zone and tools. Personas default to the organization’s default for each language. Tools follow the saveScenarioTool rules, and custom API tools carry no credentials and no fixed query values. Fails with 409 if the name is taken.

updateScenario

Change greetings, personas, the default language, variables, knowledge base attachments, success criteria, data extraction, retry schedule, time zone, CRM updates or recording destinations. Omitted settings stay as they are. CRM updates (post_call_sync) replace every entry, connector actions included: send back the entries you read to keep them. Zoho entries and recording destinations need Zoho connected in the dashboard.

updateScenarioQualityFlags

Turn quality flag checks on or off and replace the flags calls are checked for. Flags left out are removed. Send expected_quality_flags, the quality_flags that getScenario returned; if the stored flags or the switch changed since, it fails with 409 scenario_changed.

saveScenarioTool

Add a tool, or replace the tool with that name. A custom API tool keeps only the credentials the stored tool already sends to the same host; see Secrets stay out of the model. Transfers use only your organization’s own numbers, picked with transfer_from_provisioned_number_id.

- [a] **Secrets stay out of the model** → `#secrets-stay-out-of-the-model`
deleteScenarioTool

Remove a tool.


##### Prompts and languages

getScenarioPrompt

Read the prompt new calls use for each language, the latest unpublished draft, languages the draft adds or removes, and updated_at.

saveScenarioPrompt

Save new prompt text for one language as a draft. The outcome is draft_saved, or unchanged when the text matched.

addScenarioLanguage

Add a language with its prompt, greeting and persona as a draft.

removeScenarioLanguage

Remove a language as a draft. The default language and the only language cannot be removed.


##### Personas

listPersonas

List personas with their voice, persona text and pronunciations.

listVoices

List the active voices a persona can use.

createPersona

Create a persona with a voice, persona text and pronunciations. Other settings come from the organization’s default persona in that language.

updatePersona

Change a persona’s text, pronunciations or voice. Refused while a live scenario uses the persona.


##### Knowledge bases

listKnowledgeBases

List knowledge bases.

getKnowledgeBase

Read a knowledge base and its files, without their content.

getKnowledgeBaseFileContent

Read a file’s current text and its updated_at.

searchKnowledgeBase

Find the records that contain a query, ignoring case and Arabic diacritics. A record is a block of text between blank lines, such as one spreadsheet row. Searches up to 20 files; complete is false when results were cut.

listKnowledgeBaseFileRevisions

List a file’s earlier versions, newest first, up to the latest 50.

replaceKnowledgeBaseFileContent

Replace a file’s text. The original upload is kept.

restoreKnowledgeBaseFileRevision

Publish an earlier version again.

- The content a write replaces is kept as a new revision, so a restore can undo it.
- Until the file is reindexed in the background, calls that search knowledge bases in that file’s language use keyword matching.
- Text over the knowledge base size limit is refused with knowledge_base_file_content_too_large.

##### Integrations

listIntegrations

List the connections and integrations your organization can use, without secrets, its connectors with their actions and inputs, and the dashboard links where a person sets up new ones.


##### Connector actions

- updateScenario replaces every CRM update entry, connector actions included. Send back the entries getScenario returned to keep them; an entry left out is removed.
- A new or changed connector action must use a connector, action and inputs that listIntegrations lists, and take credentials only from your organization’s connections and integrations. A fixed value for an input that could carry a secret is refused. These refusals answer 422; most messages include the dashboard link to use.
- getScenario names each action with hidden inputs in locked_connector_actions, with its connector, action and the inputs left out. Send it back unchanged to keep it as stored, hidden values included. Any other change fails with 409 connector_action_not_editable; make it in the dashboard.

##### Automated chat tests

startScenarioTestRun

Start a chat test with typed turns, checks, tool results to return and score.

rerunScenarioTestRun

Run an earlier test again with exactly its inputs, including the prompt version.

getScenarioTestRun

Read a run’s status and, when it finishes, each check with pass or fail and its evidence, the conversation, the mocked tool calls and the knowledge base searches.

listScenarioTestRuns

List a scenario’s runs, newest first.

cancelScenarioTestRun

Stop a queued or running run. A finished run is returned unchanged.

- The real agent answers each typed turn with the scenario’s current configuration. By default (version: draft) it tests the latest saved draft, so a change can be checked before anyone publishes it. version: live tests the published prompt. Without an unpublished draft, a draft test uses the published prompt. Real calls keep using the published prompt.
- Tests are typed chats only. They do not test speech recognition, voice or telephony quality.
- Tools, integrations and webhooks are replaced by mocks, so nothing external runs. A test call never sends webhooks, CRM updates or connector actions, never books a callback, gets no insight tagging, and stays out of customer metrics.
- score is on by default: the run’s call gets post-call analysis, with the data it collected, its outcome against the success criteria, caller experience and quality flags. Read it with getCallAnalysis once the analysis finishes. With score: false the call gets no analysis. A rerun keeps the setting.
- Checks: tool_called, reply_contains, reply_not_contains, knowledge_base_returned, conversation_ended and judge. A judge check is a model’s judgment of a rubric and names the judge model.
- A run has up to 20 turns, 20 checks and 300 seconds (120 by default). An organization can have 2 runs queued or running at once; another start fails with 409 scenario_test_concurrency_limit.
- A run’s call id is a plain UUID, like every call id, and works with getCall, getCallTranscript and getCallAnalysis. listCalls leaves test calls out.

##### Feedback to Sarj

sendFeedbackToSarj

None

Tell the Sarj team that the tools could not do what the user asked.

- An AI agent should send feedback when no tool can do the task (missing), a tool failed or returned something wrong (broken), a tool or its result was unclear (confusing), or the user suggests an improvement or asks it to send feedback (idea).
- It should send feedback at most once per task, never to log progress or to test the tool, and tell the user it sent it.
- The description says what the user wanted and what was missing in general terms, in up to 2,000 characters, with the tool’s name when there is one. It must leave out secrets, credentials, phone numbers, call transcripts and other customer data. Saudi phone numbers that slip through are masked to their last four digits before the feedback is stored.
- Any active dashboard or sign-in key of an organization can send feedback, with no capability or permission. A call-service key, or an expired or revoked key, is refused with 401. Each key can send 20 in any 24 hours; the next one fails with 409 feedback_limit_reached.
- Only Sarj’s team reads feedback. It does not reach your organization.

#### Errors

Status

Code

What to do

Tool error Unknown arguments: <names>

The tool does not declare those arguments, and nothing was sent. Retry with only the arguments in the tool’s input schema.

401

error.type is unauthorized

Sign in again, or use a key that is not expired or revoked.

403

scoped_api_key_required

The key was created before you could choose permissions. Create a new key.

api_key_scope_forbidden

The key lacks the tool’s permission. Create a key, or sign in again, with it.

organization_membership_required

The key’s owner needs the permission through their role in the organization. Ask an admin.

mcp_capability_disabled

The tool’s capability is off for your organization. Ask your Sarj contact.

mcp_pilot_user_required

During the pilot, only users Sarj enabled can use pilot tools. Ask your Sarj contact.

404

error.type is not_found, call_not_found or scenario_not_found

The resource does not exist in your organization. Check the ID.

409

scenario_live, persona_used_by_live_scenario

The scenario is live, or a live scenario uses the persona. Make the change in the dashboard.

scenario_changed, scenario_prompt_changed, persona_changed, knowledge_base_file_changed

It changed after you read it. Read it again and retry with the new updated_at, and for quality flags the new quality_flags.

scenario_language_changes_pending

Publish or discard the pending language changes in the dashboard.

tool_not_editable, private_variable_default, default_persona_missing, connector_action_not_editable

This change needs the dashboard. The hint after the code, when there is one, says what to do.

scenario_name_taken

Choose another name.

scenario_test_concurrency_limit

Wait for a run to finish, or cancel one.

feedback_limit_reached

The key already sent 20 feedback messages in the last 24 hours. Tell the user the feedback was not sent.

422

A field violation on body.tool, or body.tools.<n> for createScenario, that starts Add a credential, or send it to another host

The tool sends a credential the stored tool does not already send to that host. A person adds it in the dashboard, at the link in the message.

error.type is validation_error

Fix the request. error.field_violations names the field when there is one; a refusal such as knowledge_base_file_content_too_large has no field and its code is the message. Some messages include the dashboard link to use.

500

An unexpected error occurred. Please try again or contact support.

Internal details are never returned. Retry a read; before retrying a write, read the current state.


#### Data handling

- Transcripts and call analysis are your customers’ conversations. Treat what the agent reads, and where your client stores it, with the same care as the dashboard.
- MCP results contain no audio and no recording links. Use the dashboard or the REST API for recordings.
- Changes made through MCP are recorded as made by the user who owns the key.
- `nav` [a] **Python SDK** → `/python-sdk`
- `nav` [a] **AI SDK** → `/integrations/ai-sdk`
[textarea name= type=textarea placeholder="Ask a question" required=false]

- `footer` [a] **github** → `https://github.com/sarj-ai`
- `footer` [a] **website** → `https://platform.sarj.ai`
- `footer` [a] **Powered by This documentation is built and hosted on Mintlify, a developer documentation platform** → `https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=sarj-f8ecf0ca`
[textarea name= type=textarea placeholder="" required=false]


## Images

- `https://mintcdn.com/sarj-f8ecf0ca/TiRAj4sAdv0pRqOm/logo.png?fit=max&auto=format&n=TiRAj4sAdv0pRqOm&q=85&s=29e68a743e46c96399bfec8650b427c4` — alt: "light logo"
- `https://mintcdn.com/sarj-f8ecf0ca/vXqW4YBXZDlUGoiQ/logo-dark.png?fit=max&auto=format&n=vXqW4YBXZDlUGoiQ&q=85&s=ab4b910a580f0cc5fbea29db66c92c0d` — alt: "dark logo"
