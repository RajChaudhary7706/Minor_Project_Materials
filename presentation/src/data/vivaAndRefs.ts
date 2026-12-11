export const REPO_STRUCTURE = [
  { path: "backend/", desc: "FastAPI application, composition root, routes & exception handling", status: "Active" },
  { path: "cli/", desc: "Command-line interface and sublayer pipeline commands", status: "Active" },
  { path: "frontend/", desc: "Next.js 16 + React 19 + Tailwind + TypeScript workspace UI", status: "Active (Dev OK / Prod TS Issues)" },
  { path: "src/ai_layer/", desc: "Six-stage modular AI pipeline, models, providers & memory", status: "Active" },
  { path: "src/dsp/", desc: "Audio conditioning, VAD, learned segmentation, embeddings & clustering", status: "Active" },
  { path: "src/overlap_lab/", desc: "Overlap detection, source-separation & recovery evaluation tools", status: "Experimental" },
  { path: "src/audio_benchmarks/", desc: "Diarization & NOTSOFAR benchmark runners", status: "Active" },
  { path: "src/recording_viewer/", desc: "Recording upload and static playback services", status: "Active" },
  { path: "migration/sqlite_v1/", desc: "Reference SQLite schema migration (legacy domain models)", status: "Reference" },
  { path: "configs/", desc: "Runtime, provider, and benchmark YAML/JSON configurations", status: "Active" },
  { path: "scripts/", desc: "Model setup, benchmark, and export scripts", status: "Active" },
  { path: "Documentation/", desc: "Architecture specs, DSP math, DB design, verification & handoff docs", status: "Docs" },
  { path: "test_resources/", desc: "Sample WAV recordings and text/JSON transcript fixtures", status: "Fixtures" },
  { path: "pipeline_outputs/", desc: "Generated per-layer JSON session output snapshots", status: "Outputs" },
  { path: "tests/", desc: "468 automated unit & integration tests (460 passed, 7 skipped, 1 failed)", status: "Tests" },
  { path: "web/", desc: "Static HTML/CSS/JS DSP recording viewer & overlap lab pages", status: "Active" },
  { path: "demos/", desc: "Demonstration assets and walkthrough recordings", status: "Demos" },
  { path: "OLD_AI_Layer_implemenation/", desc: "Earlier prototype retained for historical comparison only", status: "Legacy (Not Primary)" },
];

export const LITERATURE_AREAS = [
  {
    area: "Audio Preprocessing",
    technique: "Resampling, mono conversion, DC removal, peak normalization",
    measures: "Format, duration, peak level, clipping/aliasing check",
    limitations: "Does not isolate voices or remove overlapping noise",
  },
  {
    area: "Voice Activity Detection",
    technique: "Energy-based RMS frames with adaptive floor or learned segmentation",
    measures: "Speech/silence boundary accuracy",
    limitations: "Loud noise, quiet speech, music, and reverberation confuse energy VAD",
  },
  {
    area: "Speaker Diarization",
    technique: "Sherpa-ONNX (segmentation + embeddings + complete-linkage) & NVIDIA Nemotron",
    measures: "DER, JER, RTF, speaker count",
    limitations: "Anonymous acoustic labels are not human identities; threshold-sensitive",
  },
  {
    area: "Speech-to-Text (STT)",
    technique: "Whisper / Faster-Whisper / cloud & mock provider abstractions",
    measures: "WER, latency, speaker-attributed WER",
    limitations: "Noise, simultaneous overlap, accents, and chunk boundaries raise errors",
  },
  {
    area: "Overlap Source Separation",
    technique: "SepFormer (Libri2Mix checkpoint) + conservative recognition gate",
    measures: "SI-SDR (dB), ASR confidence gate",
    limitations: "Separation artifacts and domain mismatch cause confidence-gate failures",
  },
  {
    area: "Speaker Verification",
    technique: "Cosine embedding matching + dialogue cue analysis (intros, vocatives)",
    measures: "Attribution accuracy & evidence confidence",
    limitations: "Similar voices and ungrounded name mentions in dialogue cause ambiguity",
  },
  {
    area: "LLM Extraction",
    technique: "Structured extraction of facts, decisions, tasks, stances & citations",
    measures: "Precision, recall, F1, owner/deadline accuracy",
    limitations: "Hallucinations, malformed JSON, and context-window saturation",
  },
  {
    area: "Knowledge Graph",
    technique: "Content units + 5 directed edge types + immutable change_log",
    measures: "Update classification & temporal state accuracy",
    limitations: "Contradictions and evolving decisions require strict temporal modeling",
  },
  {
    area: "Retrieval-Augmented Generation",
    technique: "Similarity × recency × status scoring + edge traversal + source quotes",
    measures: "Recall@K, MRR, citation P/R, unsupported-answer rate",
    limitations: "Retrieval misses, stale records, and hallucinated synthesis",
  },
  {
    area: "Database & Vector Search",
    technique: "Mock runtime store, SQLite v1 reference, PostgreSQL + pgvector (HNSW) target",
    measures: "Persistence durability & ANN query latency",
    limitations: "pgvector is target architecture and not deployed in active runtime",
  },
];

export const RESEARCH_GAPS = [
  "Lack of standardized DSP-to-AI hand-off contracts across prototypes",
  "Loss of original recording timestamps when cutting standalone audio clips",
  "Conflation of anonymous acoustic cluster labels with verified human identities",
  "Hiding overlapping speech instead of representing overlap as explicit uncertainty",
  "Absence of verbatim utterance provenance linking summaries back to audio",
  "Weak handling of cross-session updates, supersession, and contradictions",
  "Lack of rolling project-level memory across multiple meeting sessions",
  "Unverified answers without citations or explicit not-found fallbacks",
  "Need for honest separation of implemented, tested, and proposed components",
];

export const RUN_GUIDE_COMMANDS = [
  {
    service: "Backend API (FastAPI)",
    url: "http://localhost:8005/api/docs",
    description:
      "Activates the virtual environment with mock LLM/STT providers and launches the FastAPI composition root with interactive Swagger docs.",
    commands: `source .venv/bin/activate
export PYTHONPATH=src:.
export LLM_PROVIDER=mock
export STT_PROVIDER=mock
python backend/run.py`,
  },
  {
    service: "Command-Line Interface (CLI)",
    url: null,
    description:
      "Inspects available subcommands and executes the six-stage pipeline end-to-end on a speaker-prefixed sample transcript using mock providers.",
    commands: `python -m cli.main --help
python -m cli.main pipeline -t test_resources/transcripts/sample_meeting_speaker_prefix.txt --provider mock --stt-provider mock -o /tmp/out`,
  },
  {
    service: "Next.js Workspace Frontend",
    url: "http://localhost:3000",
    description:
      "Installs pinned frontend packages cleanly and launches the Next.js 16 development server.",
    commands: `cd frontend
npm ci
npm run dev`,
  },
  {
    service: "DSP Diarization & Overlap Viewer Demo",
    url: "http://127.0.0.1:5092/",
    description:
      "Installs acoustic/diarization dependencies, downloads local STT/diarization sample assets, and starts the standalone DSP viewer on port 5092.",
    commands: `python -m pip install -r requirements.txt -r requirements-diarization.txt
python scripts/setup_diarization.py --with-stt --samples
python app.py --port 5092`,
  },
  {
    service: "Automated Verification Suite",
    url: null,
    description:
      "Runs the repository pytest suite (460 passed, 7 skipped, 1 known pre-existing query-intent mock failure reported in verification).",
    commands: `python -m pytest tests -q`,
  },
];

export interface VivaItem {
  id: number;
  question: string;
  answer: string;
  tags: string[];
}

export const VIVA_QUESTIONS: VivaItem[] = [
  {
    id: 1,
    question: "What is VAD?",
    answer:
      "Voice Activity Detection (VAD) determines whether a short-time audio frame contains speech-like activity versus silence or background sound. It does not identify who is speaking or recognize what words were spoken.",
    tags: ["DSP", "VAD"],
  },
  {
    id: 2,
    question: "What is diarization?",
    answer:
      "Speaker diarization determines 'who spoke when' using speech segmentation, acoustic voice embeddings, and clustering. It produces session-local anonymous labels (such as SPEAKER_00) rather than real names.",
    tags: ["DSP", "Diarization", "Clustering"],
  },
  {
    id: 3,
    question: "What is speaker identification?",
    answer:
      "Speaker identification / verification associates an anonymous acoustic cluster or conversational text cue (self-introductions, direct addresses, third-party references) with a real registered identity profile when supporting evidence exists.",
    tags: ["AI", "Diarization"],
  },
  {
    id: 4,
    question: "Why is 16 kHz used?",
    answer:
      "16 kHz is compatible with the selected speech segmentation, embedding, and Whisper models and represents frequencies below an 8 kHz Nyquist limit. It is chosen for speech-model compatibility, not as a universal ideal for music or all audio tasks, and upsampling cannot recover lost high frequencies.",
    tags: ["DSP"],
  },
  {
    id: 5,
    question: "Why is normalization not denoising?",
    answer:
      "Peak normalization removes DC bias and linearly scales waveform amplitude to a consistent ceiling (0.95). It does not separate speech from background noise—in weak recordings, normalization amplifies noise alongside speech.",
    tags: ["DSP"],
  },
  {
    id: 6,
    question: "Why is mono conversion used?",
    answer:
      "Baseline VAD, diarization, and STT models expect a single acoustic channel. Stereo channels can be averaged ((L + R) / 2), though spatial cues are lost and opposite-phase signals can partially cancel.",
    tags: ["DSP"],
  },
  {
    id: 7,
    question: "Does an embedding identify a person's name?",
    answer:
      "No. A 192- or 512-dimensional speaker embedding is purely an acoustic representation of voice characteristics. Linking a segment to a human name requires contextual identity evidence or an approved registered voice profile.",
    tags: ["DSP", "Embeddings", "AI"],
  },
  {
    id: 8,
    question: "Is overlap separation fully implemented?",
    answer:
      "No. The repository contains experimental overlap source-separation and recovery logic (overlap_lab), where all three controlled full recovery attempts failed the recognition-confidence gate. Ordinary overlap clips detect and flag concurrent speakers rather than guaranteeing clean source isolation.",
    tags: ["DSP", "Limitations"],
  },
  {
    id: 9,
    question: "What is DER?",
    answer:
      "Diarization Error Rate (DER) equals (missed speaker-time + false-alarm speaker-time + wrong-speaker speaker-time) divided by reference speaker-time. It measures timing and speaker attribution errors—NOT word recognition accuracy.",
    tags: ["Evaluation", "Diarization"],
  },
  {
    id: 10,
    question: "What is WER?",
    answer:
      "Word Error Rate (WER) equals (substitutions + deletions + insertions) divided by total reference words. It measures speech-to-text transcription accuracy against a human-reviewed transcript, independent of DER.",
    tags: ["Evaluation", "STT"],
  },
  {
    id: 11,
    question: "Were models trained from scratch?",
    answer:
      "No. The project composes pretrained models (Sherpa-ONNX, NVIDIA Nemotron, Whisper/Faster-Whisper, SepFormer, LLMs) and focuses on system integration, timestamp/evidence preservation, knowledge memory, and reproducible evaluation.",
    tags: ["AI", "DSP"],
  },
  {
    id: 12,
    question: "Is the database deployed?",
    answer:
      "No. Verification reports confirm the active integration API uses mock in-memory persistence, while SQLite v1 is a reference migration targeting legacy domain models. PostgreSQL + pgvector (HNSW) is target architecture, not a deployed runtime service.",
    tags: ["Database", "Limitations"],
  },
  {
    id: 13,
    question: "Can the LLM hallucinate?",
    answer:
      "Yes. Language models can hallucinate facts, decisions, owners, or unsupported RAG answers. Grounding prompts, verbatim source utterance citations, and explicit not-found fallbacks reduce risk but do not eliminate it.",
    tags: ["AI", "RAG", "Limitations"],
  },
  {
    id: 14,
    question: "What is the most important next engineering step?",
    answer:
      "Building src/integration/ adapters to connect live DSP preprocessing directly into the AI pipeline, porting durable persistence (SQLite / PostgreSQL + pgvector), resolving frontend TypeScript mismatches, and running held-out WER/extraction/citation evaluations.",
    tags: ["Database", "RAG", "Evaluation"],
  },
];

export const REPO_REFERENCES = [
  {
    title: "Repository Root — PrithvirajSinghChauhan8444/Audio_File",
    category: "Repository Branches",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File",
  },
  {
    title: "main branch — Original baseline specification",
    category: "Repository Branches",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/tree/main",
  },
  {
    title: "feature branch — Decoupled contracts & provider config",
    category: "Repository Branches",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/tree/feature",
  },
  {
    title: "AI_Layer branch — Six-stage modular AI pipeline",
    category: "Repository Branches",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/tree/AI_Layer",
  },
  {
    title: "codex/dsp-audio-processing branch — DSP engine & experiments",
    category: "Repository Branches",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/tree/codex/dsp-audio-processing",
  },
  {
    title: "integrate/unified-pipeline branch — Primary integration branch",
    category: "Repository Branches",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/tree/integrate/unified-pipeline",
  },
  {
    title: "HANDOFF.md — Remaining integration steps",
    category: "Integration & Architecture",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/integrate/unified-pipeline/HANDOFF.md",
  },
  {
    title: "01_Verification_Report.md — Compilation, pytest & API checks",
    category: "Integration & Architecture",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/integrate/unified-pipeline/Documentation/Integration/01_Verification_Report.md",
  },
  {
    title: "Initial plan.md — Baseline project architecture plan",
    category: "Integration & Architecture",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/main/Documentation/Initial%20plan.md",
  },
  {
    title: "00_AI_Layer_Architecture_Overview.md — Six-stage AI architecture",
    category: "Integration & Architecture",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/main/Documentation/AI_Layer/00_AI_Layer_Architecture_Overview.md",
  },
  {
    title: "DSP_Multi_Speaker_Separation_Corrected.md — DSP specification",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/main/Documentation/DSP/DSP_Multi_Speaker_Separation_Corrected.md",
  },
  {
    title: "Databse_structure.md — Knowledge entities & vector schema design",
    category: "Integration & Architecture",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/main/Documentation/Databses/Databse_structure.md",
  },
  {
    title: "01_DSP_Mathematics_and_Physics.md — DSP math & sampling derivations",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/codex/dsp-audio-processing/Documentation/DSP/01_DSP_Mathematics_and_Physics.md",
  },
  {
    title: "06_Real_Multispeaker_Validation.md — Annotated meeting validation",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/codex/dsp-audio-processing/Documentation/DSP/06_Real_Multispeaker_Validation.md",
  },
  {
    title: "10_Quality_First_Pipeline_And_Experiments.md — Quality-first DSP probes",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/codex/dsp-audio-processing/Documentation/DSP/10_Quality_First_Pipeline_And_Experiments.md",
  },
  {
    title: "13_Robust_Overlap_Recovery.md — Overlap separation & confidence gate",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/codex/dsp-audio-processing/Documentation/DSP/13_Robust_Overlap_Recovery.md",
  },
  {
    title: "21_NOTSOFAR1_Desktop_Benchmark.md — 10-second CSS desktop check",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/codex/dsp-audio-processing/Documentation/DSP/21_NOTSOFAR1_Desktop_Benchmark.md",
  },
  {
    title: "01_Minor_Project_Complete_Explanation_and_Presentation.md — Presentation guide",
    category: "DSP & Benchmark Reports",
    url: "https://github.com/PrithvirajSinghChauhan8444/Audio_File/blob/integrate/unified-pipeline/Documentation/Presentation/01_Minor_Project_Complete_Explanation_and_Presentation.md",
  },
];

export const PRESENTATION_SLIDES_OUTLINE = [
  { slide: 1, title: "Title", summary: "Multi-Speaker Conversation Intelligence: From Meeting Audio to Searchable Insights" },
  { slide: 2, title: "Problem", summary: "Long recordings preserve speech but hide speakers, commitments, and evidence provenance." },
  { slide: 3, title: "Scope", summary: "Uploaded/local audio, anonymous diarization, STT, analysis, memory, and question answering." },
  { slide: 4, title: "Architecture", summary: "Audio → timeline → transcript → insights → knowledge graph → evidence-linked answers." },
  { slide: 5, title: "DSP Processing", summary: "16 kHz mono conversion, DC removal, normalization, VAD, embeddings, and clustering." },
  { slide: 6, title: "Timeline & Overlap", summary: "Speaker groups, timestamp-preserving clips, and explicit overlap representation." },
  { slide: 7, title: "AI Pipeline", summary: "Six modular stages from STT ingestion through grounded RAG." },
  { slide: 8, title: "Database & Provenance", summary: "Sessions, utterances, content units, edges, change log, and verbatim citations." },
  { slide: 9, title: "Live Demo", summary: "Real 54.805 s acoustic clip → 8 WAV segments → 5 stitched STT turns → structured output." },
  { slide: 10, title: "Evaluation", summary: "49.57% to 5.99% zero-collar DER on annotated 30 s meeting, framed with small-dataset caveats." },
  { slide: 11, title: "Limitations", summary: "Overlap separation gate failures, STT errors, identity uncertainty, and mock runtime persistence." },
  { slide: 12, title: "Future Work & Conclusion", summary: "Verified component prototype moving toward live DSP-AI wiring, pgvector, and held-out evals." },
];
