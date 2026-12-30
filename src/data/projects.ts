export interface ProjectLink {
  label: string;
  url: string;
  kind: 'website' | 'github';
}

export interface ProjectVideo {
  /** Local MP4 under `public/assets/projects/`, encoded for the web (H.264, AAC, faststart). */
  src: string;
  /** Local JPEG frame shown before playback. */
  poster: string;
  title: string;
  /** What the film shows, for screen readers and search engines. */
  description: string;
  /** Length in whole seconds. */
  seconds: number;
  width: number;
  height: number;
  /** Date the film was rendered, in `YYYY-MM-DD` format. */
  uploadDate: string;
}

export interface Project {
  slug: string;
  name: string;
  /** One short sentence, shown on the index and under the title. */
  summary: string;
  role: string;
  period: string;
  year: string;
  status: string;
  /**
   * `flagship`: a highlight on the home page. Keep to three.
   * `selected`: other work worth a founder's time.
   * `earlier`: retired, contract, or practice work, listed by name only.
   */
  tier: 'flagship' | 'selected' | 'earlier';
  /** The outcome in one line, shown on the index. Flagships need one. */
  result?: string;
  /** Up to three headline numbers. Each must be checkable or stated as Ashish's own count. */
  metrics?: Array<{ value: string; label: string }>;
  /** Key of a glyph in `ProjectMark`, used when there is no `image`. */
  mark?: string;
  image?: string;
  imageClass?: string;
  /** The home tile, 16:10: one part of the product, large enough to read at 320px wide. Flagships need one. */
  cover?: { src: string; alt: string; width: number; height: number };
  /** A few words beside the name on the home tile: a number or where the product stands. Flagships need one. */
  stat?: string;
  /** A capture of the product, shown on its page. The caption says where it comes from. */
  shot?: { src: string; alt: string; caption: string; width: number; height: number };
  /** One short paragraph: the problem and what the project does about it. */
  overview: string;
  /** What Ashish made himself. */
  built: string;
  /** Existing work it stands on. Required whenever there is any. */
  foundation?: string;
  /** Connected pieces of one system, in order. */
  parts?: Array<{ name: string; detail: string; note?: string; url?: string }>;
  /** Engineering choices and the reason for each. */
  decisions?: Array<{ title: string; text: string }>;
  /** What it does not do, or where it stands now. */
  limits?: string;
  stack: string[];
  /** Only list destinations that are public and live. */
  links: ProjectLink[];
  /** Optional long-form research note on this site. */
  researchSlug?: string;
  /** A real product film, shown on the project page. */
  video?: ProjectVideo;
  /** Share card for the project page: a local 1200×630 PNG. */
  socialImage?: { src: string; alt: string };
}

const repo = (name: string, label = 'GitHub'): ProjectLink => ({ label, url: `https://github.com/ashish200729/${name}`, kind: 'github' });

/** In display order within each tier. */
export const PROJECTS: Project[] = [
  {
    slug: 'orbit-editor',
    name: 'Orbit Editor',
    summary: 'An open-source AI code editor whose agents can run on your own server.',
    role: 'Creator & lead engineer',
    period: 'Jan 2026 – Present',
    year: '2026',
    status: 'Public beta',
    tier: 'flagship',
    result: '2,000+ downloads across 16 public releases, and agents that keep working after you close the editor.',
    metrics: [
      { value: '2,000+', label: 'Downloads' },
      { value: '68', label: 'GitHub stars, Dec 2026' },
      { value: '16', label: 'Public releases since July 2026' },
    ],
    image: '/assets/orbit-logo.png',
    shot: {
      src: '/assets/projects/orbit-editor/plan-mode.webp',
      alt: 'Orbit Editor in Plan mode. A written plan for faster indexing is open in the editor, and the agent that wrote it sits beside it, waiting for approval.',
      caption: 'Plan mode, from the demo on Orbit’s website: the agent reads the code, writes a plan, and waits for you to press Build.',
      width: 1920,
      height: 1200,
    },
    cover: {
      src: '/assets/projects/orbit-editor/tile.webp',
      alt: 'Orbit’s agent panel reading files to plan a faster indexing pipeline.',
      width: 1200,
      height: 750,
    },
    stat: '2,000+ downloads',
    overview:
      'AI editors usually tie you to one vendor’s models, and their background agents run on that vendor’s cloud. Orbit lets you bring any provider or a local model, and hand long tasks to a machine you control.',
    built:
      'Subagents, Plan mode, semantic code search, the Agents window, the built-in browser tools, signed updates, and the self-hosted runner.',
    foundation: 'A fork of Void, which is itself a fork of VS Code. They provide the editor and the first version of the AI sidebar.',
    parts: [
      { name: 'Orbit Editor', detail: 'The desktop app. You write a task, watch it run, and approve sensitive steps.', url: 'https://github.com/ashish200729/orbiteditor' },
      { name: 'Orbit Runner', detail: 'A daemon on your own machine or server. It owns the whole agent loop: model calls, tools, and the final branch, pull request, or patch.', note: 'Node.js, 239 tests', url: 'https://github.com/ashish200729/orbit-editor-runner' },
      { name: 'Task container', detail: 'One locked-down Docker container per task, holding a fresh clone of the repository.' },
      { name: 'Hosted backend', detail: 'Sign-in, credits, and a metered model gateway, built with NestJS and PostgreSQL. I shipped it in v0.4 and removed it in v0.5.4, when Orbit became fully local.', note: 'Retired Oct 2026' },
    ],
    decisions: [
      { title: 'The agent has to outlive the editor', text: 'The runner owns the loop and numbers every event. When the editor reconnects, it replays from the last event it acknowledged, so a closed laptop doesn’t lose the task.' },
      { title: 'Keys never travel with a task', text: 'Provider keys are encrypted on the runner with AES-256-GCM. A task carries only a provider and model ID, and secrets are redacted before an event is stored.' },
      { title: 'Treat the task container as hostile', text: 'Tasks run as a non-root user with dropped capabilities, a read-only root filesystem, no Docker socket, and no network by default. Git hooks from the repository never run on the host.' },
      { title: 'Enforce permissions in code, not in the prompt', text: 'A read-only subagent can’t edit files because the tool policy refuses the call, whatever the model decides.' },
    ],
    limits:
      'The runner is meant for one operator, not hostile tenants sharing a machine. It works with GitHub and GitLab over HTTPS. The latest release covers macOS and Linux; Windows installers stop at v0.5.3.',
    stack: ['TypeScript', 'Electron', 'React', 'Node.js', 'Docker', 'SQLite', 'MCP'],
    links: [{ label: 'Website', url: 'https://www.orbiteditorai.com', kind: 'website' }, repo('orbiteditor', 'Editor source'), repo('orbit-editor-runner', 'Runner source')],
  },
  {
    slug: 'musterbot',
    name: 'MusterBot',
    summary: 'A desktop app that runs a team of AI agents on your own machine.',
    role: 'Creator & engineer',
    period: 'Dec 2026 – Present',
    year: '2026',
    status: 'Private beta, open waitlist',
    tier: 'flagship',
    result: 'Claude Code, Codex, and Gemini CLI behind one event model, with access limits the OS enforces.',
    mark: 'musterbot',
    cover: {
      src: '/assets/projects/musterbot/tile.webp',
      alt: 'MusterBot’s sidebar, where bots named Juno, Bolt, and Scout each report what they are doing.',
      width: 1200,
      height: 750,
    },
    stat: 'Private beta',
    overview:
      'An alternative to Grok Bot that uses the Claude, ChatGPT, or Gemini plan you already pay for. Each bot has one job, its own folder, and a memory. Everything lives in one SQLite file, and the same server can run without a screen on a VPS.',
    built: 'All of it: the desktop app, the agent server, the engine adapters, scheduling, and the plugin system.',
    foundation: 'The agents themselves are Claude Code, Codex, and Gemini CLI, running under your own sign-in.',
    decisions: [
      { title: 'The event log is the source of truth', text: 'Every message and engine event is appended once. One pure function turns events into what you see, and both the server and the interface use it, so they can’t disagree. A test rebuilds the database from the log and checks for identical rows.' },
      { title: 'One vocabulary for three engines', text: 'Each CLI streams its own format. Adapters translate them into the same six events, so a bot can switch engines mid-conversation and keep its history.' },
      { title: 'Let the sandbox say no', text: 'Each bot has one of three access levels, held by the engine’s own sandbox and tool rules. If a working sandbox isn’t available, the terminal is switched off.' },
      { title: 'Never retry after a crash', text: 'An interrupted turn may already have changed files. On restart it is marked interrupted and explained, not silently run again.' },
    ],
    limits: 'Builds go out through a waitlist and the source is private.',
    stack: ['TypeScript', 'Electron', 'React', 'Hono', 'SQLite', 'Claude Agent SDK', 'MCP'],
    links: [{ label: 'musterbot.xyz', url: 'https://www.musterbot.xyz', kind: 'website' }],
    video: {
      src: '/assets/projects/musterbot/launch.mp4',
      poster: '/assets/projects/musterbot/launch-poster.jpg',
      title: 'MusterBot launch film',
      description:
        'A 43-second launch film with an original score and no narration, drawn in pixel art. On-screen text: your own team of ai bots. Text a bot what you need. A whole team, working at once. One bot, one job. It only goes as far as you let it. Every bot has a memory. Ask once and it becomes a routine. Close the laptop: on your own server, they keep going. Bring the AI you already pay for, and 45 apps to plug in. Free, no account, runs on your computer. It ends on the MusterBot logo, “meet your first bot.”, and “free for mac, windows and linux”. The bots, chats, and tasks shown are illustrative.',
      seconds: 43,
      width: 1920,
      height: 1080,
      uploadDate: '2026-12-09',
    },
    socialImage: {
      src: '/assets/projects/musterbot/social.png',
      alt: 'The word musterbot in pixel type over a desert at sunset, with six pixel bot characters below.',
    },
  },
  {
    slug: 'ventmark',
    name: 'Ventmark',
    summary: 'A free startup directory where every number says where it came from.',
    role: 'Creator & engineer',
    period: 'Oct 2026 – Present',
    year: '2026',
    status: 'Live',
    tier: 'flagship',
    result: '130+ startups from 25 countries and regions listed within ten weeks of launch.',
    metrics: [
      { value: '130+', label: 'Startups listed, Dec 2026' },
      { value: '25', label: 'Countries and regions' },
      { value: '4', label: 'Ways to prove a domain is yours' },
    ],
    mark: 'ventmark',
    cover: {
      src: '/assets/projects/ventmark/tile.webp',
      alt: 'Orbit Editor’s listing on Ventmark, with buttons to save, share, or visit it.',
      width: 1200,
      height: 750,
    },
    stat: '130+ startups',
    overview:
      'Startup directories are full of claims nobody checked. On Ventmark, publishing requires proof that you control the startup’s domain. Numbers a founder types in are labelled self-reported, and only read-only payment data earns a verified badge.',
    built: 'All of it: the product, design, web app, API, admin console, domain and revenue verification, billing, and the launch film.',
    decisions: [
      { title: 'Verify the domain, not the person', text: 'An email code, a meta tag, a hosted file, or a DNS record each prove control of the site. The page says exactly that and nothing more.' },
      { title: 'Fetching strangers’ URLs is an attack surface', text: 'The checker is HTTPS only, resolves the host once, refuses private addresses, and connects to that pinned address. Redirects, response size, and time are all capped.' },
      { title: 'Never call a payment total MRR', text: 'Subscriptions and one-off payments are shown separately, and a verified figure stops counting as current after 24 hours without a refresh.' },
      { title: 'Readable by machines', text: 'Every listing has a plain Markdown version, and llms.txt explains how to read the numbers.' },
    ],
    limits: 'Listings are published without a review, so being listed isn’t an endorsement. The source is private.',
    stack: ['TypeScript', 'Next.js', 'NestJS', 'PostgreSQL', 'Drizzle', 'Supabase'],
    links: [{ label: 'useventmark.com', url: 'https://useventmark.com', kind: 'website' }, { label: 'Live listing count', url: 'https://useventmark.com/stats', kind: 'website' }],
    video: {
      src: '/assets/projects/ventmark/launch.mp4',
      poster: '/assets/projects/ventmark/launch-poster.jpg',
      title: 'Ventmark launch film',
      description:
        'A 35-second launch film with an original score and no narration. On-screen text: Introducing Ventmark. You built something great. Now it needs to be found. List your startup. Free: add the basics, verify your domain, publish instantly. Get discovered. Every number says where it came from. Ready to sell? It ends on the Ventmark logo, “List your startup. Free.”, and useventmark.com. The startup and figures shown are illustrative.',
      seconds: 35,
      width: 1920,
      height: 1080,
      uploadDate: '2026-10-23',
    },
    socialImage: {
      src: '/assets/projects/ventmark/social.png',
      alt: 'Ventmark logo above “List your startup. Free.” and useventmark.com.',
    },
  },
  {
    slug: 'dolphin',
    name: 'Dolphin',
    summary: 'A personal agent for India that you can type to or call, in ten Indian languages and English.',
    role: 'Co-creator & engineer',
    period: 'Dec 2026',
    year: '2026',
    status: 'Live',
    tier: 'selected',
    result: 'It answers a call in about 1.2 seconds, works in seven connected apps, and by default asks before it changes anything.',
    metrics: [
      { value: '10', label: 'Indian languages, by voice and in writing' },
      { value: '1.2 s', label: 'Typical pause before it answers on a call' },
      { value: '7', label: 'Connected apps, from Gmail to GitHub' },
    ],
    mark: 'dolphin',
    overview:
      'Most assistants expect English and stop at advice. Dolphin answers in the language and script you use, Hinglish included, and then does the work: it searches, reads files, remembers, reminds you, and acts in Gmail, Calendar, Drive, Docs, Sheets, GitHub, and LinkedIn.',
    built:
      'The agent runtime, voice calls, dictation, background work, approvals, file reading, and the chat and landing page. My teammate Haseeth Vardhan built sign-in, the first versions of memory and the app connections, and the Android release. We made it as team DayOne for the Sarvam Year-End Hackathon.',
    foundation:
      'Sarvam AI’s models hear, think, speak, and read scans. Exa searches the web, and Composio connects the apps.',
    parts: [
      { name: 'App', detail: 'One Expo codebase for the web and Android. It holds a single chat, and a call is part of that chat.' },
      { name: 'Voice call', detail: 'Saaras writes down speech as it arrives, Sarvam 105B answers, and Bulbul speaks each sentence while the next is being written.' },
      { name: 'Agent', detail: 'One runtime behind the chat, calls, and background work. It retries when a model drops out, resumes where it stopped, and ends at set limits.' },
      { name: 'Memory', detail: 'Facts, rules, past conversations, and reminders in PostgreSQL. You can read and delete them.' },
    ],
    decisions: [
      { title: 'Go quiet first, decide after', text: 'Any sound from the caller pauses Dolphin’s voice. Real words drop the rest of the answer; a cough or a “haan” lets it carry on.' },
      { title: 'What you approve is what happens', text: 'Reading is free, but a change waits on a card unless you’ve chosen to always allow that kind. The server stores the exact call behind that card, so the answer can come after a restart or from another device.' },
      { title: 'A mail can’t plant a memory', text: 'After Dolphin reads something a stranger wrote, a yes-or-no model checks whether you asked for the save or delete. It writes no text, so there is nothing to talk it into. In our 50 test questions about mails and memories it got none wrong and passed the unsure ones to the larger model.' },
      { title: 'Never do it twice', text: 'The start of an action is saved before it runs. If the server dies halfway, Dolphin says it doesn’t know whether it finished instead of sending the mail again.' },
    ],
    limits:
      'It can’t pay for anything or use your contacts, SMS, or WhatsApp. It needs a connection and an account, and what you say and write goes to Sarvam to be answered. There is no iPhone release yet. The language and safety checks are our own.',
    stack: ['TypeScript', 'React Native', 'Expo', 'NestJS', 'PostgreSQL', 'Prisma', 'Sarvam AI'],
    links: [{ label: 'usedolphin.app', url: 'https://usedolphin.app', kind: 'website' }, repo('dolphin')],
    video: {
      src: '/assets/projects/dolphin/demo.mp4',
      poster: '/assets/projects/dolphin/demo-poster.jpg',
      title: 'One uncut call with Dolphin',
      description:
        'A 15-second demo of one uncut call in the real app, captioned on screen. Dolphin says: Hi! How’s your day been? The caller answers in Hinglish: It’s Mummy’s birthday! Send a two-line wish in Marathi to the chat. Thanks, bye! The wish appears in the chat in Marathi while the call is still going, and Dolphin says: It’s in the chat. Okay, bye! It ends on “Said in Hinglish. Written in Marathi.” Labels show which Sarvam model is hearing, thinking, or speaking. The caller is a synthetic voice.',
      seconds: 15,
      width: 1920,
      height: 1080,
      uploadDate: '2026-12-27',
    },
    socialImage: {
      src: '/assets/projects/dolphin/social.png',
      alt: '“Hand over the task. Get back the work.” beside the Dolphin app on a phone, above a sea made of tasks in several languages.',
    },
  },
  {
    slug: 'stratum',
    name: 'Stratum',
    summary: 'A Rust vector database that estimates when it is safe to stop searching.',
    role: 'Author & engineer',
    period: 'Dec 2026',
    year: '2026',
    status: 'Research, with a working paper',
    tier: 'selected',
    result: 'Raised filtered recall@10 from 77.62% to 98.66% while cutting p95 latency nearly in half.',
    metrics: [
      { value: '98.66%', label: 'Recall@10 on held-out filters, up from 77.62%' },
      { value: '0.786 ms', label: 'p95 on one million vectors, one thread' },
      { value: '149 MB', label: 'Peak memory while serving them' },
    ],
    mark: 'stratum',
    overview:
      'My first version returned ten valid results and still missed more than a fifth of the right ones. It stopped as soon as enough vectors passed the filter, whether or not the nearest ones had been reached. Stratum’s planner now estimates what it would miss before it stops.',
    built: 'All of it: the index, the query planner, the 8-bit NEON scoring kernel, durable storage, and the benchmark harness.',
    foundation: 'It implements published ideas (inverted-file indexes and scalar quantization). FAISS and hnswlib are used only for comparison.',
    decisions: [
      { title: 'Measure the miss before fixing it', text: 'I kept scoring exact and changed only how many lists were searched. That showed the loss came from lists never visited, which no amount of rescoring could recover.' },
      { title: 'Let the filter choose the plan', text: 'The planner counts eligible rows in each list, then compares the cost of an exact scan with the cost of searching wider. When the local evidence is thin, it scans exactly.' },
      { title: 'Freeze the planner, then test', text: 'The headline numbers come from queries generated after the design was fixed, and a separate Python implementation checked the ordering.' },
      { title: 'Report where it loses', text: 'At similar recall, FAISS HNSW answers in 0.229 ms against Stratum’s 0.786 ms. Stratum’s advantage is memory: 149 MB against 699 MB.' },
    ],
    limits: 'Measured on one laptop (Apple M4) and not peer reviewed. On 190 of 3,096 held-out cases, balanced search still fell below 95% recall. The source is private; the per-query records are public.',
    stack: ['Rust', 'IVF', 'SIMD', 'Axum', 'Tokio'],
    links: [],
    researchSlug: 'stratum',
  },
  {
    slug: 'expressive-pocket-tts',
    name: 'Expressive Pocket TTS',
    summary: 'Teaching a compact speech model happy and sad delivery without touching its natural voice.',
    role: 'Research & engineering',
    period: 'Oct 2026',
    year: '2026',
    status: 'Research',
    tier: 'selected',
    result: '16.9% lower reconstruction error than the base model on held-out speech.',
    metrics: [
      { value: '16.9%', label: 'Lower reconstruction error than the base model' },
      { value: '160', label: 'Held-out test utterances' },
      { value: '12.9M', label: 'Parameters trained' },
    ],
    mark: 'voice',
    overview: 'Small speech models sound natural but flat. This experiment adds learned happy and sad controls and leaves the original voice available, unchanged.',
    built: 'The tone prefixes and adapters, the training objective, the data splits, and the evaluation.',
    foundation: 'Kyutai’s released English Pocket TTS model. Training used the Expresso and RAVDESS datasets.',
    limits: 'Each stage was trained once. The metric measures reconstruction, not whether listeners hear the emotion, and I haven’t run a blinded listening test.',
    stack: ['Python', 'PyTorch', 'Pocket TTS', 'LoRA'],
    links: [],
    researchSlug: 'expressive-pocket-tts',
  },
  {
    slug: 'mandatepay',
    name: 'MandatePay',
    summary: 'AI shopping agents that can only spend inside rules you set.',
    role: 'Creator & engineer',
    period: 'Oct 2026',
    year: '2026',
    status: 'PayPal Sandbox demo',
    tier: 'selected',
    result: 'The model proposes a purchase; deterministic code decides whether it can be paid.',
    mark: 'mandatepay',
    overview: 'An agent with a saved card is one bad prompt away from an unwanted purchase. In MandatePay the agent can propose, but a rules engine allows, escalates, or blocks each purchase before PayPal sees it.',
    built: 'All of it: the policy engine, signed mandates, PayPal integration, and the MCP server.',
    decisions: [
      { title: 'Keep the model out of the decision', text: 'Verdicts come from recorded rules and totals, so every one can be explained and replayed.' },
      { title: 'Read retailer text as untrusted', text: 'Listings are screened for instructions aimed at agents. Suspicious ones need approval and malicious ones are blocked.' },
      { title: 'Let other agents in, without the keys', text: 'Outside agents can search, simulate, and propose over MCP. They can’t approve, pay, or refund.' },
    ],
    limits: 'It runs against PayPal’s sandbox. No real money has moved through it.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'PayPal', 'MCP'],
    links: [repo('mandatepay')],
  },
  {
    slug: 'openwarp',
    name: 'OpenWarp',
    summary: 'A self-hosted, open-source alternative to Warp for HR, time, and pay.',
    role: 'Creator & engineer',
    period: 'Nov 2026',
    year: '2026',
    status: 'Open source',
    tier: 'selected',
    result: 'One company, one Docker Compose file, and no per-employee fee.',
    mark: 'openwarp',
    overview: 'People software holds a company’s most sensitive data and charges for every employee. OpenWarp puts the directory, time off, timesheets, pay runs, benefits, and documents on a server the company owns.',
    built: 'All of it: the application, its data model, and the API, MCP server, and command-line client.',
    decisions: [
      { title: 'Seal the fields that hurt most', text: 'Bank, identity, and two-factor data are encrypted with a key the operator holds, separately from the session secret.' },
      { title: 'Produce the file, don’t move the money', text: 'Pay runs end in NACHA, SEPA, or journal files that a person uploads to the bank.' },
    ],
    limits: 'It doesn’t file or remit taxes, send money, or broker insurance.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Better Auth', 'Docker', 'MCP'],
    links: [{ label: 'Website', url: 'https://openwarp-landing.vercel.app', kind: 'website' }, repo('openwarp')],
    socialImage: {
      src: '/assets/projects/openwarp/social.png',
      alt: 'OpenWarp logo above “The people system you own.” over a field of blue digits.',
    },
  },
  {
    slug: 'personal-ai-computer-mcp',
    name: 'Personal AI Computer MCP',
    summary: 'A macOS MCP server that lets an AI agent use a real Mac.',
    role: 'Creator & engineer',
    period: 'Mar 2026',
    year: '2026',
    status: 'Open source',
    tier: 'selected',
    result: '48 tools across screen, input, windows, files, and the accessibility tree.',
    mark: 'computer-mcp',
    overview: 'Most MCP servers wrap an API or a browser. This one exposes the operating system, so an agent can work in native apps that have no API.',
    built: 'A Swift helper that talks to macOS, and a thin Node server that exposes it over MCP.',
    decisions: [
      { title: 'Read the accessibility tree, not only pixels', text: 'An agent can find a control by its role and name instead of guessing coordinates from a screenshot.' },
      { title: 'Limit the damage', text: 'Deletes are refused on protected paths, and shell commands have a time limit.' },
    ],
    limits: 'macOS only. It acts on the real machine, not in a sandbox.',
    stack: ['Swift', 'Node.js', 'MCP'],
    links: [repo('personal-ai-computer-mcp')],
  },
  {
    slug: 'stocksage',
    name: 'StockSage',
    summary: 'A finance chat app that explains Indian markets without giving personal advice.',
    role: 'Creator & engineer',
    period: 'Jun 2026',
    year: '2026',
    status: 'Open source',
    tier: 'selected',
    result: 'Answers are checked before, during, and after generation, and held back before they reach the browser.',
    mark: 'shield',
    overview: 'India’s market regulator, SEBI, restricts personalised investment advice. StockSage can research and teach, and checks each answer at three points to keep it on the right side of that line.',
    built: 'The chat app and its three-layer guardrail.',
    decisions: [
      { title: 'Hold back the stream', text: 'Tokens are buffered briefly before they are sent. Checking only the finished answer would mean the user had already read it.' },
    ],
    stack: ['TypeScript', 'Next.js', 'MCP', 'Exa'],
    links: [repo('GuardSage')],
  },
  {
    slug: 'orbitbench',
    name: 'OrbitBench',
    summary: 'A benchmark that scores language models on code they write.',
    role: 'Creator & engineer',
    period: 'May 2026',
    year: '2026',
    status: 'Open source',
    tier: 'selected',
    result: 'Eight hard tasks and about 100 hidden tests, scored at pass@1.',
    image: '/assets/orbit-logo.png',
    overview: 'I wanted my own check of which models write code that works. OrbitBench runs each answer against tests the model never sees.',
    built: 'The tasks, the isolated test runner, and the dashboard.',
    foundation: 'The pass@1 scoring method used by HumanEval and LiveCodeBench.',
    limits: 'Eight tasks are enough to compare models for my own use, not to rank them.',
    stack: ['Python'],
    links: [repo('orbitbench')],
  },
  {
    slug: 'milkey-ai',
    name: 'Milkey AI',
    summary: 'A hosted MCP server that loaded the right skill into any coding agent.',
    role: 'Creator & engineer',
    period: '2025 – 2026',
    year: '2026',
    status: 'Service offline',
    tier: 'earlier',
    image: '/assets/milkey-icon.png',
    imageClass: 'dark:invert',
    overview: 'Project knowledge was being copied between repositories and going stale. With Milkey, Cursor, Claude Code, Codex, or Windsurf connected once and fetched the right skill at runtime.',
    built: 'The MCP server in Go, the REST API, the TypeScript SDK, and a dashboard for skills, keys, teams, and billing.',
    limits: 'The hosted service is no longer running. The SDK is still public.',
    stack: ['Go', 'TypeScript', 'Next.js', 'Hono', 'MCP'],
    links: [repo('milkeyskills-sdk', 'SDK on GitHub')],
  },
  {
    slug: 'agentui',
    name: 'AgentUI',
    summary: 'Source-first interface components for AI agents.',
    role: 'Creator & engineer',
    period: 'Aug – Sep 2026',
    year: '2026',
    status: 'Shut down',
    tier: 'earlier',
    mark: 'agentui',
    overview: 'Chat, streaming, tool-call, and approval components that you copied into a React project and owned.',
    built: '17 component pages and 19 installable items, with previews and install commands.',
    foundation: 'Installed through the shadcn registry format.',
    limits: 'The site and its install endpoints are offline. The source is still on GitHub.',
    stack: ['TypeScript', 'React', 'Next.js', 'shadcn'],
    links: [repo('agentui')],
  },
  {
    slug: 'syncspace',
    name: 'SyncSpace',
    summary: 'A shared workspace and realtime task board.',
    role: 'Creator & engineer',
    period: 'Apr 2026',
    year: '2026',
    status: 'Open source',
    tier: 'earlier',
    mark: 'syncspace',
    overview: 'Workspaces with invite links, tasks, comments, and live updates. Access rules are checked on the server.',
    built: 'The Next.js client and the Express and Socket.IO API.',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'Socket.IO'],
    links: [repo('SyncSpace')],
  },
  {
    slug: 'github-clone',
    name: 'Git hosting prototype',
    summary: 'A small Git host that speaks real Git over HTTP.',
    role: 'Creator & engineer',
    period: 'Mar 2026',
    year: '2026',
    status: 'Prototype',
    tier: 'earlier',
    mark: 'git',
    overview: 'A way to learn how Git hosting works: browse, clone, fetch, and push against bare repositories.',
    built: 'The web interface, the API, and a Go service that stores the repositories and handles Git’s HTTP protocol.',
    stack: ['Go', 'Next.js', 'Express', 'Redis'],
    links: [repo('github-clone')],
  },
  {
    slug: 'discord-scrim',
    name: 'VXBot',
    summary: 'A Discord bot that runs esports scrims and tournaments.',
    role: 'Engineer',
    period: '2025 – 2026',
    year: '2026',
    status: 'Open source',
    tier: 'earlier',
    image: '/assets/discord-scrim-logo.svg',
    overview: 'Handles slots, registration, tournaments, points tables, and tickets for competitive gaming communities.',
    built: 'Feature work, and the public open-source release.',
    foundation: 'A bot originally developed by Versatilex.',
    stack: ['Python', 'discord.py', 'PostgreSQL'],
    links: [repo('vxbot')],
  },
  {
    slug: 'bolt-web-client',
    name: 'AI app builder',
    summary: 'Contract work that turned an open-source app builder into a paid product.',
    role: 'Full-stack developer, contract',
    period: 'Nov – Dec 2025',
    year: '2025',
    status: 'Contract, private',
    tier: 'earlier',
    image: '/assets/bolt-logo.svg',
    overview: 'bolt.diy is a capable single-user tool with no accounts or billing. This work added what a hosted product needs.',
    built: 'PostgreSQL storage, sign-in, role-based access, subscriptions and payments, AI credit tracking, a redesign, and fixes for stability.',
    foundation: 'bolt.diy, the open-source version of Bolt.new, which provides the editor and in-browser runtime.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'UnoCSS'],
    links: [],
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter(project => project.tier === 'flagship');
export const SELECTED_PROJECTS = PROJECTS.filter(project => project.tier === 'selected');
export const EARLIER_PROJECTS = PROJECTS.filter(project => project.tier === 'earlier');

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find(project => project.slug === slug);
}
