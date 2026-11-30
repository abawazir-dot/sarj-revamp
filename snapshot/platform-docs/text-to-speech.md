> ## Documentation Index
> Fetch the complete documentation index at: https://platform-docs.sarj.ai/llms.txt
> Use this file to discover all available pages before exploring further.

> ## Agent Instructions
> Use OpenAPI for fields and errors; the Python guide and PyPI for SDK capabilities and availability. Scenario IDs are dashboard UUIDs. Bound polling; reports may stay null. Reconcile ambiguous call creation before retrying. Docs MCP reads docs and accepts feedback; API MCP performs authenticated call actions.

# Text-to-Speech

> Hear Sarj voices in Saudi Najdi and English, clone a voice from your own recording, and generate or stream speech.

Sarj TTS v2 uses the existing model ID `sarj-tts`, TTS API key, and [speech endpoint](https://sarj-omni-tts.sarj.ai/docs).

## Voices and samples

| Saudi Najdi and English voices | Voice ID | How they sound |
| - | - | - |
| Abdullah | `ars_male` | Measured male voice with a slower English pace. Suits clear, step-by-step instructions. |
| Nourah | `nourah` | Conversational female voice with a brisk pace. Hear the laugh in her story about a quick coffee. |
| Fares | `ars_fares` | Male customer-support voice with an even pace in both languages. A good starting point for service conversations. |
| Ibrahim | `ars_ibrahim_studio_male` | Studio-recorded male voice with a measured delivery. Hear him narrate a short story about Riyadh. |

Hear five highlights from our speech-models article, plus Abdullah’s catalog sample.

## Generate speech

Send the complete text to `POST /v1/audio/speech`. To hear any of the four voices in English, keep its voice ID and set `"language": "en"`. Omit `speed` to use its tuned pace for that language.

```bash theme={null}
curl --fail-with-body https://sarj-omni-tts.sarj.ai/v1/audio/speech \
  -H "Authorization: Bearer $SARJ_TTS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "sarj-tts",
    "voice": "ars_male",
    "dialect": "najdi",
    "input": "يا مرحبا، كيف نقدر نساعدك اليوم؟",
    "response_format": "wav"
  }' \
  --output speech.wav
```

## Choose a language and voice

| For this request | Use |
| - | - |
| Saudi Najdi | A catalog voice and `"dialect": "najdi"`. |
| English | The same catalog voice and `"language": "en"`. |
| Saudi Arabic with English words | Write both scripts as spoken. Use `"dialect": "najdi"` when the surrounding sentence is Najdi. |
| MSA or another Arabic dialect | Clone a speaker who uses the target variety and set the matching `dialect`. |
| Urdu | Set `"language": "ur"`. The player includes a dedicated Urdu male example. |

**For Arabic varieties beyond Najdi, use your own reference recording.** The additional dialect presets in `GET /v1/voices` are synthetic voice designs. Their accents can vary. Curated default voices for more dialects are planned.

Accepted dialect labels include `msa`, `saudi`, `najdi`, `hijazi`, `gulf`, `egyptian`, `levantine`, `iraqi`, `yemeni`, `sudanese`, `moroccan`, `algerian`, `tunisian`, `libyan`, and `maghrebi`. For Arabic, the dialect alone is sufficient. An incompatible pair such as English and Egyptian returns HTTP 422.

## Voice cloning

Use a clean 6–12 second recording of one speaker you have permission to clone. If a particular accent matters, choose a speaker who naturally speaks that variety.

Save the recording as `reference.wav` and the new words you want spoken as `script.txt`. If you have an exact transcript of the recording, save it as `reference.txt` in its original language. Otherwise, omit the `ref_text` line below. Use UTF-8 for both text files.

```bash theme={null}
curl -fsS https://sarj-omni-tts.sarj.ai/v1/audio/speech/clone \
  -H "Authorization: Bearer $SARJ_TTS_API_KEY" \
  -F "ref_audio=@reference.wav" \
  -F 'ref_text=<reference.txt' \
  -F 'text=<script.txt' \
  -F 'response_format=wav' --output cloned.wav
```

To guide pronunciation, add a form field for the **output**. For example, use `-F 'language=en'` for English, `-F 'language=ur'` for Urdu, or an Arabic dialect such as `-F 'dialect=msa'` or `-F 'dialect=egyptian'`.

To reuse the same voice, register it once with `POST /v1/voices/profiles` using `profile_id`, `ref_audio`, and optionally `ref_text`. Then pass `"voice": "clone:my_voice"` to `POST /v1/audio/speech` for a profile named `my_voice`. Choose the output language or dialect on each synthesis request.

## Direct the delivery

Use `controls` for the whole utterance and square brackets for an event at a particular word boundary. Here is the request body for Nourah’s Saudi coffee story in the player.

```json theme={null}
{
  "model": "sarj-tts",
  "language": "ars",
  "dialect": "najdi",
  "response_format": "wav",
  "voice": "nourah",
  "input": "قلت بروح أجيب قهوة وأرجع، خمس دقايق وأكون عندكم. [laughter] قابلت أحد أعرفه، وراحت علينا ساعة وحنا نسولف. القهوة بردت، وأنا للحين أقول: خلاص، بقوم الحين!",
  "controls": {
    "delivery": "conversational"
  },
  "speed": 1.05,
  "t_shift": 0.1,
  "num_step": 24
}
```

Inline events include `[laughter]`, `[sigh]`, `[cry]`, `[cough]`, `[throat clear]`, `[yawn]`, and `[sneeze]`. For a whisper, set `"controls": {"delivery": "whisper"}`. For a happy delivery, use `"controls": {"emotion": "happy"}`. The effect varies by voice and phrase. List the current controls and dialects with your TTS key:

```bash theme={null}
curl -fsS https://sarj-omni-tts.sarj.ai/v1/capabilities \
  -H "Authorization: Bearer $SARJ_TTS_API_KEY" | jq '{dialects, controls, inline_events}'
```

## Preview what will be spoken

Send the same speech payload to `POST /v1/audio/speech/prepare` to inspect the text and settings before generating audio. Include the intended voice and language so voice-specific pronunciation rules and speaking rates apply.

```bash theme={null}
curl -fsS https://sarj-omni-tts.sarj.ai/v1/audio/speech/prepare \
  -H "Authorization: Bearer $SARJ_TTS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"voice":"nourah","language":"en","input":"Your balance is $12.50."}' \
  | jq '{normalized_text, speed: .generation.speed, synthesis_performed}'
```

```json theme={null}
{
  "normalized_text": "Your balance is twelve dollars and fifty cents.",
  "speed": 1.1,
  "synthesis_performed": false
}
```

The response also includes `model_text` and the text `chunks` planned for synthesis. Standard English processing expands supported numbers, currency amounts, dates and times. Use `"text_processing": "verbatim"` to bypass standard text normalization. Arabic text can include tashkeel on ambiguous words. Custom phoneme spans are disabled on the current production release.

## Stream audio for playback

**For low-latency playback, request `"response_format": "pcm"` and `"stream": true`.** Send the complete text once and start playing as audio arrives. The service emits each sentence chunk as it finishes. The audio is headerless 24 kHz mono signed 16-bit little-endian PCM. If your phone connection requires 8 kHz, resample before playback.

```bash theme={null}
curl --fail --silent --show-error --no-buffer \
  https://sarj-omni-tts.sarj.ai/v1/audio/speech \
  -H "Authorization: Bearer $SARJ_TTS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"voice":"ars_male","dialect":"najdi","input":"يا مرحبا. كيف أقدر أساعدك؟","stream":true,"response_format":"pcm"}' \
  | ffplay -loglevel error -nodisp -autoexit -f s16le -ar 24000 -ch_layout mono -i -
```

| Use case | Request settings | When audio is available |
| - | - | - |
| Live playback from the speech API | `"response_format": "pcm", "stream": true` | As each sentence chunk finishes. |
| Platform voice-agent integration | `"response_format": "pcm", "stream_format": "sse"` | After synthesis. The client reads base64 PCM from `speech.audio.delta` events through `speech.audio.done`. |
| Downloadable audio | `"response_format": "wav"` or `"mp3"`, with `stream` omitted | When the complete file is ready. |

### Time to first audio

| Direct PCM stream | Median | p95 |
| - | -: | -: |
| Short text | **99.5 ms** | 109.5 ms |
| Long text spanning multiple chunks | **225.9 ms** | 288.3 ms |

Measured on November 17, 2026, from the same region as the service. Each row covers 16 warm, low-load requests across four voices in Arabic and English at 16 generation steps. Timing starts before the HTTPS request and ends at the first nonzero PCM received by the client. Telephone playback and other stages of a platform call add their own latency.

## Generate a dialogue

Use `POST /v1/audio/script` for an ordered list of speaker turns. This example returns a single WAV. Set `"output_format": "multi_track"` for JSON with per-speaker audio tracks and segment timestamps.

```json theme={null}
{
  "response_format": "wav",
  "script": [
    {"speaker": "agent", "voice": "ars_male", "dialect": "najdi", "text": "حياك الله، متى يناسبك الموعد؟"},
    {"speaker": "caller", "voice": "nourah", "language": "en", "text": "Thursday morning works for me."}
  ]
}
```

## Request parameters

| Field | Values |
| - | - |
| `input` | Required text, up to 50,000 characters. |
| `model` | `sarj-tts` (default). |
| `voice` | A catalog ID, an owned clone, or `auto` (default). |
| `response_format` | `mp3` (default), `wav`, `opus`, `aac`, `flac`, or `pcm`. |
| `speed` | `0.25` to `4.0`. An explicit value, including `1.0`, overrides the voice’s tuned pace. |

> [accordion] Advanced generation settings
>
> | Parameter | Effect |
> | :- | :- |
> | `t_shift` | Changes the token-refinement schedule and can affect rhythm, prosody, and stability. Higher values do not necessarily mean more expression. Keep it above `0`; the maximum is `2`. |
> | `class_temperature` | Controls randomness in audio-token selection (`0` to `2`). Higher values add variation but can introduce artifacts; `0` uses greedy selection. |
> | `position_temperature` | Controls randomness in which token positions are refined next (`0` to `10`). It is separate from audio-token selection. |
> | `guidance_scale` | Conditioning strength (`0` to `10`). Increasing it is not a guarantee of better quality. |
> | `num_step` | Number of generation steps (`1` to `64`). Fewer steps can reduce quality; omit to retain the deployment default. |

See the [interactive API reference](https://sarj-omni-tts.sarj.ai/docs) or download the [OpenAPI schema](https://sarj-omni-tts.sarj.ai/openapi.json).


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.