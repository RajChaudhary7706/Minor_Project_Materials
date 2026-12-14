# Audio File — Complete Project Reference & Presentation Guide

> **Prepared for:** Minor Project Presentation  
> **Project:** **Audio File** — *Multi-Speaker Conversation Intelligence: From Raw Recordings & Transcripts to Searchable, Speaker-Aware Insights*  
> **Repository Root:** `/home/prit/Project_Linux/Audio_File`

---

## Table of Contents

1. [What & Why It Is](#1-what--why-it-is)
2. [What It Has (Complete System Inventory)](#2-what-it-has-complete-system-inventory)
3. [Detailed System Architecture](#3-detailed-system-architecture)
   - [3.1 Architectural Style & Design Principles](#31-architectural-style--design-principles)
   - [3.2 End-to-End Architecture Diagram](#32-end-to-end-architecture-diagram)
   - [3.3 Dual Input Paths (Acoustic vs. Native Transcript / Text)](#33-dual-input-paths-acoustic-vs-native-transcript--text)
   - [3.4 Layer 1 — Optional DSP & Diarization (`src/dsp/`)](#34-layer-1--optional-dsp--diarization-srcdsp)
   - [3.5 Layer 2 — Six-Sublayer AI Pipeline (`src/ai_layer/`)](#35-layer-2--six-sublayer-ai-pipeline-srcai_layer)
   - [3.6 Layer 3 — Persistence & Knowledge Schema (`src/database/`)](#36-layer-3--persistence--knowledge-schema-srcdatabase)
   - [3.7 Layer 4 — Composition Root (`src/integration/`)](#37-layer-4--composition-root-srcintegration)
   - [3.8 Layer 5 — FastAPI Backend, CLI/TUI & Web UIs](#38-layer-5--fastapi-backend-clitui--web-uis)
4. [Benchmark Scores & Empirical Evaluation](#4-benchmark-scores--empirical-evaluation)
   - [4.1 AMI ES2005a — 4-Speaker Continuous Meeting (150 s)](#41-ami-es2005a--4-speaker-continuous-meeting-150-s)
   - [4.2 AMI ES2002a — 4-Speaker Continuous Meeting & Ablation Study (150 s)](#42-ami-es2002a--4-speaker-continuous-meeting--ablation-study-150-s)
   - [4.3 NOTSOFAR-1 Desktop Sample — 10 s Simulated CSS Mixture](#43-notsofar-1-desktop-sample--10-s-simulated-css-mixture)
   - [4.4 57-Minute Podcast — Overlap Recovery & Gain-Normalization A/B Study](#44-57-minute-podcast--overlap-recovery--gain-normalization-ab-study)
   - [4.5 Automated Test Coverage & Unbenchmarked Scope](#45-automated-test-coverage--unbenchmarked-scope)
5. [Presentation & Viva Quick-Reference](#5-presentation--viva-quick-reference)

---

## 1. What & Why It Is

### The Problem
Audio recordings and raw meeting transcripts preserve **everything that was said**, but retrieving actionable knowledge from them is slow and error-prone:
- Answering *"What did we decide?"*, *"Who committed to fixing X?"*, or *"Did we change our mind since last week?"* requires scrubbing through long audio files, untangling overlapping voices, and manually reading walls of text.
- Raw speech-to-text (STT) alone produces unattributed or noisy text without speaker timelines, structured decisions, cross-session memory, or verifiable citations.
- Many AI pipelines tightly couple audio processing, cloud LLM APIs, and storage, making them expensive, impossible to run offline, and brittle when inputs are already transcribed (e.g., Google Meet `.vtt`/`.json` exports).

### What Audio File Does
**Audio File** is a modular, extensible **conversation intelligence pipeline** that transforms raw multi-speaker audio recordings or existing transcripts into:
1. **A Validated Speaker-Time Timeline**: Estimates speech regions, groups voices into anonymous speaker labels (`SPEAKER_00`, `SPEAKER_01`, ...) or preserves native speaker names, flags overlapping speech, and exports timestamped WAV clips.
2. **A Chronological, Timestamped Transcript**: Generated via local or cloud STT (or parsed directly from native transcripts without re-running acoustic STT).
3. **Conversational Speaker Identity Resolution**: Links anonymous acoustic labels (`SPEAKER_XX`) to registered speaker profiles using conversational cues (self-introductions, vocatives) and confidence scoring—explicitly **not** claiming biometric voiceprint proof.
4. **Structured Conversation Insights**: Normalizes statements and extracts **facts**, **decisions**, **action items**, and **speaker influence metrics**, each linked to exact source turn/time citations.
5. **A Persistent Knowledge Graph & Memory**: Connects new findings against historical session/project records using similarity matching and relationship classification (`reinforces`, `supersedes`, `contradicts`), stored in SQLite.
6. **Session & Rolling Project Summaries**: Produces per-session narratives, discussion highlights, and multi-session project milestone summaries.
7. **Evidence-Linked RAG Question Answering**: Answers natural-language user questions by retrieving relevant stored knowledge units, traversing relationship edges, and returning cited answers—or an explicit fallback message when evidence is missing.

### Why It Is Built This Way (Key Engineering Motivations)
- **Skippable DSP**: If a trusted native transcript (such as a Google Meet `.vtt` or `.json`) or plain text is provided, the pipeline bypasses audio preprocessing and/or acoustic STT entirely.
- **Local-First & Zero-Cost Testability**: Supports fully local CPU/GPU inference (`faster-whisper`, `sherpa-onnx`, `nemo_native` via `NeMo-Speech.cpp`, `ollama`) as well as deterministic `mock` providers for every boundary, alongside cloud options (`gemini`, `openai`, `groq`, `deepgram`).
- **Strict Decoupling**: Core AI and database layers never import concrete DSP or provider implementations; `src/integration/` acts as the single composition root.

---

## 2. What It Has (Complete System Inventory)

### 2.1 Core & Integration Packages (`src/`)

| Package | Purpose | Key Components |
|---|---|---|
| **`src/dsp/`** | Optional audio ingestion, conditioning, VAD, diarization, overlap evaluation, and WAV clip export | `audio_loader.py`, `normalizer.py` (16 kHz mono PCM, DC removal, peak norm), `energy_vad.py`, `diarization/` (`sherpa` & `nemo_native` adapters), `meet/transcript_parser.py` (`.vtt`/`.json`), `timeline.py`, `clip_writer.py`, `evaluation.py` (DER/JER scorer) |
| **`src/ai_layer/`** | Six-sublayer intelligence pipeline (`AIPipeline`) | `transcription/`, `speaker_verification/`, `conversation_analysis/`, `database_management/`, `summarization/`, `query_answering/`, `common/` (`PipelineContext`, `ProviderFactory`, config loader, interfaces, exceptions) |
| **`src/database/`** | Relational + knowledge-graph persistence boundary | `schema.sql` (13 tables), `sqlite_repository.py`, `mock_repository.py`, `factory.py`, `services/similarity.py`, `services/maintenance.py` |
| **`src/integration/`** | Composition root wiring DSP, AI Layer, and Persistence | `UnifiedPipeline`, `DSPPipelinePreprocessor`, `DSPPreprocessingStep`, `contract_mapper.py`, `SqliteArtifactRepository`, `InMemoryArtifactRepository` |

### 2.2 Companion Evaluation, Viewer & Benchmark Packages (`src/`)

| Package | Purpose | Key Components |
|---|---|---|
| **`src/recording_viewer/`** | Local recording upload, alignment, recognition quality, and overlap recovery services | `upload_service.py`, `overlap_recovery.py`, `recovery_timeline.py`, `source_gain.py`, `recognition_quality.py` |
| **`src/overlap_lab/`** | Speech-overlap detection evaluation, listening feedback store, and separation experiments | `lab_service.py`, `listening_service.py`, `detection_evaluation.py`, `scoring.py` |
| **`src/audio_benchmarks/`** | Benchmarking harness for diarization, transcription, and separation | `diarization.py`, `transcription.py`, `separation.py`, `process_monitor.py` (CPU, RAM, RTF, STOI, DER) |

### 2.3 Applications, APIs & User Interfaces

| Surface | Location | Capabilities |
|---|---|---|
| **FastAPI Backend** | `backend/` (`backend/run.py`, port `8005`, `/api/docs`) | REST + SSE streaming API for pipeline runs, file uploads, async background jobs, session inspection, waveform/layer views, action-item toggling, export, share tokens, RAG queries, config management, and notifications |
| **CLI & Textual TUI** | `cli/` (`cli/main.py`, `cli/tui.py`) | Interactive menu, individual sublayer runners (Sublayers 1–5), end-to-end pipeline CLI (`cli/pipeline_cli.py`), and **AI Layer Studio** TUI (`textual` + `rich`) |
| **Frontend Prototype** | `frontend-prototype/` (React 18 + TypeScript + Vite + Tailwind CSS) | Standalone **"Convo — Session workspace prototype"** mirroring the backend contract: Home timeline, Recordings index, Session workspace (**Ask**, **Audio map / Transcript**, **Summary**, **Action items** with clickable citation chips), and **Configuration** bento-grid (runs on illustrative local demo data; no live backend calls) |
| **Research & DSP Web UIs** | `web/` | `dsp-explainer.html`, `overlap-lab/` (listening & overlap evaluation UI), `recording-viewer/` (upload & buffered playback UI) |

### 2.4 Supported Providers & Models

| Capability | Configured / Supported Providers (`configs/ai_layer_config.yaml`, `configs/integration_config.yaml`) |
|---|---|
| **LLM (Reasoning & Extraction)** | `gemini` (default `gemini-3.5-flash-lite` with automatic rate-limit/quota fallback across `alternate_models`), `openai` (`gpt-4o-mini`), `groq` (`llama-3.3-70b-versatile`), `ollama` (`llama3.2:3b` local), `mock` (offline deterministic) |
| **STT (Speech-to-Text)** | `whisper_local` (default `faster-whisper` `base`, supports `tiny`–`large-v3` on CPU/CUDA), `openai` (`whisper-1`), `gemini` (`gemini-2.5-flash`), `groq` (`whisper-large-v3-turbo`), `deepgram` (`nova-2`), `mock` |
| **DSP / Diarization** | `single_speaker` (energy VAD), `local_model` with `sherpa` (pyannote 3.0 segmentation + TitaNet-small embeddings + clustering) or `nemo_native` (NVIDIA Nemotron-3 Diarization GGUF via `NeMo-Speech.cpp`), `mock` |
| **Storage** | `sqlite` (`data/pipeline.db` / `data/ai_layer.db`), `mock` (in-memory) |

---

## 3. Detailed System Architecture

### 3.1 Architectural Style & Design Principles

The codebase follows a **Clean Modular + Ports & Adapters (Hexagonal) Architecture** enforced by `AGENTS.md`:
1. **Strict Separation of Concerns**: `src/ai_layer/` and `src/database/` are core modules that **never** import concrete classes from `src/dsp/` or external SDKs directly inside domain services.
2. **Contract-Driven Boundaries**: Cross-layer communication uses typed dataclasses/DTOs (`DSPArtifacts`, `AudioClip`, `STTTranscriptOutput`, `PipelineContext`, `UnifiedPipelineRequest`) and Python `Protocol` / ABC interfaces (`AudioPreprocessor`, `ArtifactRepository`, `DatabaseAdapter`, `LLMProvider`, `STTProvider`, `SpeakerInferenceBackend`).
3. **Composition Root**: `src/integration/` (`UnifiedPipeline`) is the **only** package allowed to instantiate and wire concrete DSP, AI, and database adapters together.
4. **Externalized Configuration**: All runtime hyperparameters, thresholds, model IDs, and backend selections live in `configs/*.yaml` and `configs/*.json` with environment variable overrides (`PIPELINE_STORAGE_BACKEND`, `PIPELINE_DB_PATH`, `PIPELINE_DSP_ENABLED`, `PIPELINE_DSP_PROVIDER`, `PIPELINE_DSP_BACKEND`, `DATABASE_*`).

---

### 3.2 End-to-End Architecture Diagram

```mermaid
flowchart TB
    subgraph Inputs["1. Inputs"]
        RAW["Raw Audio (.wav, etc.)"]
        MEET["Native Meet Transcript (.vtt / .json)"]
        TEXT["Raw Transcript Text"]
    end

    subgraph DSP["2. Optional DSP Plugin (src/dsp/)"]
        LOAD["Audio Loader & Normalizer\n(16 kHz Mono PCM, DC Removal, Peak Norm)"]
        VAD["Energy VAD"]
        DIAR["Neural Diarization\n(Sherpa: pyannote 3.0 + TitaNet-small\nOR Nemotron-3 GGUF)"]
        MEETP["Meet Transcript Parser"]
        CLIP["Overlap-Preserving Timeline\n& Timestamped WAV Clip Writer"]
        LOAD --> VAD --> CLIP
        LOAD --> DIAR --> CLIP
        MEET --> MEETP --> CLIP
    end

    subgraph Integration["3. Composition Root (src/integration/)"]
        PRE["DSPPipelinePreprocessor\n(emits DSPArtifacts)"]
        STEP["DSPPreprocessingStep\n& contract_mapper.py"]
        PRE --> STEP
    end

    subgraph AI["4. Six-Sublayer AI Pipeline (src/ai_layer/)"]
        S1["1. Transcription\n(STT or Direct Parse + SHA-256 Cache)"]
        S2["2. Speaker Verification\n(CueExtractor + IdentityResolver)"]
        S3["3. Conversation Analysis\n(Facts, Decisions, Actions, Citations)"]
        S4["4. Database Management\n(Content Units, Similarity, Graph Edges)"]
        S5["5. Summarization\n(Session & Project Summaries)"]
        S6["6. Query Answering (RAG)\n(Retriever + Graph Traversal + Citations)"]
        S1 --> S2 --> S3 --> S4 --> S5 --> S6
    end

    subgraph Storage["5. Persistence (src/database/ & src/integration/)"]
        REPO["ArtifactRepository\n(SqliteArtifactRepository / InMemory)"]
        DB[("SQLite (13 Tables)")]
        REPO --> DB
    end

    subgraph Surfaces["6. User & Developer Surfaces"]
        API["FastAPI Backend (backend/, :8005)"]
        CLI["CLI & Textual TUI (cli/)"]
        FE["React Prototype (frontend-prototype/)"]
        LAB["Web Labs (web/overlap-lab, recording-viewer)"]
    end

    RAW --> DSP
    MEET --> DSP
    DSP --> PRE
    TEXT -->|"Bypasses DSP"| S1
    STEP -->|"AudioClip[] or STTTranscriptOutput"| S1
    S4 <--> REPO
    S5 --> REPO
    S6 <--> REPO
    PRE -->|"DSPArtifacts"| REPO
    API --> Integration
    CLI --> AI
    CLI --> REPO
```

---

### 3.3 Dual Input Paths (Acoustic vs. Native Transcript / Text)

`UnifiedPipeline` (`src/integration/services/unified_pipeline.py`) supports two primary execution paths through `DSPPreprocessingStep` and `contract_mapper.py`:

1. **Acoustic Path (Audio Input)**:
   - Triggered when `input_path` is an audio file (or a Meet recording without a usable native transcript).
   - `DSPPipelinePreprocessor` runs the configured DSP provider (`single_speaker`, `local_model` [`sherpa` or `nemo_native`], or `mock`), producing `DSPArtifacts` (normalized audio metadata, speaker segments, overlap flags, diagnostics, and timestamped WAV clips).
   - `contract_mapper.py` maps these clips into `list[AudioClip]` on `PipelineContext.audio_clips`.
   - Sublayer 1 (`TranscriptionStep`) runs the configured STT provider (`whisper_local`, `gemini`, `openai`, `groq`, `deepgram`, or `mock`) per clip, stitches adjacent same-speaker turns (within `max_pause_seconds: 1.5`), and caches results by audio SHA-256 hash.

2. **Native Transcript / Text Bypass Path**:
   - **Native Meet Transcript (`.vtt` / `.json`)**: When `prefer_native_transcript: true` and valid timed entries exist, `DSPPreprocessingStep` maps the parsed entries directly into `STTTranscriptOutput` on `PipelineContext`. `TranscriptionStep` detects the pre-populated transcript and **returns early**, skipping acoustic STT completely.
   - **Raw Text Input**: Sets `PipelineContext.raw_transcript_input`, bypassing `DSPPreprocessingStep` entirely and entering Sublayer 1's direct transcript parser.

---

### 3.4 Layer 1 — Optional DSP & Diarization (`src/dsp/`)

When audio is processed, `src/dsp/` executes the following stages:

1. **Audio Conditioning (`normalizer.py`, `audio_loader.py`)**:
   - Decodes input audio, downmixes to **mono**, resamples to **16 kHz 16-bit PCM**, removes DC offset, and applies peak normalization.
2. **Voice Activity Detection (`energy_vad.py`)**:
   - Computes frame energy to detect likely speech regions. In `single_speaker` mode, this drives segmentation directly (cannot distinguish speakers). In `local_model` mode, energy VAD runs diagnostically without vetoing quiet neural speech detections.
3. **Speaker Diarization (`src/dsp/diarization/`)**:
   - **`sherpa` backend (default `local_model`)**: Runs `pyannote` segmentation 3.0 to detect speaker activity, extracts voice embeddings using **TitaNet-small** (via `sherpa-onnx`), and clusters embeddings into anonymous labels (`SPEAKER_00`, `SPEAKER_01`, ...).
   - **`nemo_native` backend (optional)**: Runs **NVIDIA Nemotron-3 Diarization** GGUF weights locally on CPU via the `NeMo-Speech.cpp` subprocess adapter (`NemoNativeSpeakerBackend`). Predicts up to 8 speaker activity channels directly with arrival-order identity assignment, naturally representing simultaneous speakers without embedding clustering.
   - *Note*: Overlap detection flags simultaneous speaker intervals, while source separation (`source_separation_enabled: false` by default) is kept separate and evaluated in `src/overlap_lab/`.
4. **Timeline & Clip Export (`timeline.py`, `clip_writer.py`)**:
   - Validates timestamps, preserves overlapping speaker intervals, and writes canonical timestamped `.wav` clips plus a manifest/payload for downstream consumption.

---

### 3.5 Layer 2 — Six-Sublayer AI Pipeline (`src/ai_layer/`)

`AIPipeline` orchestrates six sequential `PipelineStep` modules sharing a typed `PipelineContext` (`src/ai_layer/common/pipeline_context.py`):

| Sublayer | Module | Core Responsibilities & Algorithms |
|---|---|---|
| **1. Transcription** | `src/ai_layer/transcription/` | Runs `STTProvider` on `AudioClip[]` (with SHA-256 audio caching) or parses `RawTranscriptInput` (`auto`, `timestamped`, `json`). Stitches same-speaker turns within `max_pause_seconds` (1.5 s) and enforces `min_turn_duration_seconds` (1.0 s). |
| **2. Speaker Verification** | `src/ai_layer/speaker_verification/` | `CueExtractor` finds conversational identity cues (self-introductions, vocatives) in transcript turns. `IdentityResolver` & `ConfidenceScorer` match anonymous `SPEAKER_XX` labels against registered profiles (`min_confidence_threshold: 0.70`, `boost_per_confirmation: 0.15`), reassigning labels when confirmed. |
| **3. Conversation Analysis** | `src/ai_layer/conversation_analysis/` | `StatementNormalizer` rewrites conversational fragments into self-contained statements. `FactExtractor`, `DecisionExtractor`, and `ActionItemExtractor` extract structured insights (up to `max_facts_per_session: 50`). `SpeakerAnalyzer` computes speaker metrics (`importance_weight_turns: 0.4`, `importance_weight_decisions: 0.6`). `CitationLinker` binds every item to source turn/time ranges. |
| **4. Database Management** | `src/ai_layer/database_management/` | `ContentUnitBuilder` converts extracted insights into canonical `ContentUnit`s. `SimilarityMatcher` compares new units against stored units (`similarity_threshold: 0.85`, `max_candidates_per_query: 10`). `RelationshipClassifier` detects `reinforces` (+0.1 confidence boost), `supersedes`, or `contradicts` relationships and writes `Edge`s + `ChangeLog` entries. |
| **5. Summarization** | `src/ai_layer/summarization/` | `SessionSummarizer` generates per-session narrative summaries and up to 10 discussion highlights. `ProjectSummarizer` updates rolling project summaries across the last 10 sessions (`max_key_milestones: 15`). |
| **6. Query Answering (RAG)** | `src/ai_layer/query_answering/` | `QueryIntentAnalyzer` parses user queries. `InMemoryRetriever` retrieves top-k (`5`, `min_relevance_score: 0.3`) knowledge units and traverses graph `Edge`s (`enable_graph_traversal: true`) to gather connected context. `AnswerSynthesizer` & `CitationResolver` produce grounded answers with citations—or return `"The provided conversation records do not contain this information."` if unsupported. |

**Resilience & Provider Factory (`src/ai_layer/common/provider_factory.py`)**:
- `Gemini` LLM provider supports automatic model rotation across `alternate_models` (`gemini-3.5-flash-lite` → `gemini-flash-lite-latest` → `gemini-3.1-flash-lite` → `gemini-2.5-flash-lite`) on HTTP 429 / quota errors.
- Heuristic fallbacks (`enable_heuristic_fallback: false` by default) and deterministic `mock` providers allow full offline execution.

---

### 3.6 Layer 3 — Persistence & Knowledge Schema (`src/database/`)

The SQLite schema (`src/database/schema.sql`) consists of **13 tables** organized into four logical groups:

```mermaid
erDiagram
    users ||--o{ workspaces : owns
    workspaces ||--o{ projects : contains
    workspaces ||--o{ speakers : registers
    projects ||--o{ sessions : groups
    sessions ||--o{ utterances : records
    sessions ||--o{ content_units : extracts
    sessions ||--o| session_summaries : summarizes
    projects ||--o| project_summaries : summarizes
    content_units ||--o{ edges : "source/target"
    content_units ||--o{ change_log : tracks
    sessions ||--o| dsp_artifacts : stores
    sessions ||--o{ pipeline_runs : logs
```

- **Tenancy & Registry**: `users`, `workspaces`, `projects`, `speakers`
- **Session & Transcripts**: `sessions`, `utterances`
- **Knowledge Graph**: `content_units`, `edges` (`reinforces` / `supersedes` / `contradicts`), `change_log`
- **Summaries**: `session_summaries`, `project_summaries`
- **Pipeline & DSP Provenance**: `dsp_artifacts`, `pipeline_runs`

---

### 3.7 Layer 4 — Composition Root (`src/integration/`)

- `UnifiedPipeline.create(...)` loads `configs/integration_config.yaml`, `configs/ai_layer_config.yaml`, and `configs/database_config.yaml`, instantiates the configured `ArtifactRepository` (`SqliteArtifactRepository` or `InMemoryArtifactRepository`), wires `DSPPipelinePreprocessor` into `DSPPreprocessingStep`, and prepends it to `AIPipeline`.
- Exposes `pipeline.run(UnifiedPipelineRequest)` (returns `UnifiedPipelineResult`) and `pipeline.ask_query(question, session_id=...)`.

---

### 3.8 Layer 5 — FastAPI Backend, CLI/TUI & Web UIs

- **FastAPI Backend (`backend/app/main.py`)**:
  - `GET /api/health` — service health check
  - `GET / PATCH /api/config`, `POST /api/config/reset`, `GET /api/samples`, `GET /api/speakers`
  - `POST /api/pipeline/run`, `POST /api/pipeline/upload` (sync execution)
  - `POST /api/pipeline/jobs`, `POST /api/pipeline/jobs/upload`, `GET /api/pipeline/jobs`, `GET /api/pipeline/jobs/{job_id}`, `POST /api/pipeline/jobs/{job_id}/cancel` (async job queue)
  - `GET /api/sessions`, `GET /api/sessions/{id}`, `GET /api/sessions/{id}/waveform`, `GET /api/sessions/{id}/layers/{layer_name}`, `PATCH /api/sessions/{id}`, `PATCH /api/sessions/{id}/actions/{task_id}`, `GET /api/sessions/{id}/export`, `POST /api/sessions/{id}/share`, `GET /api/sessions/share/{token}`, `DELETE /api/sessions/{id}`
  - `POST /api/query`, `POST /api/query/stream`, `GET /api/query/history/{session_id}`
  - `GET / POST /api/notifications`, `PATCH /api/notifications/{id}/read`
  - `GET /api/audio/{filename}`
- **CLI & TUI (`cli/main.py`)**: Run individual sublayers (1–5), full pipeline (`cli/pipeline_cli.py`), or launch **AI Layer Studio** (`cli/tui.py`).
- **Frontend Prototype (`frontend-prototype/`)**: React + TypeScript + Vite + Tailwind CSS workspace with Home timeline, Recordings index, Session workspace (**Ask**, **Audio map / Transcript**, **Summary**, **Action items**), citation-chip jump-to-moment, and Configuration bento-grid (standalone demo mode using mock data).

---

## 4. Benchmark Scores & Empirical Evaluation

All diarization and overlap benchmarks below were executed **locally on CPU** using the repository's interval-exact, label-permutation-invariant scorer:

$$\text{DER} = \frac{\text{Missed Speaker-Time} + \text{False-Alarm Speaker-Time} + \text{Confused Speaker-Time}}{\text{Reference Speaker-Time}}$$

*(Lower DER and JER are better; higher Speech F1 and Overlap F1 are better. RTF = Processing Time / Audio Duration.)*

---

### 4.1 AMI ES2005a — 4-Speaker Continuous Meeting (150 s)

- **Dataset**: First 150 s of AMI Meeting Corpus `ES2005a` (16 kHz mono PCM16, 4 speakers: `MEE017`, `MEE018`, `FEE019`, `MEO020`, **182.576 reference speaker-seconds** across 49 intervals, overlapping speech included).
- **Reference**: `Documentation/DSP/09_Clear_Meeting_Diarization_Comparison.md`

| Metric | Sherpa (`pyannote 3.0` + `TitaNet-small`, default) | NVIDIA Nemotron-3 (`v3-offline` chunked GGUF) | Delta |
|---|---:|---:|---:|
| **Reference Speakers** | 4 | 4 | — |
| **Predicted Speaker Labels** | 6 | **4** | Exact count |
| **Generated WAV Clips** | 29 | 58 | — |
| **Zero-Collar DER (overlap included)** | 30.45% | **18.93%** | **-11.52 pp (~37.8% relative)** |
| **±250 ms Collar DER (overlap included)** | 18.10% | **10.53%** | **-7.57 pp** |
| **Missed Speaker-Time** | 26.994 s | 26.379 s | -0.615 s |
| **False-Alarm Speaker-Time** | 6.756 s | 6.609 s | -0.147 s |
| **Confused Speaker-Time** | 21.841 s | **1.565 s** | **-20.276 s** |
| **DSP Elapsed Time (CPU)** | 16.24 s | **5.87 s** | **2.77× faster** |
| **Clip Format / Duration Errors** | 0 | 0 | — |

> **Key Takeaway:** Nemotron-3 cut speaker confusion from **21.84 s to 1.57 s** and reduced zero-collar DER from **30.45% to 18.93%** in **5.87 s** on CPU. *(Note: Nemotron full-attention `--offline` mode scored **31.77% DER** on ES2005a and was kept experimental.)*

---

### 4.2 AMI ES2002a — 4-Speaker Continuous Meeting & Ablation Study (150 s)

- **Dataset**: `03:00–05:30` excerpt of AMI `ES2002a` (16 kHz mono PCM16, 4 speakers: `FEE005`, `MEE006`, `MEE007`, `MEO008`, **89.99 reference speaker-seconds** across 25 word-derived intervals).
- **Reference**: `Documentation/DSP/08_AMI_Four_Speaker_150_Second_Test.md` & `Documentation/DSP/09_Clear_Meeting_Diarization_Comparison.md`

#### A. Main Backend & Threshold Comparison
| Run / Backend | Known Count? | Threshold | Predicted Labels | DSP Runtime | Zero-Collar DER | ±250 ms Collar DER |
|---|---|---:|---:|---:|---:|---:|
| **Sherpa / TitaNet-small (default)** | No | 0.9 | 9 | 17.78 s (RTF 0.119) | **26.87%** | **18.76%** |
| Sherpa / TitaNet-small (tuned) | No | 1.0 | 6 | 15.94 s | **25.34%** | **18.32%** |
| Sherpa / TitaNet-small (tuned) | No | 1.1 | 3 | 16.21 s | 38.44% | 31.98% |
| Sherpa / TitaNet-small (forced 4) | Yes (4) | 0.9 | 4 | 16.33 s | 38.44% | 31.98% |
| Nemotron-3 (chunked defaults) | No | — | 4 | — | 30.63% | 22.63% |
| Nemotron-3 (chunked 0.5 / 0.3) | No | — | 4 | — | 30.01% | 21.75% |
| Nemotron-3 (full attention 0.5 / 0.3) | No | — | 4 | — | 28.69% | 20.66% |

#### B. Alternative Embedding Ablation on ES2002a (Sherpa Clustering)
| Embedding Model | Threshold | Predicted Labels | Zero-Collar DER |
|---|---:|---:|---:|
| **TitaNet-small (Baseline)** | **0.9** | **9** | **26.87%** |
| TitaNet-large | 0.9 | 10 | 31.47% |
| TitaNet-large | 0.7 / 0.8 | 14 | 33.42% |
| WeSpeaker ResNet34-LM | 0.6 | 12 | 44.21% |
| WeSpeaker ResNet34-LM | 0.9 | 4 | 51.33% |
| English CAM++ | 0.7 | 8 | 55.90% |
| English CAM++ | 0.9 | 5 | 59.60% |

> **Key Takeaway (Honest Engineering Finding):** While Nemotron-3 excelled on `ES2005a` (18.93% DER), it had higher missed speech on `ES2002a` (28.69%–30.63% DER vs. Sherpa's 26.87%). Therefore, **Sherpa remains the default** and Nemotron-3 is exposed as a configurable backend rather than a forced replacement.

---

### 4.3 NOTSOFAR-1 Desktop Sample — 10 s Simulated CSS Mixture

- **Dataset**: 10-second simulated CSS training item from Microsoft NOTSOFAR-1 Challenge (`sample_data/css_train_set`), 2 active speakers (`speaker_1`, `speaker_3`), CPU-only execution (<1 s per run).
- **Reference**: `Documentation/DSP/21_NOTSOFAR1_Desktop_Benchmark.md`

| Input | System | DER (0 ms collar) | DER (250 ms collar) | JER | Speech F1 | Overlap F1 | Speakers Found / Ref | RTF |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| **Channel 0** | **Nemotron native** | **9.91%** | **0.32%** | **8.49%** | 97.40% | **90.11%** | 2 / 2 | 0.070 |
| Channel 0 | Sherpa ONNX | 18.87% | 13.47% | 30.11% | **99.61%** | 87.12% | 2 / 2 | 0.084 |
| Channel 0 | Single-speaker fallback | 44.26% | 41.87% | 59.84% | 98.47% | 0.00% | 1 / 2 | 0.006 |
| **7-Ch Mean** | **Nemotron native** | **9.66%** | **0.20%** | **8.27%** | 97.45% | **90.38%** | 2 / 2 | 0.056 |
| 7-Ch Mean | Sherpa ONNX | 26.61% | 21.07% | 33.05% | **98.31%** | 74.27% | 2 / 2 | 0.050 |
| 7-Ch Mean | Single-speaker fallback | 44.26% | 41.87% | 59.84% | 98.47% | 0.00% | 1 / 2 | 0.007 |

*(Caveat: This is a 10 s simulated activity-only pipeline check, not the full NOTSOFAR-1 `tcpWER` / `tcORC-WER` leaderboard evaluation.)*

---

### 4.4 57-Minute Podcast — Overlap Recovery & Gain-Normalization A/B Study

- **Dataset**: 12 manually reviewed detector-positive clips from a 57:18.62 podcast recording (**3 true simultaneous overlaps** + **9 negative controls**).
- **Bug Found & Fixed**: SpeechBrain's `separate_batch` returned unnormalized floating-point tracks with peaks around `35.5` (vs. `0.98` mixture), degrading Whisper and speaker embeddings. Applying a single shared-peak attenuation $g = \min(1, L/P)$ ($L=0.98$) with 1-second context fixed the scale without distorting relative speaker energy.
- **Reference**: `Documentation/DSP/16_Listening_Feedback_Evaluation.md` & `Documentation/DSP/19_Hosted_Podcast_Results.md`

| Measurement on Reviewed Passages | Raw Separator Output | Shared-Peak Normalized ($L=0.98$) |
|---|---:|---:|
| **Confirmed Overlaps Passing Quality Gates** | 0 / 3 | **2 / 3** |
| **Negative Controls Falsely Passing Gates** | 2 / 9 | **1 / 9** |

---

### 4.5 Automated Test Coverage & Unbenchmarked Scope

- **Automated Pytest Suite**: **517 tests collected** across `tests/` (`ai_layer`, `api_cli`, `dsp`, `experiments`, `integration`, `viewer`), plus `tests/browser/buffered-playback.test.cjs` for browser audio playback.
- **What Is Not Yet Formally Benchmarked** *(important for viva transparency)*:
  - **WER (Word Error Rate)**: End-to-end Whisper transcription runs have been verified qualitatively and structurally, but no formal WER score against an aligned human transcript reference has been computed yet.
  - **LLM Extraction Accuracy**: No human-labeled precision/recall benchmark has been run yet on extracted facts, decisions, or action items.

---

## 5. Presentation & Viva Quick-Reference

### 30-Second Opening Pitch
> *"A meeting recording tells us everything that was said, but it does not immediately tell us what matters. **Audio File** turns multi-speaker recordings or transcripts into a speaker-time timeline, a chronological transcript, structured facts, decisions, and action items, a persistent knowledge graph, and evidence-linked Q&A. Optional DSP handles sound conditioning and speaker timing; a six-sublayer AI pipeline handles transcription, identity cues, extraction, memory, summarization, and RAG—all wired through a decoupled Ports & Adapters architecture that works offline or with cloud models."*

### Key Architectural Talking Points for Examiners
1. **Why is DSP optional?** If a Google Meet `.vtt`/`.json` transcript or text is already available, re-running diarization and acoustic STT wastes compute and introduces ASR errors—our `DSPPreprocessingStep` detects native transcripts and skips straight to AI analysis.
2. **Why `SPEAKER_00` instead of real names from audio?** Acoustic diarization groups voices within a recording; it does not perform biometric identification. Real names come either from native transcript metadata or conversational cues (self-introductions/vocatives) matched against registered speaker profiles in Sublayer 2.
3. **Why did you keep Sherpa as default when Nemotron scored 18.93% DER on ES2005a?** Scientific honesty: Nemotron improved `ES2005a` by 11.52 percentage points (30.45% → 18.93% DER) and ran 2.77× faster, but scored slightly worse than Sherpa on `ES2002a` (30.01% vs. 26.87% DER) due to missed quiet speech. Keeping both behind `SpeakerInferenceBackend` lets users choose per workload.
4. **How do you test without burning API credits?** Every external boundary (DSP, STT, LLM, Database) has a deterministic `mock` adapter and local CPU/GPU alternatives (`whisper_local`, `sherpa`, `nemo_native`, `ollama`, `sqlite`), verified by 517 automated tests.
