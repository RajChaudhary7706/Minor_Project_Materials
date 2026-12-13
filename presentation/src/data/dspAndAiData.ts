export interface DspStageInfo {
  id: string;
  num: string;
  title: string;
  formula?: string;
  summary: string;
  details?: string[];
  caveat?: string;
}

export const DSP_SUBSECTIONS: DspStageInfo[] = [
  {
    id: "physics",
    num: "12.1",
    title: "Physics of Sound",
    summary:
      "Sound propagates as air-pressure variations; a microphone transduces pressure fluctuations into an electrical voltage waveform.",
    details: [
      "Vocal folds produce a periodic fundamental frequency (pitch).",
      "Vocal-tract resonances shape spectral peaks known as formants.",
      "Unvoiced consonants inject broadband, noise-like spectral energy.",
    ],
  },
  {
    id: "sampling",
    num: "12.2",
    title: "Discrete Sampling",
    formula: "t = n / Fs   |   duration = N / Fs",
    summary:
      "Continuous acoustic pressure is discretized at regular intervals determined by sampling frequency Fs.",
    details: [
      "Sample index n maps directly to recording timestamp t = n / Fs.",
      "Total recording duration equals total sample count divided by Fs.",
    ],
  },
  {
    id: "canonical-16k",
    num: "12.3",
    title: "Canonical 16 kHz Processing",
    formula: "Nyquist Limit = Fs / 2 = 8 kHz",
    summary:
      "The pipeline standardizes working audio to 16 kHz mono for compatibility with speech segmentation, embedding, and Whisper models.",
    details: [
      "Captures speech spectral energy below 8 kHz.",
      "Original source recordings are preserved separately.",
    ],
    caveat:
      "Upsampling cannot recover lost high frequencies; 16 kHz is chosen for speech-model compatibility, not as a universal music/audio ideal.",
  },
  {
    id: "mono",
    num: "12.4",
    title: "Mono Conversion",
    formula: "mono[n] = (left[n] + right[n]) / 2",
    summary:
      "Averages multi-channel stereo inputs into a single acoustic stream required by baseline VAD and STT stages.",
    caveat:
      "Spatial channel cues are lost, and opposite-phase channels can partially cancel when summed.",
  },
  {
    id: "dc-offset",
    num: "12.5",
    title: "DC Offset Removal",
    formula: "mean = sum(x[n]) / N   |   centered[n] = x[n] − mean",
    summary:
      "Subtracts the global sample mean to center the waveform strictly around zero before frame energy or peak checks.",
    caveat: "Removes constant electrical/DC bias only; does not remove acoustic noise.",
  },
  {
    id: "peak-norm",
    num: "12.6",
    title: "Peak Normalization",
    formula: "peak = max(|centered|)   |   normalized[n] = 0.95 × centered[n] / peak",
    summary:
      "Scales peak amplitude to 0.95 full-scale so quiet and loud recordings sit in a consistent dynamic range without clipping.",
    caveat:
      "Normalization is NOT denoising: scaling a weak recording equally amplifies background noise.",
  },
  {
    id: "resampling",
    num: "12.7",
    title: "Linear vs Anti-Aliased Resampling",
    summary:
      "Baseline paths may use linear resampling for fast tests; the real-model pipeline applies anti-aliased polyphase filtering.",
    details: [
      "Low-pass anti-aliasing prevents high frequencies from folding into false low-frequency aliases during downsampling.",
      "Downsampled copies never overwrite the original uploaded recording.",
    ],
  },
  {
    id: "rms-dbfs",
    num: "12.8",
    title: "RMS Energy & dBFS",
    formula: "RMS = √(sum(x[n]²) / M)   |   level_dBFS = 20 × log₁₀(max(RMS, ε))",
    summary:
      "Computes short-time frame root-mean-square energy and expresses it on a logarithmic decibel scale relative to full scale.",
    details: [
      "Provides frame-level signal activity curves for baseline energy VAD.",
    ],
  },
  {
    id: "vad",
    num: "12.9",
    title: "Voice Activity Detection (VAD)",
    summary:
      "Classifies short-time frames into speech-active versus silence/background intervals using energy thresholds + adaptive noise floor or learned segmentation.",
    caveat:
      "Energy VAD fails under loud background noise, unusually quiet speech, speech-like music/machinery, overlap, and strong reverberation; VAD detects activity, not identity or words.",
  },
  {
    id: "fft",
    num: "12.10",
    title: "Discrete Fourier Transform (DFT / FFT)",
    formula: "X[k] = Σ x[n] · exp(−j2πkn / N)",
    summary:
      "Decomposes a time-domain window into complex frequency bins, with spectral resolution governed by frame length N and Fs.",
  },
  {
    id: "stft",
    num: "12.11",
    title: "STFT & Hann Windowing",
    formula: "w[n] = 0.5 × (1 − cos(2πn / (N − 1)))",
    summary:
      "Applies overlapping Hann-windowed frames to suppress boundary discontinuities and render a time-frequency spectrogram.",
  },
  {
    id: "embeddings",
    num: "12.12",
    title: "Speaker Embeddings",
    formula: "e = embedding_model(region) ∈ ℝ¹⁹² or ℝ⁵¹²",
    summary:
      "Encodes each speech region into a 192- or 512-dimensional acoustic vector capturing vocal characteristics.",
    caveat:
      "An embedding is an acoustic representation—NOT a person's name. Quality degrades under noise, very short segments, microphone changes, fatigue/illness, accents, overlap, and similar voices.",
  },
  {
    id: "clustering",
    num: "12.13",
    title: "Diarization Backends & Clustering",
    formula: "d(a, b) = 1 − (a · b) / (‖a‖ × ‖b‖)",
    summary:
      "Default Sherpa backend (pyannote 3.0 + TitaNet-small + cosine complete-linkage clustering); optional NVIDIA Nemotron-3 GGUF predicts up to 8 speaker channels directly on CPU.",
    caveat:
      "A high distance threshold over-merges distinct speakers; a low threshold over-splits one speaker. Outputs stay anonymous (SPEAKER_00, SPEAKER_01).",
  },
  {
    id: "timeline",
    num: "12.14",
    title: "Timestamp-Preserving Timeline",
    summary:
      "Emits ordered segments retaining original recording timestamps alongside clip paths, overlap flags, and provenance metadata.",
    details: [
      "Fields: segment_id, speaker_label, start_time, end_time, clip_path, is_overlap, provenance, optional confidence.",
    ],
  },
  {
    id: "overlap-detect",
    num: "12.15",
    title: "Overlap Detection",
    formula: "o = max(0, min(b, d) − max(a, c)) > 0",
    summary:
      "Retains both concurrent speaker labels when intervals intersect and marks segments as overlapping.",
    caveat:
      "Overlap detection flags simultaneous speech uncertainty; it does NOT prove clean acoustic source isolation.",
  },
  {
    id: "overlap-sep",
    num: "12.16",
    title: "Experimental Overlap Separation",
    summary:
      "Tests SepFormer source separation combined with voice matching and a shared-peak normalization fix (peak ~35.5 → 0.98) before the recognition-confidence gate.",
    caveat:
      "Experimental only: fixing unnormalized output amplitude improved confirmed overlap gate passes from 0/3 to 2/3 (false accepts 2/9 → 1/9), though mixed clips still challenge ASR.",
  },
];

export const DSP_GLOSSARY = [
  { term: "Fs (Sampling Rate)", def: "Samples captured per second (canonical 16,000 Hz in this pipeline)." },
  { term: "Nyquist Limit", def: "Maximum representable frequency Fs/2 (8 kHz at 16 kHz sampling)." },
  { term: "DC Offset", def: "Non-zero mean bias in a waveform removed via mean subtraction." },
  { term: "dBFS", def: "Decibels relative to full scale; 0 dBFS is maximum digital amplitude." },
  { term: "Hann Window", def: "Smooth bell-shaped taper reducing spectral leakage in STFT frames." },
  { term: "Speaker Embedding", def: "192-D or 512-D acoustic feature vector; anonymous, not a human name." },
  { term: "Complete Linkage", def: "Hierarchical clustering rule merging clusters based on maximum pairwise distance." },
  { term: "DER", def: "Diarization Error Rate: missed + false-alarm + speaker-confusion time over reference speech time." },
  { term: "SI-SDR", def: "Scale-Invariant Signal-to-Distortion Ratio measuring source separation waveform quality in dB." },
];

export const AI_STAGES = [
  {
    stage: 1,
    title: "Ingestion & Speech-to-Text (STT)",
    subtitle: "Sublayer 13.1 — Clips or Transcripts to Canonical Utterances",
    inputs: ["Timestamped WAV clips + speaker labels", "Direct text / JSON / speaker-prefixed transcript"],
    operations: [
      "Sort segments chronologically by start_time & validate intervals",
      "Transcribe clips (cached by audio SHA-256) or parse native Meet .vtt/.json transcripts directly",
      "Stitch adjacent utterances from the same speaker while preserving overlap flags",
      "Emit canonical transcript object",
    ],
    providers: ["Gemini (rotation)", "OpenAI", "Groq", "Deepgram", "Faster-Whisper", "Ollama", "Offline Mock ($0)"],
    honestyNote: "Supports cloud APIs (Gemini with automatic rate-limit model rotation), local models (faster-whisper, ollama), and offline $0 deterministic mocks.",
  },
  {
    stage: 2,
    title: "Speaker Identity Verification",
    subtitle: "Sublayer 13.2 — Acoustic Labels to Evidence-Backed Identities",
    inputs: ["Canonical transcript utterances", "Registered speaker profiles & prior interaction context"],
    operations: [
      "Inspect self-introductions ('Hi, I'm...')",
      "Inspect direct vocatives & third-party references",
      "Cross-check against registered speaker profiles",
      "Outcomes: Confirm | Correct | Create New Speaker | Keep Unresolved | Store Evidence",
    ],
    providers: ["Verification Rules", "LLM Context Verifier"],
    honestyNote: "A real name is NEVER assigned merely because that name appears inside transcript text; contextual attribution is required.",
  },
  {
    stage: 3,
    title: "Conversation Analysis & Extraction",
    subtitle: "Sublayer 13.3 — Utterances to Structured Meaning",
    inputs: ["Verified speaker utterances", "Conversational window context"],
    operations: [
      "Extract typed units: fact, decision, action_item, speaker_profile_summary, stance",
      "Resolve owner and deadline where conversationally supported",
      "Normalize implicit pronouns (e.g., 'I'll handle it' → explicit speaker + action when context supports it)",
      "Attach verbatim source utterance citations",
    ],
    providers: ["Mock Extractor", "OpenAI / Gemini Structured LLM"],
    honestyNote: "LLM outputs require citation grounding; mock providers validate schema behavior rather than semantic extraction accuracy.",
  },
  {
    stage: 4,
    title: "Knowledge & Memory Management",
    subtitle: "Sublayer 13.4 — Cross-Session Graph Updates & Audit Log",
    inputs: ["Newly extracted content units", "Existing workspace/project knowledge records"],
    operations: [
      "Retrieve semantically related prior units",
      "Classify relationship: NOVEL | REINFORCE | SUPERSEDE | CONTRADICT | ELABORATE",
      "Update unit status (active, superseded, retracted, flagged)",
      "Write immutable change_log audit entry (entity_type, entity_id, field, old, new, confidence, reasoning, timestamp)",
    ],
    providers: ["13-Table SQLite (active)", "In-Memory Mock (tests)", "PostgreSQL + pgvector (future)"],
    honestyNote: "Active runtime persists all 13 tables in SQLite by default; PostgreSQL + pgvector is the future multi-tenant scale-up target.",
  },
  {
    stage: 5,
    title: "Session & Project Summarization",
    subtitle: "Sublayer 13.5 — Multi-Level Synthesis",
    inputs: ["Session utterances & extracted units", "Aggregated project graph & historical decisions"],
    operations: [
      "Session Summary: participants, purpose, highlights, decisions, action items, open questions, source links",
      "Project Summary: current status, recent decisions, completed milestones, open tasks, important changes, contributing sessions",
    ],
    providers: ["Mock Summarizer", "LLM Summarizer"],
    honestyNote: "Summaries retain source-linked record IDs so claims trace back to session utterances.",
  },
  {
    stage: 6,
    title: "Evidence-Linked Query Answering (RAG)",
    subtitle: "Sublayer 13.6 — Grounded Retrieval & Citation Display",
    inputs: ["Natural-language user question", "Knowledge graph + edges + source utterances"],
    operations: [
      "1. Analyze query intent & extract topic, person, and time cues",
      "2. Retrieve relevant content units weighted by similarity, recency, and active status",
      "3. Traverse connected relationship edges (e.g., superseding decisions)",
      "4. Fetch verbatim source utterances & compose grounded answer with citations",
      "5. Return explicit not-found fallback when supporting evidence is absent",
    ],
    providers: ["Mock / LLM RAG Engine"],
    honestyNote: "Retrieval precision, citation recall, and unsupported-answer rates require independent held-out evaluation.",
  },
];

export const KNOWLEDGE_RELATIONSHIPS = [
  {
    type: "NOVEL",
    color: "#00E5FF",
    description: "No meaningful prior record exists; creates a new active content unit.",
  },
  {
    type: "REINFORCE",
    color: "#10B981",
    description: "New statement confirms or strengthens an existing active record.",
  },
  {
    type: "SUPERSEDE",
    color: "#8B5CF6",
    description: "A newer decision or fact replaces an older one, marking the prior unit superseded.",
  },
  {
    type: "CONTRADICT",
    color: "#F59E0B",
    description: "New statement conflicts with prior knowledge without an explicit change explanation; flags for review.",
  },
  {
    type: "ELABORATE",
    color: "#477BFF",
    description: "Adds clarifying detail, constraints, or sub-context to an existing knowledge unit.",
  },
];

export const DB_ENTITIES = [
  { name: "User", purpose: "Account owner operating workspaces and projects." },
  { name: "Workspace", purpose: "Personal or team isolation boundary for access and retrieval." },
  { name: "Project", purpose: "Groups related meeting sessions and rolling knowledge units." },
  { name: "Speaker", purpose: "Identified or anonymous speaker record (contact directory + evidence)." },
  { name: "Session", purpose: "One audio recording or imported conversation instance." },
  { name: "Utterance", purpose: "Spoken text linked to speaker, start/end timestamps, and session." },
  { name: "Content Unit", purpose: "Typed unit: fact, decision, action item, raw chunk, or summary." },
  { name: "Edge", purpose: "Directed semantic relationship connecting two content units." },
  { name: "Change Log", purpose: "Audit trail capturing field changes, old/new values, confidence, and reasoning." },
  { name: "Session Summary", purpose: "Structured synthesis of one conversation session." },
  { name: "Project Summary", purpose: "Rolling multi-session status, milestones, and open tasks." },
];

export const SQLITE_TABLES = [
  "workspaces",
  "projects",
  "speakers",
  "sessions",
  "utterances",
  "content_units",
  "edges",
  "change_log",
  "session_summaries",
  "project_summaries",
];
