# Text-to-Speech - Sarj.ai

- URL: https://platform-docs.sarj.ai/text-to-speech
- lang/dir: `en` / `ltr`
- Rendered height (desktop 1440px): 6793px
- Captured: 2026-11-30

## Meta

- **description**: Hear Sarj voices in Saudi Najdi and English, clone a voice from your own recording, and generate or stream speech.
- **og:title**: Text-to-Speech - Sarj.ai
- **og:description**: Hear Sarj voices in Saudi Najdi and English, clone a voice from your own recording, and generate or stream speech.
- **og:image**: https://sarj-f8ecf0ca.mintlify.site/_mintlify/api/og/v2?division=Documentation&title=Text-to-Speech&description=Hear+Sarj+voices+in+Saudi+Najdi+and+English%2C+clone+a+voice+from+your+own+recording%2C+and+generate+or+stream+speech.&theme=ca843b20b6eab22afd8be4a6&signature=d99404f8c1e8419e4a89792e9b3fd5c56457d4fb1e895f5a12b55841c6021a18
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
- `header` [button] **NavigationText-to-Speech**
- `header` [a] **Get started** → `/`
- `header` [a] **API Reference** → `/api-reference/overview`
- `header` [a] **Speech models** → `/speech-to-text`
- `nav` Speech-to-Text
- `nav` Text-to-Speech

#### On this page

- `nav` [button] **On this page**
- `nav` Voices and samples
- `nav` Generate speech
- `nav` Choose a language and voice
- `nav` Voice cloning
- `nav` Direct the delivery
- `nav` Preview what will be spoken
- `nav` Stream audio for playback Time to first audio
- `nav` Time to first audio
- `nav` Generate a dialogue
- `nav` Request parameters

### Text-to-Speech

- `header` [button] **Copy page**
`header` Hear Sarj voices in Saudi Najdi and English, clone a voice from your own recording, and generate or stream speech.

- `header` [button] **Copy pageCopy page**
- [a] **speech endpoint** → `https://sarj-omni-tts.sarj.ai/docs`

#### Voices and samples

Saudi Najdi and English voices

Voice ID

How they sound

Abdullah

ars_male

Measured male voice with a slower English pace. Suits clear, step-by-step instructions.

Nourah

nourah

Conversational female voice with a brisk pace. Hear the laugh in her story about a quick coffee.

Fares

ars_fares

Male customer-support voice with an even pace in both languages. A good starting point for service conversations.

Ibrahim

ars_ibrahim_studio_male

Studio-recorded male voice with a measured delivery. Hear him narrate a short story about Riyadh.

- [button] **Saudi Najdi**
- [button] **English**
- [button] **Urdu**
- [button] **Nourah · laughter**
- [button] **Fares · whisper**
- [button] **Ibrahim · Riyadh story**
- [button] **Abdullah · catalog sample**
قلت بروح أجيب قهوة وأرجع، خمس دقايق وأكون عندكم. [laughter] قابلت أحد أعرفه، وراحت علينا ساعة وحنا نسولف. القهوة بردت، وأنا للحين أقول: خلاص، بقوم الحين!

[input name= type=range placeholder="" required=false]


#### Generate speech


#### Choose a language and voice

For this request

Use

Saudi Najdi

A catalog voice and "dialect": "najdi".

English

The same catalog voice and "language": "en".

Saudi Arabic with English words

Write both scripts as spoken. Use "dialect": "najdi" when the surrounding sentence is Najdi.

MSA or another Arabic dialect

Clone a speaker who uses the target variety and set the matching dialect.

Urdu

Set "language": "ur". The player includes a dedicated Urdu male example.


#### Voice cloning


#### Direct the delivery


#### Preview what will be spoken


#### Stream audio for playback

Use case

Request settings

When audio is available

Live playback from the speech API

"response_format": "pcm", "stream": true

As each sentence chunk finishes.

Platform voice-agent integration

"response_format": "pcm", "stream_format": "sse"

After synthesis. The client reads base64 PCM from speech.audio.delta events through speech.audio.done.

Downloadable audio

"response_format": "wav" or "mp3", with stream omitted

When the complete file is ready.


##### Time to first audio

Direct PCM stream

Median

p95

Short text

99.5 ms

109.5 ms

Long text spanning multiple chunks

225.9 ms

288.3 ms


#### Generate a dialogue


#### Request parameters

Field

Values

input

Required text, up to 50,000 characters.

model

sarj-tts (default).

voice

A catalog ID, an owned clone, or auto (default).

response_format

mp3 (default), wav, opus, aac, flac, or pcm.

speed

0.25 to 4.0. An explicit value, including 1.0, overrides the voice’s tuned pace.

Advanced generation settings

Advanced generation settings

- [a] **interactive API reference** → `https://sarj-omni-tts.sarj.ai/docs`
- [a] **OpenAPI schema** → `https://sarj-omni-tts.sarj.ai/openapi.json`
- `nav` [a] **Speech-to-Text** → `/speech-to-text`
[textarea name= type=textarea placeholder="Ask a question" required=false]

- `footer` [a] **github** → `https://github.com/sarj-ai`
- `footer` [a] **website** → `https://platform.sarj.ai`
- `footer` [a] **Powered by This documentation is built and hosted on Mintlify, a developer documentation platform** → `https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=sarj-f8ecf0ca`
[textarea name= type=textarea placeholder="" required=false]


## Images

- `https://mintcdn.com/sarj-f8ecf0ca/TiRAj4sAdv0pRqOm/logo.png?fit=max&auto=format&n=TiRAj4sAdv0pRqOm&q=85&s=29e68a743e46c96399bfec8650b427c4` — alt: "light logo"
- `https://mintcdn.com/sarj-f8ecf0ca/vXqW4YBXZDlUGoiQ/logo-dark.png?fit=max&auto=format&n=vXqW4YBXZDlUGoiQ&q=85&s=ab4b910a580f0cc5fbea29db66c92c0d` — alt: "dark logo"
