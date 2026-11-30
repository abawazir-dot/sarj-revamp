var STORY = {
  title: 'How Do You Test a Phone Call?',
  subtitle: 'We call ourselves every hour.',
  intro: {
    line: 'Follow Canary, the small program that checks a live voice service every hour. One tap moves the story on by one moment.',
    start: 'Start'
  },
  ui: {
    next: 'Continue',
    back: 'Back',
    menu: 'Menu',
    close: 'Close',
    again: 'Start again',
    soundOn: 'Sound: on',
    soundOff: 'Sound: off',
    restart: 'Restart from the beginning',
    chapters: 'Chapters',
    moving: 'Canary is on the move',
    flockLabel: 'Illustrated callers at the same time'
  },
  spots: {
    perch: { x: 111, y: 85 },
    street: { x: 372, y: 95 },
    roof: { x: 401, y: 65 },
    board: { x: 630, y: 69 },
    desk: { x: 736, y: 95 },
    post: { x: 761, y: 55 },
    platform: { x: 821, y: 61 },
    trunk: { x: 870, y: 65 },
    phone: { x: 966, y: 83 },
    room: { x: 1157, y: 69 },
    station: { x: 1350, y: 67 },
    dioramas: { x: 1508, y: 57 },
    tower: { x: 1741, y: 49 },
    loadSign: { x: 1950, y: 95 }
  },
  chapters: [
    {
      id: 'why',
      title: 'Why this bird exists',
      moments: [
        { id: 'night', at: 'perch', face: 'r', pose: 'sleep', focus: 110,
          caption: 'It is three in the morning. A Sarj voice agent is still answering calls, and nobody is watching it work.' },
        { id: 'meet', pose: 'alert', patch: { wake: { awake: true } },
          caption: 'So Sarj keeps a tester. Meet Canary: a small program that calls the live service on a schedule and reports what it finds.' },
        { id: 'neighbourhood', at: 'street', face: 'r', focus: 355, patch: { home: { walls: 1 } },
          caption: 'The Sarj platform is a neighbourhood of [[workspaces|workspace]]. Each customer’s agents, scenarios and phone numbers live behind their own walls.' },
        { id: 'home', at: 'roof', face: 'r', focus: 355, patch: { home: { entered: true } },
          caption: 'Canary has a [[workspace]] of its own. It holds the test scenarios and the settings that decide what each run does.' },
        { id: 'walls', face: 'front', patch: { home: { walls: 2 } },
          caption: 'A [[workspace]] is a boundary for ownership, not a place a call passes through. On the Sarj platform we call it an organization.' },
        { id: 'list', at: 'board', face: 'r', focus: 645, patch: { mission: { lit: ['inbound', 'outbound', 'batch', 'zoho'] } },
          caption: 'The workspace keeps four checks: an [[inbound]] call, an [[outbound]] call, a [[batch]] of one call, and a [[Zoho]] record update. One run does all four.' },
        { id: 'desk', at: 'desk', face: 'l', focus: 705,
          caption: 'Each check ends as one small piece of evidence, collected here at the inspection desk. Time to follow the first check.' }
      ]
    },
    {
      id: 'phone',
      title: 'Follow a telephone check',
      moments: [
        { id: 'junction', at: 'post', face: 'r', focus: 770, patch: { junction: { pick: 'phone' } },
          caption: 'Two routes leave the workspace. The first is the telephone route: the [[outbound]] check places a real call, over a real phone line, to a test number.' },
        { id: 'dial', at: 'platform', face: 'r', focus: 890, patch: { phone: { call: 'dialing' } },
          caption: 'Canary asks the Sarj platform to place the call, exactly the way a customer’s outbound call begins.' },
        { id: 'ring', at: 'trunk', face: 'r', focus: 890, patch: { phone: { call: 'ringing' } },
          caption: 'The call leaves through the telephone connection, called a [[trunk]], and out across the ordinary phone network. The test line rings.' },
        { id: 'answer', at: 'phone', face: 'l', focus: 890, patch: { phone: { call: 'answered' } },
          caption: 'The test line answers. It exists only to be called: it talks back for about ninety seconds, then hangs up.' },
        { id: 'poll', face: 'l', patch: { phone: { polling: true, seconds: 45 } },
          caption: 'Canary is not listening to the audio. Every few seconds it asks the platform for the [[call record|record]]: ringing, in progress, still waiting.' },
        { id: 'completed', face: 'l', patch: { phone: { call: 'completed', polling: false, seconds: 88 } },
          caption: 'The record says completed. Canary checks two things: the call really ended as completed, and it lasted longer than zero seconds.' },
        { id: 'pins', face: 'l', patch: { phone: { pins: true } },
          caption: 'When the run pinned a [[trunk]] and a from-number, Canary also checks the record shows that exact route was used, not some other line.' },
        { id: 'return', at: 'desk', face: 'l', focus: 705, patch: { evidence: { have: ['call'] } },
          caption: 'Canary carries the result back to the desk: one card, telephone call completed, with the reason attached whenever it fails.' },
        { id: 'claim', face: 'l', pose: 'alert', patch: { evidence: { open: 'call' } },
          caption: 'The card makes one narrow claim: a call can still leave Sarj and finish. It says nothing about what either side heard.' }
      ]
    },
    {
      id: 'direct',
      title: 'Follow a different route',
      moments: [
        { id: 'junction2', at: 'post', face: 'r', focus: 770, patch: { junction: { pick: 'direct' }, phone: { call: 'idle', seconds: 0, pins: false, polling: false }, evidence: { open: null } },
          caption: 'Back at the junction. The second route skips the telephone network completely: the [[inbound]] check goes straight to the agent.' },
        { id: 'join', at: 'room', face: 'r', focus: 1172, arc: 70, patch: { audio: { step: 'joining' } },
          caption: 'Canary plays a recorded caller and joins the agent’s [[audio room|room]] directly. No phone line, no trunk, no ringing.' },
        { id: 'silence', patch: { audio: { step: 'silence' } },
          caption: 'First, a deliberate pause. That quiet is the agent’s cue to deliver its opening line.' },
        { id: 'intro', patch: { audio: { step: 'intro' } },
          caption: 'The agent speaks. Canary sees a finished piece of [[transcript]] arrive from the other side of the room. That is signal one.' },
        { id: 'clip', face: 'l', patch: { audio: { step: 'hello' } },
          caption: 'A second later, Canary plays a short prerecorded clip, the way a caller would say hello and ask a question.' },
        { id: 'reply', face: 'r', patch: { audio: { step: 'reply' } },
          caption: 'Inside the agent, speech becomes text, a language model chooses the next line, and that line becomes speech again.' },
        { id: 'signal2', patch: { audio: { step: 'done' } },
          caption: 'Then a second piece of transcript arrives, inside the check’s time limit: the agent answered. Signal two. The check passes.' },
        { id: 'limit', face: 'front', patch: { audio: { note: true } },
          caption: 'That is the whole claim: the agent spoke, then answered. Not whether the words made sense, not how the audio sounded.' },
        { id: 'ask', face: 'l', patch: { audio: { step: 'ask', note: false }, crm: { state: 'calling' } },
          caption: 'One more scenario uses this same direct route. This recorded caller asks the agent to update a customer record in [[Zoho]].' },
        { id: 'over', face: 'r', patch: { audio: { step: 'done' }, crm: { state: 'ended' } },
          caption: 'The conversation ends normally. But Canary still has one more thing to check, and it is not in this room.' },
        { id: 'record', at: 'station', face: 'l', focus: 1316, patch: { crm: { state: 'polling' } },
          caption: 'The [[Zoho]] check is supposed to update a dedicated test record in Zoho CRM: a lead called Canary Tester.' },
        { id: 'fresh', face: 'l', patch: { crm: { state: 'fresh', times: true } },
          caption: 'Canary reads the [[Zoho]] record back. Its last-modified time is 09:09, after this run started at 09:07, allowing two minutes of clock drift.' },
        { id: 'passed', face: 'front', dance: 'zoho', patch: { crm: { verdict: true } },
          caption: 'Fresh enough: the update landed in Zoho. This proves the record changed after the call. It does not prove every field is correct.' }
      ]
    },
    {
      id: 'matter',
      title: 'Why the checks matter',
      moments: [
        { id: 'again', face: 'l', patch: { crm: { state: 'calling', blocked: true, times: false, verdict: false }, audio: { step: 'ask' } },
          caption: 'Now the same [[Zoho]] scenario again, with one difference: this time the update never reaches the record.' },
        { id: 'callok', patch: { crm: { state: 'ended' }, audio: { step: 'done' } },
          caption: 'From inside the call, nothing looks wrong. The agent spoke, the agent answered, the conversation finished normally.' },
        { id: 'stale', patch: { crm: { state: 'stale', times: true } },
          caption: 'Canary reads the Zoho record back. The last-modified time is still 14:02 yesterday. It predates this run.' },
        { id: 'failed', face: 'front', patch: { crm: { verdict: true } },
          caption: 'That missing update makes the check fail, even though the conversation was fine. This is the failure a happy transcript hides.' },
        { id: 'others', at: 'dioramas', face: 'front', focus: 1545, cut: true, patch: { fail: { kind: 'all', phase: 'failed' } },
          caption: 'Every check fails in its own words: a call that ends as failed, an agent that never answers inside the limit, a record that never moves.' },
        { id: 'compare', at: 'desk', face: 'l', focus: 705, cut: true, patch: { evidence: { have: ['call', 'record'], bad: ['record'], open: 'record' } },
          caption: 'At the desk the two outcomes are easy to tell apart. Fresh timestamp: passed. Stale timestamp: failed, with the reason written on the card.' },
        { id: 'alert', at: 'tower', face: 'l', focus: 1740, cut: true, patch: { watch: { runs: ['fail'], alert: 'failed', hour: 1 } },
          caption: 'A failed run writes one log line marked as a canary alert. The watchtower rings: an [[alert]] named IntegrationCanaryFailed reaches the engineers on duty.' },
        { id: 'nexthour', patch: { watch: { runs: ['fail', 'ok'], alert: null, hour: 2 } },
          caption: 'An hour later the next run passes. The bell goes quiet, and the row of hourly results grows by one green mark.' },
        { id: 'quiet', patch: { watch: { quiet: true, runs: ['fail', 'ok', 'none'], hour: 3 } },
          caption: 'Now imagine the runs simply stop arriving. No failure line is written, so the first alert has nothing to ring about.' },
        { id: 'dead', face: 'front', patch: { watch: { runs: ['fail', 'ok', 'none', 'none', 'none'], hour: 5, alert: 'dead' } },
          caption: 'After three hours without a fully successful run, a second alert fires: IntegrationCanaryDead. Silence means repeated failures, or a monitor that stopped.' }
      ]
    },
    {
      id: 'wider',
      title: 'The wider system',
      moments: [
        { id: 'fourcards', at: 'desk', face: 'l', focus: 705, cut: true, patch: { evidence: { have: ['response', 'call', 'route', 'batch', 'record'], bad: [], open: null, dim: [] }, watch: { alert: null, quiet: false } },
          caption: 'Back at the desk, the other checks have returned too: the [[inbound]] response, the [[outbound]] call with its pinned route, the [[batch]], and the [[Zoho]] record. Four cards, one report.' },
        { id: 'batch', patch: { evidence: { open: 'batch' } },
          caption: 'The [[batch]] check is the quiet one. It puts a single number in a list and passes when the platform works through it and that one call completes.' },
        { id: 'config', patch: { evidence: { open: null, dim: ['batch', 'record'] } },
          caption: 'Which checks run is a setting called [[CANARY_TAGS|tags]], not a rule in the code. A green run proves the checks that were switched on, nothing about the rest.' },
        { id: 'field', at: 'loadSign', face: 'r', focus: 1975, cut: true, patch: { flock: { count: 0, api: 1 } },
          caption: 'One bird asks whether the service works. [[Load testing|load]] asks how many callers it can hold at once, through a separate door: POST /v1/load/start.' },
        { id: 'flock', control: 'flock', patch: { flock: { count: 0, api: 2 } },
          caption: 'Raise the slider to release callers. The request names a target, a ramp and a plateau: callers join five a second by default, then hold the line.' },
        { id: 'empty', patch: { flock: { count: 0, api: 3 } },
          caption: 'Every caller is a [[task]] tagged with the run id, readable afterwards. This is never the hourly [[batch]] check, which calls one number once.' },
        { id: 'map', zoom: true, patch: { zoom: { on: true } },
          caption: 'Step back. A workspace with test scenarios, two routes, a desk of narrow claims, a record that must move, and a tower that listens for silence.' },
        { id: 'home2', at: 'perch', face: 'l', focus: 110, cut: true, pose: 'idle', patch: { zoom: { on: false }, wake: { dawn: 1 } },
          caption: 'Canary flies home. The next check runs at seven minutes past the hour, whether anyone is watching or not.' },
        { id: 'dawn', pose: 'sleep', patch: { wake: { awake: false } }, nextLabel: 'Start again',
          caption: 'Dawn over the night shift. Canary was built by the Sarj engineering team, who would rather be woken by a bird than by a customer.' }
      ]
    }
  ],
  terms: {
    workspace: { title: 'Workspace, called an organization', text: 'On the Sarj platform this is an organization. It owns agents, scenarios, numbers and settings. It is a boundary for ownership, not a network hop.' },
    inbound: { title: 'Inbound check', text: 'Case canary-inbound. A recorded caller joins the agent’s audio room directly and waits for the agent to speak, then to answer.' },
    outbound: { title: 'Outbound check', text: 'Case canary-outbound. The platform dials the configured test number over a telephone trunk and Canary polls the call record until it completes.' },
    batch: { title: 'Batch check', text: 'Case canary-batch. A one-number list goes through the platform’s batch machinery and must finish with that single call completed.' },
    Zoho: { title: 'Zoho CRM', text: 'The customer system this scenario writes to. Case canary-zoho updates a dedicated test lead and checks its Modified_Time afterwards.' },
    trunk: { title: 'Trunk', text: 'A SIP trunk: the configured connection between Sarj and a telephone carrier. A run can pin which trunk and from-number the call must use.' },
    record: { title: 'Call record', text: 'The platform’s record of a call: its status (ringing, in progress, completed, failed), its duration, and the trunk and number it used.' },
    room: { title: 'Audio room, a LiveKit room', text: 'The real-time audio session the agent sits in for every call. The inbound and Zoho checks join it directly, with no telephone leg.' },
    transcript: { title: 'Transcription signal', text: 'The platform’s text for what was said, marked final once it settles. Canary counts final segments from the agent. It does not judge their content.' },
    alert: { title: 'Alert policy', text: 'A Cloud Monitoring alert. IntegrationCanaryFailed matches a failure log line. IntegrationCanaryDead fires after three hours without a fully green run.' },
    tags: { title: 'CANARY_TAGS', text: 'The setting that lists which cases a run includes: inbound, outbound, batch, zoho. It is set per environment.' },
    load: { title: 'Load testing', text: 'POST /v1/load/start ramps to a target number of concurrent hold calls, each a task tagged with a run id. It is separate from the hourly checks.' },
    task: { title: 'Task', text: 'One unit of canary work stored in its database. GET /v1/tasks/{id} reads its outcome. A load run writes one task per caller.' }
  }
};

if (typeof window !== 'undefined') { window.STORY = STORY; }
if (typeof module !== 'undefined') module.exports = STORY;
