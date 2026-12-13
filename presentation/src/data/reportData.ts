export type ImplementationStatus =
  | "Implemented"
  | "Experimentally Tested"
  | "Experimental / Partial"
  | "Proposed Architecture"
  | "Future Work";

export interface NavSection {
  id: string;
  num: string;
  label: string;
  subtitle: string;
  reportSections: string;
}

export const NAV_SECTIONS: NavSection[] = [
  {
    id: "overview",
    num: "01",
    label: "Overview",
    subtitle: "Project Scope, Workflow & Engineering Evolution",
    reportSections: "Sections 1–6",
  },
  {
    id: "problem",
    num: "02",
    label: "Problem",
    subtitle: "Motivation, Problem Definition & Math Foundations",
    reportSections: "Sections 7–10",
  },
  {
    id: "architecture",
    num: "03",
    label: "Architecture",
    subtitle: "5-Layer System & Module Contracts",
    reportSections: "Section 11",
  },
  {
    id: "dsp",
    num: "04",
    label: "DSP Engine",
    subtitle: "Signal Physics, 16 kHz Pipeline, Embeddings & Overlap",
    reportSections: "Section 12",
  },
  {
    id: "ai",
    num: "05",
    label: "AI Intelligence",
    subtitle: "6-Stage Pipeline from Speech to Grounded Answers",
    reportSections: "Section 13",
  },
  {
    id: "knowledge",
    num: "06",
    label: "Knowledge System",
    subtitle: "11 Entities, SQLite v1 vs pgvector & Provenance",
    reportSections: "Section 14",
  },
  {
    id: "implementation",
    num: "07",
    label: "Implementation",
    subtitle: "Repo Tree, Interfaces, Tech Stack & Literature",
    reportSections: "Sections 15–17",
  },
  {
    id: "experiments",
    num: "08",
    label: "Experiments",
    subtitle: "7 Measured Benchmarks & Evaluation Metrics Lab",
    reportSections: "Sections 18–19",
  },
  {
    id: "verification",
    num: "09",
    label: "Verification",
    subtitle: "Test Results, Known Issues & Honest Limitations",
    reportSections: "Sections 20–21",
  },
  {
    id: "future",
    num: "10",
    label: "Future Work",
    subtitle: "22-Item Roadmap, Run Guide, Viva & Conclusion",
    reportSections: "Sections 22–24, 26",
  },
  {
    id: "team",
    num: "11",
    label: "Team",
    subtitle: "Repository Attribution, Developer Scopes & Outline",
    reportSections: "Section 25 & Attribution",
  },
  {
    id: "references",
    num: "12",
    label: "References",
    subtitle: "Repository Sources, IEEE Formats & Data Policy",
    reportSections: "Section 27",
  },
];

export const INDEX_TERMS = [
  "Artificial Intelligence",
  "Digital Signal Processing",
  "Diarization",
  "Speaker Embeddings",
  "Speech-to-Text",
  "Voice Activity Detection",
  "Overlap Detection",
  "Knowledge Management",
  "Retrieval-Augmented Generation",
  "Meeting Intelligence",
  "Natural Language Processing",
  "Timestamped Transcript",
];

export const INTENDED_WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Audio or Existing Transcript",
    detail: "Raw meeting WAV/media, Google Meet artifact, or text/JSON transcript.",
    layer: "Input",
  },
  {
    step: 2,
    title: "Audio Preparation / Transcript Parsing",
    detail: "Mono conversion, 16 kHz canonical resampling, DC removal, peak norm, or parser routing.",
    layer: "DSP / Ingestion",
  },
  {
    step: 3,
    title: "Speech Regions & Speaker Timeline",
    detail: "VAD / learned segmentation, speaker embeddings, complete-linkage clustering, overlap flags.",
    layer: "DSP",
  },
  {
    step: 4,
    title: "Timestamped Audio Clips",
    detail: "Original recording timestamps preserved via AudioClipPayload hand-off contract.",
    layer: "Contract",
  },
  {
    step: 5,
    title: "Speech-to-Text Transcription",
    detail: "Whisper / Faster-Whisper / cloud or mock STT with adjacent same-speaker stitching.",
    layer: "AI Stage 1",
  },
  {
    step: 6,
    title: "Speaker Identity Verification",
    detail: "Self-introductions, vocatives, third-party references & registered voice profiles.",
    layer: "AI Stage 2",
  },
  {
    step: 7,
    title: "Facts, Decisions & Action Items",
    detail: "Structured extraction with owners, deadlines, stances & utterance citations.",
    layer: "AI Stage 3",
  },
  {
    step: 8,
    title: "Knowledge Storage & Relationship Updates",
    detail: "NOVEL, REINFORCE, SUPERSEDE, CONTRADICT, ELABORATE edges + change_log audit trail.",
    layer: "AI Stage 4 / DB",
  },
  {
    step: 9,
    title: "Session & Project Summaries",
    detail: "Rolling project status, milestones, open tasks, highlights & unresolved questions.",
    layer: "AI Stage 5",
  },
  {
    step: 10,
    title: "Evidence-Linked User Answers",
    detail: "RAG retrieval over active records, edge traversal, verbatim quotes & not-found fallback.",
    layer: "AI Stage 6",
  },
];

export const IMPACT_USE_CASES = [
  {
    title: "Workplace Meetings & Project Reviews",
    description:
      "Locate speakers and finalized decisions, track assigned owners, and retrieve prior context without replaying full recordings.",
  },
  {
    title: "Student & Research Discussions",
    description:
      "Preserve experimental hypotheses, task splits, and advisor feedback with exact source timestamps.",
  },
  {
    title: "Interviews & Podcast Analysis",
    description:
      "Separate multi-speaker turns and index claims, themes, and verbatim quotes chronologically.",
  },
  {
    title: "Legal & Administrative Archives",
    description:
      "Support searchable institutional minutes and records where explicit participant consent and retention governance apply.",
  },
  {
    title: "Personal Recordings & Task Management",
    description:
      "Convert spoken commitments and reminders into structured action items with deadline tracking.",
  },
  {
    title: "Accessibility & Recorded Lectures",
    description:
      "Provide clear speaker timelines, structured summaries, and replayable speech regions for educational review.",
  },
];

export interface BranchInfo {
  id: string;
  name: string;
  role: string;
  status: ImplementationStatus;
  summary: string;
  highlights: string[];
  honestNote?: string;
}

export const REPO_BRANCHES: BranchInfo[] = [
  {
    id: "main",
    name: "main",
    role: "Original Project Baseline",
    status: "Proposed Architecture",
    summary:
      "Foundational specification defining single/multi-speaker audio input, DSP-to-AI separation, timestamped speaker flow, and an initial four-table database concept.",
    highlights: [
      "Single-speaker & multi-speaker audio concept",
      "Initial DSP (denoise, separation, identification) vs AI layer split",
      "Timestamp flow linked to speaker IDs",
      "Initial 4-table concept: Sessions, Analysis, Transcript, Speakers (contact directory)",
    ],
    honestNote:
      "Conceptual baseline; did not yet include the later 11-entity knowledge-graph schema.",
  },
  {
    id: "feature",
    name: "feature",
    role: "Earlier Modular AI & Config Design",
    status: "Proposed Architecture",
    summary:
      "Defined provider configuration modes, threshold policies, four developer scopes, and the three canonical cross-module data contracts.",
    highlights: [
      "Mock, OpenAI & Gemini provider modes; LLM temperature & retry config",
      "STT, text embedding, SQLite/PostgreSQL selection & speaker confidence thresholds",
      "Transcription pause/overlap settings, knowledge similarity & contradiction flagging",
      "4 developer scopes: DSP, AI analysis, AI memory/RAG, Database & vector KB",
      "Canonical contracts: AudioClipPayload, KnowledgePayload, Query/retrieval response",
    ],
  },
  {
    id: "ai-layer",
    name: "AI_Layer",
    role: "Six-Stage Modular AI Pipeline",
    status: "Implemented",
    summary:
      "Implements the six-stage AI pipeline, provider protocols, frozen dataclass domain models, FastAPI routers, CLI/TUI, Next.js UI, and unit/integration tests.",
    highlights: [
      "Stages 1–6: Ingestion/STT, Verification, Analysis, Memory, Summarization, Query",
      "Provider protocols with mock & real implementations",
      "Frozen dataclass-style domain models & manual serialization (instead of planned Pydantic/regex)",
      "FastAPI routers, CLI/TUI, Next.js frontend components & JSON snapshots",
    ],
    honestNote:
      "Missing/incomplete per audit: agent factory, Redis/multi-tier caching, relational checkpoint storage, parallel execution strategy, complete SRT/VTT parsing, and some planned Anthropic support.",
  },
  {
    id: "dsp",
    name: "codex/dsp-audio-processing",
    role: "Acoustic DSP & Benchmark Evidence",
    status: "Experimentally Tested",
    summary:
      "Contains the real acoustic signal processing engine, learned segmentation/embeddings, clustering, overlap lab, static viewers, and measured DER benchmarks.",
    highlights: [
      "WAV loading, mono conversion, 16 kHz canonical rate, DC removal, peak normalization",
      "Linear & anti-aliased polyphase resampling; RMS/energy VAD & learned segmentation",
      "Speaker embeddings + complete-linkage hierarchical clustering + anonymous labels",
      "Overlap interval detection, experimental source separation, Google Meet artifact parsing",
      "Local Whisper STT, Sherpa & Nemotron diarization, recording viewer & overlap lab",
      "3 execution modes: mock (fixture), single_speaker (energy-VAD fallback), local_model (learned)",
    ],
  },
  {
    id: "integrate",
    name: "integrate/unified-pipeline",
    role: "Primary Integration Branch",
    status: "Experimental / Partial",
    summary:
      "Co-locates DSP (imported by path from codex/dsp-audio-processing) and AI (retained from AI_Layer) under a shared FastAPI composition root, CLI, frontend, and verification reports.",
    highlights: [
      "Shared AudioClipPayload contract + DSP & AI package co-location",
      "FastAPI composition root, CLI & Next.js frontend + SQLite v1 migration reference",
      "241 Python files compiled, 170/172 imports, 460 tests passed / 7 skipped / 1 failure",
      "13 API routes exercised; HANDOFF.md defines remaining end-to-end wiring steps",
    ],
    honestNote:
      "Not a direct automatic merge of all branches; real DSP-to-AI-to-DB production wiring remains a documented next step in HANDOFF.md.",
  },
];

export const MATH_MODELS = [
  {
    id: "mixture",
    title: "Single-Microphone Audio Mixture",
    formula: "x[n] = s₁[n] + s₂[n] + … + sₖ[n] + n[n]",
    variables: [
      { symbol: "x[n]", meaning: "Discrete sampled microphone waveform at sample index n" },
      { symbol: "sᵢ[n]", meaning: "Acoustic source signal contributed by speaker i (1 ≤ i ≤ K)" },
      { symbol: "n[n]", meaning: "Additive environmental, channel, and background noise" },
    ],
    note: "Models multi-speaker overlap and noise at a single microphone; overlap occurs whenever two or more sᵢ[n] are simultaneously active.",
  },
  {
    id: "cosine-sim",
    title: "Speaker Embedding Cosine Similarity",
    formula: "cosine_similarity(a, b) = (a · b) / (‖a‖ × ‖b‖)",
    variables: [
      { symbol: "a, b", meaning: "Fixed-dimensional acoustic speaker embedding vectors (e.g., 192-D or 512-D)" },
      { symbol: "a · b", meaning: "Dot product measuring directional alignment" },
      { symbol: "‖a‖, ‖b‖", meaning: "Euclidean L2 norms of each embedding vector" },
    ],
    note: "Measures acoustic voice similarity independent of raw embedding magnitude; also used in retrieval scoring.",
  },
  {
    id: "cosine-dist",
    title: "Cosine Distance for Clustering",
    formula: "d(a, b) = 1 − cosine_similarity(a, b)",
    variables: [
      { symbol: "d(a, b)", meaning: "Pairwise dissimilarity used by complete-linkage agglomerative clustering" },
      { symbol: "Range", meaning: "0 indicates identical direction; larger values indicate greater voice divergence" },
    ],
    note: "Compared against a development-tuned distance threshold to decide whether voice segments merge or stay separate.",
  },
  {
    id: "overlap-dur",
    title: "Interval Overlap Duration",
    formula: "o = max(0, min(b, d) − max(a, c))",
    variables: [
      { symbol: "[a, b)", meaning: "First speaker activity interval (start a, end b)" },
      { symbol: "[c, d)", meaning: "Second speaker activity interval (start c, end d)" },
      { symbol: "o", meaning: "Overlapping duration in seconds; > 0 flags concurrent speech" },
    ],
    note: "Used to retain both speaker labels and mark overlap uncertainty rather than discarding simultaneous speech.",
  },
];

export const MAJOR_CONTRIBUTIONS = [
  {
    num: "01",
    title: "Unified Audio Normalization",
    detail: "Consistent conditioning path to mono 16 kHz WAV with DC-offset removal, peak normalization, and anti-aliased resampling.",
  },
  {
    num: "02",
    title: "Multi-Speaker Timeline",
    detail: "Estimates speaker turns as ordered intervals while preserving original recording timestamps instead of resetting clips to zero.",
  },
  {
    num: "03",
    title: "Speaker Verification",
    detail: "Separates anonymous acoustic labels (SPEAKER_00) from verified human identities backed by dialogue or profile evidence.",
  },
  {
    num: "04",
    title: "Structured Conversation Analysis",
    detail: "Distinguishes facts, decisions, action items (owner/deadline), speaker contributions, stances, and highlights.",
  },
  {
    num: "05",
    title: "Evidence-Linked Knowledge",
    detail: "Records source utterance IDs, timestamps, verbatim quotes, and directed relationships between content units.",
  },
  {
    num: "06",
    title: "Knowledge Update Logic",
    detail: "Classifies new statements as NOVEL, REINFORCE, SUPERSEDE, CONTRADICT, or ELABORATE with an explicit change_log.",
  },
  {
    num: "07",
    title: "Integrated API, CLI, UI & DSP Tools",
    detail: "Co-locates FastAPI, CLI, Next.js UI, static recording/overlap viewers, mock providers, and benchmark scripts for reproducible evaluation.",
  },
];

export interface ArchitectureNode {
  id: string;
  area: "A. Input" | "B. DSP Processing" | "C. AI Processing" | "D. Knowledge & Storage" | "E. Application Interfaces";
  title: string;
  status: ImplementationStatus;
  summary: string;
  details: string[];
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "input",
    area: "A. Input",
    title: "Audio, Artifacts & Transcript Ingestion",
    status: "Implemented",
    summary: "Accepts uploaded WAV/audio media, existing direct/JSON/speaker-prefixed transcripts, Google Meet artifacts, and supported local recordings.",
    details: [
      "Prefers usable native Google Meet metadata when available",
      "Falls back to acoustic diarization on raw/random recordings",
      "Preserves original audio unmodified alongside canonical processing copies",
    ],
  },
  {
    id: "dsp",
    area: "B. DSP Processing",
    title: "Signal Conditioning, Diarization & Clip Cut",
    status: "Experimentally Tested",
    summary: "Converts audio to canonical mono 16 kHz, removes DC offset, normalizes peaks, detects speech, extracts embeddings, clusters voices, and flags overlaps.",
    details: [
      "Modes: mock, single_speaker (energy VAD), local_model (Sherpa / Nemotron)",
      "Generates timestamp-preserving WAV clips with segment provenance",
      "Outputs AudioClipPayload hand-off contract to the AI layer",
    ],
  },
  {
    id: "ai",
    area: "C. AI Processing",
    title: "Six-Stage Intelligence Pipeline",
    status: "Implemented",
    summary: "Runs STT transcription, speaker identity verification, conversation extraction, memory/relationship resolution, summarization, and evidence-linked RAG.",
    details: [
      "Supports mock, OpenAI-compatible, Gemini, Faster-Whisper, and Local Whisper interfaces",
      "Note: not every cloud/local provider is wired identically in the active runtime",
      "Outputs KnowledgePayload contract toward storage/memory",
    ],
  },
  {
    id: "storage",
    area: "D. Knowledge & Storage",
    title: "13-Table SQLite Store, Graph & Change Log",
    status: "Implemented",
    summary: "Persists Workspaces, Projects, Speakers, Sessions, Utterances, Content Units, Edges, Change Log, Summaries, DSP Artifacts, and Pipeline Runs.",
    details: [
      "13-table SQLite database active by default in the unified runtime",
      "In-memory mock store retained for fast isolated unit tests",
      "PostgreSQL + pgvector (HNSW) is the future multi-tenant scale-up target",
    ],
  },
  {
    id: "interfaces",
    area: "E. Application Interfaces",
    title: "Connected Web UI, FastAPI, CLI/TUI & DSP Viewers",
    status: "Implemented",
    summary: "Exposes FastAPI REST/SSE endpoints, connected React web workspace, interactive CLI & Terminal UI (TUI), and static DSP viewers.",
    details: [
      "FastAPI REST/SSE backend serving unified pipeline & RAG endpoints",
      "Connected React Web UI with audio playback & timestamped citations",
      "Interactive CLI, Terminal UI (TUI), and static DSP recording/overlap viewers",
    ],
  },
];

export const MODULE_CONTRACTS = [
  {
    name: "AudioClipPayload",
    direction: "DSP Layer → AI Layer",
    fields: [
      "segment_id: unique segment identifier",
      "speaker_label: anonymous cluster ID (e.g., SPEAKER_00)",
      "start_time / end_time: original recording timestamps (seconds)",
      "clip_path: timestamp-preserving 16 kHz mono WAV segment",
      "is_overlap: boolean flag for concurrent speech intervals",
      "provenance / confidence_metadata: native vs acoustic origin",
    ],
    honesty:
      "Contract is wired and active on integrate/unified-pipeline; skipped automatically when native Meet .vtt/.json transcripts or text enter directly.",
  },
  {
    name: "KnowledgePayload",
    direction: "AI Layer → Knowledge & Storage",
    fields: [
      "session_id & workspace/project scope",
      "utterances[]: verified speaker attribution + verbatim text + timestamps",
      "content_units[]: facts, decisions, action_items, stances, summaries",
      "edges[]: NOVEL, REINFORCE, SUPERSEDE, CONTRADICT, ELABORATE",
      "change_log[]: entity_type, field, old_value, new_value, confidence, reasoning",
      "citations[]: source utterance IDs & verbatim quote spans",
    ],
    honesty:
      "Persisted into the 13-table SQLite Knowledge Store by default; PostgreSQL + pgvector HNSW is the future cloud scale-up target.",
  },
];
