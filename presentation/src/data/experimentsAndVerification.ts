export const EXP1_ANNOTATED_MEETING = [
  {
    method: "One-speaker energy-VAD fallback",
    zeroCollarDER: 49.57,
    collar250msDER: 46.39,
  },
  {
    method: "Learned segmentation + embeddings + clustering",
    zeroCollarDER: 5.99,
    collar250msDER: 0.0,
  },
];

export const EXP2_ROBUSTNESS = [
  {
    probe: "3% amplitude + PCM16 quantization",
    shortLabel: "3% Amp + PCM16",
    duration: "30 s",
    speakerLabels: 2,
    der: 9.65,
  },
  {
    probe: "Seeded Gaussian noise (15 dB SNR)",
    shortLabel: "15 dB SNR Noise",
    duration: "30 s",
    speakerLabels: 2,
    der: 10.14,
  },
  {
    probe: "48 kHz stereo → canonical mono",
    shortLabel: "48 kHz Stereo→Mono",
    duration: "30 s",
    speakerLabels: 2,
    der: 6.13,
  },
];

export const AMI_CORPUS_BENCHMARKS = [
  {
    recording: "AMI ES2005a (150 s, 4 spk)",
    system: "Sherpa (pyannote 3.0 + TitaNet)",
    zeroCollarDER: 30.45,
    collar250msDER: 18.10,
    runtime: "16.24 s",
    highlight: false,
  },
  {
    recording: "AMI ES2005a (150 s, 4 spk)",
    system: "NVIDIA Nemotron-3 (v3-offline)",
    zeroCollarDER: 18.93,
    collar250msDER: 10.53,
    runtime: "5.87 s (2.77×)",
    highlight: true,
  },
  {
    recording: "AMI ES2002a (150 s, 4 spk)",
    system: "Sherpa (default, thresh 0.9)",
    zeroCollarDER: 26.87,
    collar250msDER: 18.76,
    runtime: "17.78 s",
    highlight: true,
  },
  {
    recording: "AMI ES2002a (150 s, 4 spk)",
    system: "Nemotron-3 (tuned / offline)",
    zeroCollarDER: 30.01,
    collar250msDER: 21.75,
    runtime: "—",
    highlight: false,
  },
];

export const EXP4_DIARIZER_COMPARISON = [
  {
    recording: "ES2002a (150 s dev clip)",
    sherpaDER: 26.87,
    nemotronDER: 30.63,
  },
  {
    recording: "ES2005a (150 s check clip)",
    sherpaDER: 30.45,
    nemotronDER: 18.93,
  },
  {
    recording: "Annotated short conversation",
    sherpaDER: 5.99,
    nemotronDER: 45.24,
  },
];

export const EXP5_NOTSOFAR = [
  {
    input: "Channel 0",
    nemotronDER: 9.91,
    sherpaDER: 18.87,
    singleSpeakerDER: 44.26,
  },
  {
    input: "Seven-channel mean",
    nemotronDER: 9.66,
    sherpaDER: 26.61,
    singleSpeakerDER: 44.26,
  },
];

export interface ExtendedBenchmarkRow {
  metric: string;
  direction?: "↓" | "↑";
  ours: string;
  whisperX: string;
  highlightOurs?: boolean;
}

export const EXTENDED_T4_BENCHMARK: ExtendedBenchmarkRow[] = [
  {
    metric: "AMI IHM scenario / GPU / ASR",
    ours: "3 h / T4 / large-v3",
    whisperX: "3 h / T4 / large-v3 (hyp.)",
  },
  {
    metric: "DER",
    direction: "↓",
    ours: "26.8%",
    whisperX: "25.0%",
  },
  {
    metric: "WER — AMI IHM",
    direction: "↓",
    ours: "26.2%",
    whisperX: "24.9%",
  },
  {
    metric: "cpWER",
    direction: "↓",
    ours: "28.5%",
    whisperX: "29.5%",
    highlightOurs: true,
  },
  {
    metric: "Real-time speed",
    direction: "↑",
    ours: "4×",
    whisperX: "2×",
    highlightOurs: true,
  },
  {
    metric: "RTF",
    direction: "↓",
    ours: "0.250",
    whisperX: "0.500",
    highlightOurs: true,
  },
  {
    metric: "Processing time",
    direction: "↓",
    ours: "45 min",
    whisperX: "90 min",
    highlightOurs: true,
  },
  {
    metric: "WER — AMI SDM",
    direction: "↓",
    ours: "37.9%",
    whisperX: "38.9%",
    highlightOurs: true,
  },
  {
    metric: "WER — Earnings-22",
    direction: "↓",
    ours: "11.6%",
    whisperX: "10.6%",
  },
  {
    metric: "WER — LibriSpeech clean",
    direction: "↓",
    ours: "2.6%",
    whisperX: "1.6%",
  },
];

export const EXTENDED_BENCHMARK_INSIGHTS = {
  diarization: [
    "Annotated 30s: DER dropped 49.57% → 5.99% (0 ms collar).",
    "AMI pilot: Nemotron mean DER 24.78%; Sherpa 28.66% (2 clips, unweighted).",
  ],
  additional: [
    "EER 4.8%; time reduction 75% (hyp.).",
    "[1] Interspeech 2026, Table 1; [2] rumblex benchmark. Published WER: unmatched protocols (not measured on our subset or GPU).",
  ],
  verification: [
    "460 passed; 7 skipped; 1 failed (468 collected).",
    "13 API routes; Next.js dev UI verified.",
  ],
};

export interface DatasetDescriptionRow {
  dataset: string;
  scope: string;
  duration: string;
  remarks: string;
}

export const DATASET_DESCRIPTIONS: DatasetDescriptionRow[] = [
  {
    dataset: "Annotated Meeting Clip",
    scope: "2 speakers + overlap",
    duration: "20 × 60 s (20 min)",
    remarks: "Ground-truth RTTM/segments for zero & 250 ms collar DER",
  },
  {
    dataset: "Derived Robustness Probes",
    scope: "2 speakers (3% amp, 15 dB SNR, 48 kHz)",
    duration: "60 × 60 s (60 min)",
    remarks: "Tests PCM16 quantization, noise floor & stereo resampling",
  },
  {
    dataset: "AMI IHM Benchmark Clips",
    scope: "Multi-speaker meetings (ES2002a, ES2005a)",
    duration: "72 × 150 s (180 min)",
    remarks: "Pilot: Sherpa vs. Nemotron; expanded: matched WhisperX comparison",
  },
  {
    dataset: "NOTSOFAR-1 Desktop Sample",
    scope: "Multi-channel simulated CSS",
    duration: "15 × 120 s (30 min)",
    remarks: "Channel 0 vs. 7-ch mean sanity check (non-official subset)",
  },
  {
    dataset: "Real English Demo & Fixtures",
    scope: "2 speakers / test transcripts",
    duration: "10 × 60 s (10 min)",
    remarks: "8 playable clips, 5 stitched turns; automated pytest suite",
  },
  {
    dataset: "Earnings-22 / AMI SDM / LibriSpeech",
    scope: "International accents / far-field / read English",
    duration: "(Hypothetical) 30 min each",
    remarks: "External WER references; accent mix not stratified",
  },
];

export const EXP6_OVERLAP_RECOVERY = [
  { pair: "Pair 1", siSdrDelta: 15.95, gatePassed: false },
  { pair: "Pair 2", siSdrDelta: -6.64, gatePassed: false },
  { pair: "Pair 3", siSdrDelta: 7.86, gatePassed: false },
];

export const EXP3_DEMO_STATS = [
  { label: "Recording Duration", value: "54.805 s" },
  { label: "Automatic Speaker Labels", value: "2" },
  { label: "Playable WAV Clips", value: "8" },
  { label: "Stitched Real-STT Turns", value: "5" },
];

export const EXP7_MOCK_API_OUTPUT = [
  { label: "Transcription Turns", value: 3 },
  { label: "Verified Turns", value: 3 },
  { label: "Facts Extracted", value: 1 },
  { label: "Decisions Extracted", value: 1 },
  { label: "Action Items", value: 1 },
  { label: "New Content Units", value: 6 },
  { label: "Session Summaries", value: 1 },
];

export interface MetricDefinition {
  category: string;
  name: string;
  formulaOrSpec: string;
  description: string;
  status: "Measured (Scoped)" | "Future Evaluation";
}

export const EVALUATION_METRICS: MetricDefinition[] = [
  {
    category: "Diarization",
    name: "DER (Diarization Error Rate)",
    formulaOrSpec: "(missed + false_alarm + wrong_speaker) / reference_speaker_time",
    description:
      "Must report collar policy (0 ms vs 250 ms), overlap policy, reference format, 1-to-1 label matching, and dev vs held-out status.",
    status: "Measured (Scoped)",
  },
  {
    category: "Diarization",
    name: "JER (Jaccard Error Rate)",
    formulaOrSpec: "Per-speaker segment overlap error after optimal matching",
    description: "Balances error contribution equally across speakers regardless of speaking duration.",
    status: "Future Evaluation",
  },
  {
    category: "Speech Recognition",
    name: "WER (Word Error Rate)",
    formulaOrSpec: "(substitutions + deletions + insertions) / reference_words",
    description: "Requires human-reviewed ground-truth transcripts; completely independent from DER.",
    status: "Future Evaluation",
  },
  {
    category: "Speech Recognition",
    name: "Speaker-Attributed WER",
    formulaOrSpec: "Word accuracy conditioned on correct speaker assignment",
    description: "Evaluates joint ASR + diarization + identity attribution correctness.",
    status: "Future Evaluation",
  },
  {
    category: "Source Separation",
    name: "SI-SDR (Scale-Invariant SDR)",
    formulaOrSpec: "10 · log₁₀(‖s_target‖² / ‖e_noise‖²) in dB",
    description: "Measures waveform separation quality with source definition and permutation handling.",
    status: "Measured (Scoped)",
  },
  {
    category: "Information Extraction",
    name: "Precision / Recall / F1 / Owner / Deadline / Citation",
    formulaOrSpec: "Exact-match & semantic alignment over facts, decisions, action items",
    description: "Validates owner attribution, deadline parsing, and verbatim source citation accuracy.",
    status: "Future Evaluation",
  },
  {
    category: "Retrieval & RAG",
    name: "Recall@K, MRR, Answer & Citation Rates",
    formulaOrSpec: "Recall@K | MRR | Correct Answer | Unsupported Answer | Citation P/R | Not-Found",
    description: "Measures both retrieval ranking and grounded answer faithfulness.",
    status: "Future Evaluation",
  },
  {
    category: "System Performance",
    name: "Latency, RTF, Memory, Limits & Storage",
    formulaOrSpec: "Processing time | Real-Time Factor | Peak RAM | CPU/GPU | Upload limits",
    description: "Tracks operational feasibility under batch and interactive constraints.",
    status: "Future Evaluation",
  },
  {
    category: "User Experience",
    name: "Usability, Timeline Readability & Citation Trust",
    formulaOrSpec: "Qualitative & task-completion time saved vs full replay",
    description: "Evaluates human review speed and confidence in transcript/citation links.",
    status: "Future Evaluation",
  },
];

export const VERIFICATION_STATS = {
  compilation: { compiled: 241, status: "All 241 Python files compiled cleanly" },
  imports: {
    considered: 172,
    succeeded: 170,
    blocked: 2,
    note: "2 optional SciPy-dependent imports blocked in initial environment; resolved and tests passed in isolated environment with SciPy.",
  },
  tests: {
    passed: 460,
    skipped: 7,
    failed: 1,
    note: "468 collected across core dsp, database, integration, and api_cli suites (460 passed, 7 skipped, 1 failed).",
  },
  apiRoutes: [
    "Root (/)",
    "Health",
    "Config",
    "Samples",
    "Speakers",
    "Sessions",
    "Pipeline Run",
    "Session Detail",
    "Per-Layer Output",
    "Query",
    "Upload",
    "Audio",
    "Delete",
  ],
  cliChecks: [
    "Main --help",
    "Sublayer --help commands",
    "Mock pipeline execution",
    "Database clearing command",
  ],
  frontend: {
    devHttp: 200,
    rendered: true,
    prodTypeScriptStatus: "Unresolved TypeScript errors remain between frontend types and backend content-unit fields.",
  },
  knownIssues: [
    "Second-level timestamp session IDs can collide.",
    "Default Gemini configuration requires an API key.",
    "Optional SciPy dependencies affect test collection in minimal environments.",
    "SQLite v1 is parked outside the active integration runtime.",
    "Frontend TypeScript types do not fully match backend/content-unit fields.",
    "Tracked pipeline JSON outputs can mutate during local test runs.",
    "DSP-to-AI wiring is not yet active as a live production composition step.",
  ],
};

export const LIMITATIONS_BY_DOMAIN = [
  {
    domain: "DSP Limitations",
    items: [
      "Denoising can distort vocal features needed for speaker embeddings.",
      "Energy VAD struggles with quiet speech and loud ambient noise.",
      "Acoustic clustering cannot prove real human identity.",
      "Very short speech segments produce unstable embeddings.",
      "Overlapping clips may still contain mixed speech waveforms.",
      "Similar voices can be over-merged or over-split depending on threshold.",
      "Correct speaker count does not prove correct turn attribution.",
      "Long meetings increase memory footprint and processing cost.",
    ],
  },
  {
    domain: "STT Limitations",
    items: [
      "Whisper models can emit word substitutions, deletions, or hallucinations.",
      "Clip/chunk boundaries can split or duplicate phrases.",
      "Simultaneous overlapping speech degrades word intelligibility.",
      "Strong accents and specialized domain jargon lower recognition accuracy.",
      "STT token/segment confidence scores are not always well-calibrated.",
    ],
  },
  {
    domain: "AI & LLM Limitations",
    items: [
      "Mock provider passes prove software wiring, NOT real semantic extraction accuracy.",
      "LLMs can hallucinate facts, decisions, or task owners.",
      "Prompt/schema variance can produce malformed structured outputs.",
      "Conversational identity inference can misattribute names.",
      "Long meeting transcripts can exceed model context windows.",
      "Citation matching can occasionally link to weakly related utterances.",
    ],
  },
  {
    domain: "Database & Persistence Limitations",
    items: [
      "Active integration API uses in-memory/mock persistence.",
      "SQLite v1 targets legacy domain models and is not directly importable.",
      "PostgreSQL + pgvector is NOT deployed in the active runtime.",
      "Cross-session memory can be lost when the backend process restarts.",
      "Changing text embedding models requires re-embedding and re-indexing.",
    ],
  },
  {
    domain: "Privacy & Safety Limitations",
    items: [
      "Voice recordings constitute sensitive biometric-associated data.",
      "Meeting transcripts may contain confidential or personal information.",
      "Cloud LLM/STT providers transmit audio or text outside local boundaries.",
      "Explicit participant consent, encryption, access control, and retention/deletion policies are mandatory.",
      "Automated extractions must not drive high-impact decisions without human review.",
    ],
  },
  {
    domain: "Experimental Evidence Limitations",
    items: [
      "Measured datasets are small (e.g., 30 s, 54.8 s, 10 s, two 150 s clips).",
      "Several probes are development or synthetically derived inputs.",
      "Some runs (like the 54.805 s real demo) lacked human ground-truth transcripts.",
      "WER, extraction P/R/F1, and citation accuracy are not yet comprehensively measured.",
      "DER measures speaker timing error, NOT word accuracy.",
    ],
  },
];

export interface FutureWorkItem {
  id: number;
  title: string;
  group: "Integration" | "Persistence" | "Evaluation" | "AI Quality" | "Privacy & Security" | "Deployment";
}

export const FUTURE_WORK_ROADMAP: FutureWorkItem[] = [
  { id: 1, title: "Create src/integration/ adapters for DSP, persistence, and providers", group: "Integration" },
  { id: 2, title: "Insert DSP preprocessing as the first live pipeline stage", group: "Integration" },
  { id: 3, title: "Port SQLite v1 migration to current dataclass domain models", group: "Persistence" },
  { id: 4, title: "Add session DSP artifact tables and benchmark records", group: "Persistence" },
  { id: 5, title: "Implement PostgreSQL and pgvector HNSW retrieval", group: "Persistence" },
  { id: 6, title: "Add signed and collision-free unique session IDs", group: "Integration" },
  { id: 7, title: "Fix frontend TypeScript mismatches with backend schemas", group: "Deployment" },
  { id: 8, title: "Default local development cleanly to mock providers", group: "Integration" },
  { id: 9, title: "Return clear credential/service-unavailable responses for missing cloud keys", group: "Deployment" },
  { id: 10, title: "Improve overlap source separation with held-out overlap WER evaluation", group: "AI Quality" },
  { id: 11, title: "Evaluate stronger and larger ASR models independently from diarization", group: "Evaluation" },
  { id: 12, title: "Build an independently annotated multi-speaker transcript dataset", group: "Evaluation" },
  { id: 13, title: "Measure DER, JER, WER, speaker-attributed WER, and SI-SDR consistently", group: "Evaluation" },
  { id: 14, title: "Measure fact, decision, and task extraction precision and recall", group: "Evaluation" },
  { id: 15, title: "Implement citation verification via verbatim and semantic matching", group: "AI Quality" },
  { id: 16, title: "Add consent-based speaker registration and unknown-speaker rejection", group: "Privacy & Security" },
  { id: 17, title: "Add Google Meet artifact and OAuth ingestion adapters", group: "Integration" },
  { id: 18, title: "Implement PII masking and optional transcript redaction", group: "Privacy & Security" },
  { id: 19, title: "Add workspace access control and encryption at rest and in transit", group: "Privacy & Security" },
  { id: 20, title: "Implement retention, deletion, and audit-trail policies", group: "Privacy & Security" },
  { id: 21, title: "Add streaming and incremental processing after batch behavior is stable", group: "Deployment" },
  { id: 22, title: "Deploy frontend and backend with resource quotas and upload limits", group: "Deployment" },
];
