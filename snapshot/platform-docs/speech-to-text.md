> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Speech-to-Text

> Transcribe Arabic, English, and mixed-language calls with Sarj STT v2. Stream live audio, guide the spelling of names, or transcribe a recording.

Sarj STT v2 transcribes Arabic and English, including speakers who switch languages within a sentence. Use one connection for both languages. You can supply names and product terms to guide recognition, and a voice agent can request an early signal when the caller appears to have finished speaking.

| Use case | Interface | Access |
| - | - | - |
| Transcribe a live call | `wss://sarj-stt-v2.sarj.ai/stream` | STT API key |
| Transcribe a recording or generate subtitles | `POST /openai/v1/audio/transcriptions` with model `sarj-stt-v2` | Private v2 endpoint and STT API key |

## Stream a live call

Open the WebSocket with `Authorization: Bearer <STT_API_KEY>`. Send `{"sample_rate": 16000}` as a text frame and wait for the session acknowledgement. Then send mono, signed 16-bit little-endian PCM as binary frames. At 16 kHz, a 20 ms frame contains 640 bytes. If the source is a WAV file, send only its audio samples.

Each transcript has a `ResultId`. Replace the partial text for that ID as new results arrive, and save it when `IsPartial` becomes `false`.

```json theme={null}
{"Transcript":{"Results":[{"ResultId":"utterance-0","IsPartial":false,"Alternatives":[{"Transcript":"دفعت عن طريق تمارا"}]}]}}
```

The service normally finalizes after 600 ms of silence. Send `{"action":"end_utterance"}` to finalize the current utterance and keep listening. When the call ends, send `{"action":"end_stream"}` and read the remaining finals before closing.

## Guide recognition with keywords

Send a short list of terms relevant to the call in the **initial WebSocket message**. For example, a payment agent might supply the names of the providers it supports. Use the spelling you want in the transcript. Omit the list for ordinary bilingual transcription.

```json theme={null}
{"sample_rate": 16000, "keywords": ["تمارا", "Tabby", "STC Pay"]}
```

Keywords guide both partial and final transcripts. Use up to **15 distinct terms**, with at most **5 words and 50 characters per term**, and **240 prompt tokens** across the list. Use nonempty names and avoid duplicates, brackets, braces, angle brackets, and backslashes. If the list is invalid, the WebSocket continues with ordinary recognition. A file request returns HTTP 400.

## Detect the end of a caller’s turn

Add `"eou": true` to the initial WebSocket message. You can include keywords in the same message. When a pause suggests the caller has finished, the service may send an event like this:

```json theme={null}
{"Event": "EagerEndOfTurn", "ResultId": "utterance-0", "Transcript": "دفعت عن طريق تمارا", "SilenceMs": 300}
```

A voice agent can start drafting a reply on this event. Keep listening. If speech resumes, discard the draft. When the final transcript arrives, check it against the eager text before playing the reply. A final can also arrive without an eager event. Clients that only need captions can omit `eou`.

## Transcribe a recording

For integrations with private v2 access, set `SARJ_STT_V2_BASE_URL` to your provisioned HTTPS base URL ending in `/openai/v1`. Upload the recording as multipart form data. Each optional keyword uses its own `keywords[]` field.

```bash theme={null}
curl --fail-with-body "$SARJ_STT_V2_BASE_URL/audio/transcriptions" \
  -H "Authorization: Bearer $SARJ_STT_API_KEY" \
  -F "model=sarj-stt-v2" \
  -F "file=@call.wav" \
  -F "keywords[]=تمارا" \
  -F "keywords[]=Tabby"
```

```json theme={null}
{"text": "دفعت عن طريق تمارا", "usage": {"type": "duration", "seconds": 3}}
```

| File option | Supported values |
| - | - |
| Audio | WAV, MP3, MP4, M4A, FLAC, OGG, WebM, MPEG, MPGA. Up to 25 MiB and one hour per file. |
| Transcript | `response_format=json` (default) or `text`. |
| Timestamps and subtitles | `verbose_json` includes segment boundaries in seconds. Use `srt` or `vtt` for subtitles. |

V2 recognizes the language from the audio. You can omit `language` even for a bilingual recording. For partial results while a caller is speaking, use the WebSocket.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.