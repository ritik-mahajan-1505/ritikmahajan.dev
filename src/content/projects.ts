export type ProjectStatus = "Built product" | "Work in progress";
/** "draft": illustrative placeholder copy. "repository": written from the project's own source and documentation. */
export type ProjectContentSource = "draft" | "repository";
export interface ProjectSection { heading: string; copy: string; kicker?: string; points?: string[]; }
export interface ProjectDownloadOption {
  platform: string; format: string; arch: string; requirement: string;
  /** Public download URL. Leave unset until a release is actually published. */
  href?: string;
}
export interface ProjectDownloads { intro: string; options: ProjectDownloadOption[]; notes: { heading: string; copy: string }[]; }
export interface ProjectTryStep {
  heading: string; copy: string;
  /** Shell command(s) shown in a copyable block. "{repo}" is replaced with the source URL, or a placeholder until it is published. */
  command?: string;
}
export interface ProjectTryIt {
  intro: string; steps: ProjectTryStep[];
  /** Public source repository. Leave href unset until the repository is actually public. */
  source: { label: string; href?: string };
  /** Real, captured output shown so visitors can see the result without installing anything. */
  sample?: { caption: string; output: string };
  notes?: { heading: string; copy: string }[];
}
export interface ProjectSummary {
  name: string; slug: string; status: ProjectStatus; kind: string; summary: string; contentSource: ProjectContentSource;
  positioning: string; sections: ProjectSection[]; detailsToConfirm: string[]; downloads?: ProjectDownloads; tryIt?: ProjectTryIt;
}

/**
 * Names, short descriptions and statuses reflect supplied project information.
 * Longer narrative is provisional editorial scaffolding unless contentSource is "repository".
 */
export const projects: ProjectSummary[] = [
  {
    name: "Open-Pane", slug: "open-pane", status: "Built product", kind: "DESKTOP / CROSS-PLATFORM", contentSource: "repository",
    summary: "A consent-gated, cross-platform screen-sharing desktop application.",
    positioning: "Screen sharing where the person sharing approves every session, and the person watching can only watch.",
    sections: [
      { kicker: "WHAT IT DOES", heading: "One app, two roles", copy: "Open-Pane is a desktop app for watching another computer\u2019s screen live. When it starts, you choose what this computer does: Share my screen, or View a screen. The two computers find each other with a short pairing code, and nothing is shown until the person sharing has approved the request and chosen which display to share. It runs on Windows, macOS and Linux, in any combination.",
        points: ["The sharer goes online and gets a 4-digit pairing code", "The viewer enters the code and asks to view", "The sharer picks one display and confirms in a system dialog, where Decline is the default", "Video starts; either side can end it, and the sharer can stop with one click, even offline"] },
      { kicker: "HOW CONSENT IS ENFORCED", heading: "Approval is part of the architecture", copy: "Consent is not a single pop-up in front of the capture code: it is checked at several layers. The signaling server passes on connection setup only after the sharer has approved that exact session. Only the native confirmation dialog can create a capture grant, and that grant works once, is tied to one session and expires after 30 seconds. Any attempt to capture the screen without a current grant is refused.",
        points: ["A sharing indicator and tray icon appear before the stream reaches the app\u2019s interface", "Stop works from the indicator or tray without a network connection", "If the interface does not confirm a stop within one second, it is reloaded, which ends the stream", "Logs record event types and session IDs, never connection details or screen content"] },
      { kicker: "A RECEIVE-ONLY VIEWER", heading: "Watching, and nothing more", copy: "The viewing computer can only watch. It never captures its own screen, camera or microphone, cannot control the shared computer, and does not record anything. Its windows run in a separate session that denies every permission, and on systems that support it the viewer window is protected from screenshots and recording.",
        points: ["Optionally, the viewer can send its computer\u2019s sound, such as a video it is playing", "Sound is off at the start of every session and needs the sharer to click Allow", "The sharer can mute or stop the sound at any time"] },
      { kicker: "UNDER THE HOOD", heading: "Peer-to-peer, wherever the network allows", copy: "Open-Pane is built with Electron and WebRTC, so video travels directly between the two computers and is encrypted end to end. On the same Wi-Fi or office network it works without configuration: the viewer runs a small signaling server and answers local discovery, so the sharer finds it automatically. Across different networks, a Cloudflare Worker carries only the roughly 2 KB of connection setup; the video still goes directly between the computers when the networks allow, and through a TURN relay when they don\u2019t.",
        points: ["Electron shell with sandboxed, context-isolated windows and a strict content security policy", "A shared signaling core used by both the local server and the Cloudflare Worker", "Sessions resume automatically after a short network drop", "Installers for Windows, macOS and Linux built with electron-builder"] },
      { kicker: "WHERE IT STANDS", heading: "Working, and honest about its limits", copy: "Open-Pane works end to end, but it is not yet production-ready. Identity is a self-declared name plus the pairing code, and five wrong codes lock a computer out for ten minutes. Verified accounts, device enrollment and a durable audit log are planned but not built. Sharing has been tested on Windows 11 and viewing on Ubuntu (X11); other combinations are expected to work, with some features limited on Wayland desktops.",
        points: ["Installers are not signed by a registered publisher yet, so Windows and macOS ask you to confirm the first launch", "Connections across different networks need the Internet signaling server", "Install the same version on both computers"] }
    ],
    detailsToConfirm: [],
    downloads: {
      intro: "Install Open-Pane on both computers, the one sharing and the one viewing, and use the same version on each.",
      options: [
        { platform: "Windows", format: "Installer (.exe)", arch: "x64", requirement: "Windows 10 or 11, 64-bit" },
        { platform: "macOS", format: "Apple Silicon (.dmg)", arch: "arm64", requirement: "macOS 13 or later, M-series Macs" },
        { platform: "macOS", format: "Intel (.dmg)", arch: "x64", requirement: "macOS 13 or later, Intel Macs" },
        { platform: "Linux", format: "Debian package (.deb)", arch: "x64", requirement: "Ubuntu 22.04+, Debian and derivatives" },
        { platform: "Linux", format: "AppImage", arch: "x64", requirement: "Most distributions, no installation" }
      ],
      notes: [
        { heading: "Windows", copy: "If SmartScreen shows \u201cWindows protected your PC\u201d, choose More info \u2192 Run anyway. The installer needs no administrator rights." },
        { heading: "macOS", copy: "Drag the app to Applications. On first launch, allow it once: on macOS 15 or later, go to System Settings \u2192 Privacy & Security \u2192 Open Anyway; on macOS 13\u201314, right-click the app and choose Open." },
        { heading: "Linux", copy: "Install the .deb from your software app or with apt. For the AppImage, mark the file as executable, then open it. X11 sessions get the full feature set." },
        { heading: "First launch", copy: "Choose a role. A Setup & permissions checklist shows anything this computer still needs, such as screen recording permission or firewall access, with a one-click fix for each." }
      ]
    }
  },
  {
    name: "Interview-Pilot-AI", slug: "interview-pilot-ai", status: "Built product", kind: "AI-POWERED DESKTOP APP", contentSource: "repository",
    summary: "An AI-powered application providing live guidance during interviews.",
    positioning: "A desktop assistant that listens to a live interview, recognises when a question has been asked, and streams a suggested answer onto the screen as it is written.",
    sections: [
      { kicker: "WHAT IT DOES", heading: "From spoken question to suggested answer", copy: "Interview-Pilot-AI is a desktop app that sits in a small overlay window during an interview. It listens to the interviewer\u2019s audio and the candidate\u2019s microphone separately, transcribes what is said, and decides when a complete question has been asked. It then streams a suggested answer into an on-screen card: a few key points, a short answer to say out loud, and a more detailed answer to draw on.",
        points: ["Set up each session with a resume (PDF), a job description, the role, the company and the interview type", "Choose an answer style: conversational, concise, confident or senior and structured", "Code mode answers programming questions as approach, code, explanation and complexity", "Earlier questions and answers stay available in a history", "Listening is automatic by default, with a push-to-talk mode for manual control"] },
      { kicker: "QUESTION DETECTION", heading: "Knowing when a question is finished", copy: "Answering too early is as unhelpful as answering too late, so deciding when the interviewer has finished is handled by a dedicated, deterministic state machine rather than a language model. Each transcribed segment is scored on its punctuation, how it starts (a question word such as \u201chow\u201d or \u201cexplain\u201d, or an instruction such as \u201cdesign\u201d or \u201cimplement\u201d) and its length. Short or ambiguous fragments are held for a few seconds and merged with what follows, instead of being answered on their own.",
        points: ["A follow-up that begins with \u201cand\u201d or \u201cwhat about\u201d extends the previous question", "A question repeated within 90 seconds is recognised and not answered twice", "Small talk and filler, like \u201ccan you hear me?\u201d, are ignored", "When a question may be incomplete, the answer card says so instead of implying certainty"] },
      { kicker: "GROUNDED ANSWERS", heading: "Answers built from the candidate\u2019s own context", copy: "Each question is classified twice. Its complexity decides which model tier answers it and how long the answer can be. Its category, such as behavioral, coding, project, system design or salary, decides which parts of the candidate\u2019s context are included, so a salary or coding question doesn\u2019t pull in project details. The model is told not to invent companies, projects, metrics or achievements that aren\u2019t in that context.",
        points: ["Transcription is primed with vocabulary from the resume and job description, so technical terms are heard correctly", "Common mishearings, such as \u201cradius\u201d for \u201cRedis\u201d, are corrected only when the candidate\u2019s own context supports the correction", "If the AI provider fails, the card shows a specific, honest message instead of a generic answer"] },
      { kicker: "UNDER THE HOOD", heading: "Local-first, with your own API key", copy: "The app is built with Electron and has no account system, no server of its own and no stored interview history. Everything runs on the user\u2019s computer except two calls to the AI provider they choose, OpenAI or Groq: one to transcribe speech and one to generate the answer, streamed back as it is written. The user\u2019s API key is encrypted with the operating system\u2019s keychain and never leaves the app\u2019s main process except to reach that provider.",
        points: ["OpenAI: GPT-4o mini and GPT-4o for answers, Whisper for transcription", "Groq: Llama 3.1 8B and Llama 3.3 70B for answers, Whisper Large v3 Turbo for transcription", "One automatic retry on network or server errors, and an optional fallback provider", "Identical requests made close together are answered once and shared", "Sandboxed, context-isolated windows; AI output is HTML-escaped before it is displayed"] },
      { kicker: "WHERE IT STANDS", heading: "Working, with known rough edges", copy: "Interview-Pilot-AI works end to end on Windows, macOS and Linux. It began as the desktop client of a larger web application and was later made standalone, and some leftovers from that move are still being cleaned up, including parts of the automated test suite that still describe the earlier, server-connected design.",
        points: ["Needs an Internet connection and the user\u2019s own OpenAI or Groq API key; usage is billed by that provider", "Some settings, such as the fallback provider and model overrides, don\u2019t have a settings screen yet", "Installers aren\u2019t signed by a registered publisher yet, so Windows and macOS ask you to confirm the first launch"] }
    ],
    detailsToConfirm: [],
    downloads: {
      intro: "Install Interview-Pilot-AI on the computer you\u2019ll use for the interview. You\u2019ll also need an API key from OpenAI or Groq.",
      options: [
        { platform: "Windows", format: "Installer (.exe)", arch: "x64 \u00b7 ARM64 \u00b7 32-bit", requirement: "Windows 10 or 11; one installer for every architecture",
          href: "https://github.com/ritik-mahajan-1505/interview-pilot-ai-releases/releases/latest/download/interview-pilot-ai-windows.exe" },
        { platform: "macOS", format: "Apple Silicon (.dmg)", arch: "arm64", requirement: "M-series Macs" },
        { platform: "macOS", format: "Intel (.dmg)", arch: "x64", requirement: "Intel Macs" },
        { platform: "Linux", format: "Debian package (.deb)", arch: "x64", requirement: "Ubuntu, Debian and derivatives",
          href: "https://github.com/ritik-mahajan-1505/interview-pilot-ai-releases/releases/latest/download/interview-pilot-ai-linux-x64.deb" },
        { platform: "Linux", format: "AppImage", arch: "x64", requirement: "Most distributions, no installation",
          href: "https://github.com/ritik-mahajan-1505/interview-pilot-ai-releases/releases/latest/download/interview-pilot-ai-linux-x64.AppImage" }
      ],
      notes: [
        { heading: "Windows", copy: "If SmartScreen shows \u201cWindows protected your PC\u201d, choose More info \u2192 Run anyway. Windows 7 and 8 aren\u2019t supported." },
        { heading: "macOS", copy: "Drag the app to Applications. macOS blocks the first launch of an unsigned app: allow it once in System Settings \u2192 Privacy & Security \u2192 Open Anyway, or right-click the app and choose Open." },
        { heading: "Linux", copy: "Install the .deb with your software app or with apt. For the AppImage, mark the file as executable, then open it." },
        { heading: "First launch", copy: "Choose OpenAI or Groq and paste your API key in Settings \u2192 AI Provider. Allow microphone access when asked; the interviewer\u2019s audio is captured through the system\u2019s screen-and-audio sharing prompt when an interview starts." }
      ]
    }
  },
  {
    name: "AgentOps MCP", slug: "agentops-mcp", status: "Built product", kind: "MCP / AGENT EVALUATION", contentSource: "repository",
    summary: "An MCP-based tool for evaluating AI agents, tool calls, and execution behavior.",
    positioning: "Reliability engineering for AI agents: test what they do, see why they did it, and stop a change that makes them worse before it ships.",
    sections: [
      { kicker: "WHAT IT DOES", heading: "Three questions about every agent", copy: "AI agents fail in ways ordinary tests don\u2019t catch: they call the wrong tool, skip a step, retry needlessly, or get slower and more expensive after a small prompt change. AgentOps MCP is a framework-independent MCP server that answers three questions about an agent, and works from Claude Desktop, Claude Code, Cursor or VS Code, from the command line, or in CI.",
        points: ["Did the agent do the right thing? The evaluation engine runs a dataset against the agent and scores task success, the tool calls it made (name, arguments and order), latency and cost", "Why did it behave that way? Trace intelligence analyses OpenTelemetry traces for bottlenecks, retries, failure chains and differences between two runs, each backed by span-level evidence", "Did a change make it worse? The regression guard compares a candidate against a fixed baseline and returns a pass, warn or block decision"] },
      { kicker: "THE DEMO STORY", heading: "A better prompt that quietly broke tool use", copy: "The built-in demo, which uses synthetic data, shows why looking only at the final answer isn\u2019t enough. A support agent\u2019s second prompt raises task success from 0.76 to 0.92 and looks clearly better. But tool-call correctness falls from 1.0 to 0.7: on some refunds the agent now skips looking up the order before issuing the refund. A trace of a slow request shows 62% of its time spent in one retrieval step, plus two needless retries.",
        points: ["A planted change that opens a ticket instead of issuing a refund is blocked, with the exact rule, threshold and observed value", "Re-running the unchanged agent passes, so the gate doesn\u2019t raise false alarms", "The demo\u2019s results are pinned in a test, so any change in behaviour is caught"] },
      { kicker: "HOW IT DECIDES", heading: "Rules decide; language models only advise", copy: "Task success, tool-call correctness and release decisions are rule-based and reproducible. An optional LLM judge can score answer quality, but its scores are labelled as judge scores, reported separately and never used by the release gate. Every trace finding is marked as observed or inferred, names the rule that produced it, and cites span IDs and timestamps.",
        points: ["Tool calls are matched with an optimal in-order alignment, so a corrected retry or a reordered call is scored fairly", "Runs, traces, baselines and assessments are write-once and carry dataset and configuration hashes; a baseline from a different dataset is refused", "Credentials, emails, tokens and prompt content are redacted before storage, after scoring, so redaction never changes a result", "One failing case, timeout or broken judge never takes down a whole run"] },
      { kicker: "UNDER THE HOOD", heading: "Evaluate any agent that speaks HTTP", copy: "The toolkit is written in Python 3.12 on the official MCP SDK and Pydantic, and speaks MCP over STDIO. A thin MCP layer sits on three services, evaluation, traces and regressions, which call pure domain logic and pluggable adapters. Agents are reached over HTTP, either through a small wrapper or through a generic adapter with presets for common chat APIs. With a real tool-calling model running locally through Ollama, it caught genuine mistakes, such as answering a weather question without calling the weather tool.",
        points: ["Generic HTTP adapter with presets for FastAPI-style, OpenAI-style and Ollama chat endpoints, configured with templates rather than code", "LLM judges through Ollama (local by default) or LiteLLM, both optional", "A CI command that exits 0 for pass, 1 for block and 2 for a configuration error, so a typo never looks like a regression", "182 tests across unit, integration, MCP protocol and end-to-end suites, with strict type checking and linting enforced in CI"] },
      { kicker: "WHERE IT STANDS", heading: "A complete first milestone", copy: "Evaluation, trace intelligence and the regression guard all work end to end, over MCP and the command line, with a Docker image and a CI pipeline. The next steps on the roadmap are database storage, a receiver for live traces, multi-turn evaluation and an authenticated HTTP transport.",
        points: ["Evaluation cases are single-turn", "An evaluated agent\u2019s tools really run, so point it at staging or mocked tools", "Only the STDIO transport is supported, so it runs on your own machine rather than as a hosted service", "Comparison of answer text is lexical, not semantic"] }
    ],
    detailsToConfirm: [],
    tryIt: {
      intro: "AgentOps MCP runs on your own computer. The demo needs no API keys, no database and no internet access once installed, and takes about a minute.",
      source: { label: "Source code on GitHub" },
      steps: [
        { heading: "Install uv", copy: "uv is a Python package manager. It also installs Python 3.12 if you don\u2019t have it. On Windows, see the uv website for the PowerShell installer.", command: "curl -LsSf https://astral.sh/uv/install.sh | sh" },
        { heading: "Get the code", copy: "Clone the repository and install its dependencies.", command: "git clone {repo} agentops-toolkit\ncd agentops-toolkit\nuv sync" },
        { heading: "Run the demo", copy: "A narrated run through all three capabilities on synthetic data, ending in a blocked release. Add --json for a machine-readable summary.", command: "uv run agentops-toolkit demo" },
        { heading: "Connect it to an MCP client", copy: "Add the server to Claude Code as below, or add the same command to Claude Desktop, Cursor or VS Code. Then ask in plain language, for example: \u201cEvaluate support-v1 with prompts v1 and v2, compare them, and show me why the worst case failed.\u201d", command: "claude mcp add agentops-toolkit -- uv run --directory /absolute/path/to/agentops-toolkit agentops-toolkit serve" },
        { heading: "Evaluate your own agent", copy: "Write a dataset of test cases for your agent, then point the evaluator at it over HTTP. The host must be on the allow-list, which protects you from calling the wrong service by mistake.", command: "AGENTOPS_ALLOWED_AGENT_HOSTS='[\"127.0.0.1\"]' \\\n  uv run agentops-toolkit eval --dataset my-agent-v1 \\\n  --adapter generic_http --endpoint http://127.0.0.1:8000/chat \\\n  --agent-parameters '{\"preset\":\"fastapi_chat\"}'" }
      ],
      sample: { caption: "Output of the demo (abridged). All data is synthetic and the release gate is simulated.", output: `$ uv run agentops-toolkit demo
== AgentOps Toolkit demo (synthetic data, simulated release gate) ==

[1] Evaluated support-v1 with prompt A and prompt B.
    task_success_rate 0.76 -> 0.92, tool_call_correctness_rate 1.0 -> 0.7,
    rubric_score_mean 0.2 -> 0.9333 (judge), latency_ms_p95 1911.0 -> 2243.0.
    12 case(s) fixed, 4 broken.

[2] Prompt B failed 4 case(s); reasons: {'missing': 4}
    e.g. refund-02: expected ['lookup_order', 'issue_refund'], called ['issue_refund']

[3] Trace 5107a11c…: 8 spans over 12000 ms. Largest bottleneck: 'retrieval.policy_search'
    accounts for 7500 ms of exclusive time, 62% of the trace. 2 unnecessary retries of
    'lookup_order' after an identical call already succeeded (980 ms spent).
    failure chain: 3 error span(s); 1 root-cause candidate(s): 'GET /orders/{id}'

[4] Re-run of prompt A -> PASS (no false positive).
    Faulty prompt -> 10 critical tool-call regression(s), 10 task-success regression(s).
    Release decision: BLOCK — task_success_drop -> block (Observed 0.2; warn at >= 0.02,
    block at >= 0.05.); critical_tool_regressions -> block (Observed 10 case(s); block at >= 1 case(s).)` },
      notes: [
        { heading: "Prefer Docker?", copy: "The repository includes a Dockerfile and a Compose file. You can run the same demo in a container, or use the image as the command your MCP client starts, with no Python or uv on your machine." },
        { heading: "Optional LLM judge", copy: "To score answer quality, install Ollama and pull qwen3:1.7b, or configure a LiteLLM model. Without it, everything else works and the judge is simply skipped." }
      ]
    }
  },
  {
    name: "Real-Time Voice Conversion", slug: "real-time-voice-conversion", status: "Work in progress", kind: "EXPLORATION", contentSource: "draft",
    summary: "An exploration of real-time voice conversion technology.",
    positioning: "An ongoing exploration of transforming voice in real time, with latency and naturalness as central questions.",
    sections: [
      { heading: "The exploration", copy: "This work is currently an exploration of real-time voice conversion technology, not a completed product. The placeholder framing centres on the technical tension that makes the area interesting: changing vocal characteristics while keeping the experience responsive and the converted voice coherent." },
      { heading: "Questions worth investigating", copy: "A future write-up can explain the conversion approach, the role of audio processing or machine-learning models, and how latency, quality and compute requirements influence the experience. No particular model, pipeline or performance result is claimed here." },
      { heading: "An evolving record", copy: "As the exploration develops, this page can become a field note covering experiments, observations, trade-offs and next steps. It will remain clearly marked as work in progress until there is a confirmed product outcome to present." }
    ],
    detailsToConfirm: ["Current stage and intended use case", "Approach, models and audio pipeline being explored", "Experiments and evaluation criteria", "Current limitations and next milestones", "Any shareable audio/video samples"]
  }
];
export function getProjectBySlug(slug: string) { return projects.find((project) => project.slug === slug); }
