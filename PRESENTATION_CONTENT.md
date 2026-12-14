# Multi-Speaker Conversation Intelligence: From Meeting Audio to Searchable Insights

> **Minor Project Presentation** · **Branch:** `integrate/unified-pipeline` · **16 kHz · mono · evidence preserved**

---

## 01 / Open

**Multi-Speaker Conversation Intelligence: From Meeting Audio to Searchable Insights**  
Integrated DSP Diarization, 6-Stage AI Extraction & Evidence-Linked RAG

- **Group Members:**
  - Prithviraj Singh Chauhan
  - Madhv Joshi
  - Raj Chaudhary
- **Supervisor:** Dr. Anurag Singh (ECE)
- **Date:** `14/12/26`
- **Institute:** Dr. Shyama Prasad Mukherjee International Institute of Information Technology, Naya Raipur  
  *(IIIT Naya Raipur)*

> **How to open (20 sec):** *"A meeting recording captures everything that was said, but finding out who decided what—and why—still takes manual effort. Our project turns raw meeting audio or transcripts into a speaker-attributed timeline, structured decisions and action items, a cross-session memory graph, and cited answers to natural-language questions."*

---

## 02 / Problem

### A meeting is a mixture — and raw text loses context

One microphone records every voice at once. Flattening that audio into plain text throws away **who** spoke, **when** they spoke, and **how sure** we are.

```text
x[n] = s₁[n] + s₂[n] + … + sₖ[n] + n[n]
```

- `x[n]` — Discrete microphone signal
- `sᵢ[n]` — Voice of speaker *i* (overlapping speech occurs when multiple `sᵢ[n]` are active at once)
- `n[n]` — Background noise and room acoustics

#### Three Failure Modes We Solve

| Failure Mode | Why It Matters | Our Solution |
| --- | --- | --- |
| **A — No Speaker** | A plain transcript shows *what* was said, never *who* said it. | Acoustic diarization + conversational identity verification (from dialogue cues, not guesswork). |
| **B — No Evidence** | AI summaries often hallucinate or drift away from the original words. | Every fact, decision, and task keeps its exact timestamp, speaker, and verbatim quote. |
| **C — No Memory** | Each meeting starts from zero, and old decisions never retire. | A persistent knowledge graph (`REINFORCE`, `SUPERSEDE`, `CONTRADICT`) with an audit log. |

---

## 03 / Architecture (What Happens & Why)

### Decoupled, Skippable-DSP Pipeline

We separated **Audio Processing (DSP)**, **AI Reasoning**, and **Storage** behind clean contracts.  
**Why?** So we can swap local models vs. cloud APIs without rewriting core logic—and **skip audio processing completely** when a trusted transcript (like a Google Meet `.vtt`/`.json`) is already available.

```text
Audio (.wav) ──► [ Optional DSP: Normalize → Diarize → Cut Clips ] ──┐
                                                                      ├──► [ 6-Stage AI Pipeline ] ──► [ SQLite Knowledge Graph ] ──► [ API / CLI / Web UI ]
Meet Transcript / Text ──────── (Skips DSP & Acoustic STT) ──────────┘
```

#### Five Functional Areas

| Area | What It Does | Status |
| --- | --- | --- |
| **A · Ingestion** | Accepts raw audio, Google Meet transcripts (`.vtt`/`.json`), or plain text while preserving the original file. | `IMPLEMENTED` |
| **B · DSP Engine** | Conditions audio (16 kHz mono), detects speech & speaker turns, flags overlaps, and cuts timestamped clips. | `IMPLEMENTED & MEASURED` |
| **C · AI Pipeline** | 6-stage pipeline: Transcribe → Verify Speakers → Extract Insights → Update Memory → Summarize → Answer Q&A. | `IMPLEMENTED` |
| **D · Knowledge Store** | 13-table SQLite database storing sessions, utterances, knowledge units, relationship edges, summaries, and run provenance. | `IMPLEMENTED` *(PostgreSQL+pgvector is future scale-up)* |
| **E · Interfaces** | FastAPI REST/SSE backend, connected React web workspace, interactive CLI & Terminal UI (TUI), and DSP viewers. | `IMPLEMENTED` |

> **What to say to the panel:** *"Our pipeline has two entry points: if we only have raw audio, DSP cleans it and finds who spoke when; if we already have a Google Meet transcript, we skip audio processing and go straight to AI analysis. Both paths feed the same 6-stage AI pipeline and SQLite knowledge store."*

---

## 04 / DSP Engine (What It Does & Why)

### Turning raw sound into a speaker-time timeline

Most of the DSP work is **careful signal conditioning and honest uncertainty**—not blindly trusting one model.

#### 1. Signal Conditioning (Why: make any recording safe for speech models)
- **16 kHz Mono Conversion:** Standardizes stereo/high-rate audio to 16 kHz mono (8 kHz Nyquist captures human speech) while keeping the original file untouched.
- **DC Offset Removal & Peak Normalization:** Centers the waveform around zero (`mean = 0`) and scales peaks to `0.95` so quiet and loud recordings sit in a consistent dynamic range. *(Note: normalizing is not denoising—it scales noise too.)*
- **Anti-Aliased Resampling:** Uses polyphase filtering when downsampling so high frequencies do not fold into false low-frequency artifacts.

#### 2. Speech & Speaker Diarization (Why: find *when* and *who* without knowing names)
- **Energy VAD:** Measures short-time frame energy (RMS / dBFS) to separate speech from silence. Used as a fast single-speaker fallback, or diagnostically alongside neural models so quiet voices are not dropped.
- **Two Configurable Neural Backends:**
  1. **Sherpa (Default):** `pyannote 3.0` segmentation + `TitaNet-small` voice embeddings + cosine-distance complete-linkage clustering.
  2. **NVIDIA Nemotron-3 (`v3-offline` GGUF, Optional):** Direct neural speaker-activity prediction (up to 8 channels), naturally handling overlapping speakers on CPU without clustering.
- **Honest Labels:** Acoustic diarization outputs anonymous labels (`SPEAKER_00`, `SPEAKER_01`, ...), **not** real names.

#### 3. Overlap Handling & Clip Export (Why: preserve uncertainty instead of hiding it)
- **Overlap Flagging:** When two speakers talk at once, both labels and intervals are retained and flagged (`is_overlap = True`).
- **Timestamped Clips:** Exports ordered `.wav` clips with exact `start_time` / `end_time` so downstream AI and the UI can link every insight back to the exact audio moment.
- **Experimental Overlap Separation:** Tested SepFormer source separation. Fixing an unnormalized output-amplitude bug (`peak ~35.5` → shared-peak `0.98`) improved confirmed overlap gate passes from **0/3 to 2/3**, though it remains experimental.

---

## 05 / Six-Stage AI Pipeline (What Happens & Why)

Each stage takes a typed input and produces a typed output. Every stage supports **cloud APIs** (Gemini with automatic rate-limit model rotation, OpenAI, Groq, Deepgram), **local models** (`faster-whisper`, `ollama`), or **offline deterministic mocks** for $0 testing.

| Stage | What Happens | Why We Do It |
| --- | --- | --- |
| **1. Transcribe** | Converts timestamped audio clips to text (or parses native Meet transcripts directly), caches by audio SHA-256, and stitches adjacent same-speaker turns. | Produces a clean, chronological transcript without re-transcribing identical audio or losing timestamps. |
| **2. Verify Speakers** | Checks conversational cues (self-introductions like *"Hi, I'm..."*, direct vocatives) against registered speaker profiles. | Maps `SPEAKER_00` to real names **only when dialogue evidence supports it**; otherwise keeps them anonymous. |
| **3. Extract Insights** | Normalizes pronouns (*"I'll handle it"* → explicit owner + task when context supports it) and extracts **facts, decisions, action items**, and speaker influence metrics. | Turns unstructured chatter into actionable, structured records linked to verbatim source utterances. |
| **4. Remember (Memory)** | Compares new units against past sessions (cosine similarity) and classifies relationships: `NOVEL`, `REINFORCE`, `SUPERSEDE`, `CONTRADICT`, or `ELABORATE`, logging changes in `change_log`. | Prevents stale decisions from living forever—when a decision changes in Meeting 3, Meeting 1's decision is marked `superseded`. |
| **5. Summarize** | Generates a **Session Summary** (highlights, decisions, open questions) and updates a rolling **Project Summary** across recent sessions. | Gives stakeholders an instant overview without reading the full transcript. |
| **6. Answer (RAG Q&A)** | Analyzes user query intent, retrieves top-k active units, traverses relationship edges (e.g., finding the newer superseding decision), and answers with **verbatim citations**—or returns an explicit *"not found"* message. | Guarantees grounded, verifiable answers and prevents the AI from inventing information not in the meetings. |

---

## 06 / Knowledge & Evidence Chain

### Why examiners can trust the output

A summary or answer is only trustworthy if you can trace it back to the exact spoken words and timestamp.

#### 7-Link Provenance Chain
```text
Workspace/Project → Session → Speaker → Utterance (start/end + verbatim quote) → Content Unit (fact/decision/task) → Relationship Edge → Audit Log
```

#### Intent- & Status-Aware Retrieval
When answering a question, retrieved knowledge units are scored using lexical overlap, keyword hits, entity/intent alignment, and status weighting:
```text
final_score = min(1.0, (0.4 × lexical_overlap + 0.4 × keyword_score + entity_boost + intent_boost) × status_weight)
```
- `ACTIVE` = `1.0` | `FLAGGED` = `0.70` | `SUPERSEDED` = `0.35` *(or `0.90` for historical queries, and still traversable via edges)* | `RETRACTED` = `0.0`

**Persistence Status:** Active runtime persists all 13 relational/knowledge tables (sessions, utterances, content units, edges, change log, summaries, DSP artifacts, pipeline runs) in **SQLite** by default, with an in-memory mock for fast unit tests and **PostgreSQL + pgvector** as the future multi-user scale-up target.

---

## 07 / Benchmark Scores & Measured Evidence

All diarization benchmarks were run **locally on CPU** using our interval-exact, label-permutation-invariant scorer.  
*(**DER** = Missed + False-Alarm + Confused Speaker-Time ÷ Reference Speaker-Time. Lower is better. DER measures speaker timing/attribution, **not** word accuracy/WER.)*

### 1. Real 4-Speaker Continuous Meetings (AMI Corpus, 150 s each)

| Benchmark Recording | System / Backend | Predicted Labels (Ref: 4) | DER (0 ms collar) | DER (±250 ms collar) | CPU Runtime |
| --- | --- | ---: | ---: | ---: | ---: |
| **AMI ES2005a** *(150 s, 182.6 spk-s, overlap)* | Sherpa (`pyannote 3.0` + `TitaNet-small`) | 6 | 30.45% | 18.10% | 16.24 s |
| **AMI ES2005a** *(same recording)* | **NVIDIA Nemotron-3 (`v3-offline` GGUF)** | **4** | **18.93%** *(-11.52 pp)* | **10.53%** | **5.87 s** *(2.77× faster)* |
| **AMI ES2002a** *(150 s, 90.0 spk-s, overlap)* | **Sherpa (default, thresh 0.9)** | 9 | **26.87%** | **18.76%** | 17.78 s *(RTF 0.119)* |
| **AMI ES2002a** *(same recording)* | Nemotron-3 (`v3-offline` / tuned) | 4 | 30.63% / 30.01% | 22.63% / 21.75% | — |

> **Why Sherpa stayed the default:** On `ES2005a`, Nemotron-3 cut speaker confusion from `21.84 s` to `1.57 s` and reduced DER by **37.8% relative** (`30.45%` → `18.93%`). However, on `ES2002a`, Nemotron missed more quiet speech (`30.01%–30.63%` vs. Sherpa's `26.87%`). Keeping both behind one interface lets us choose per workload instead of hiding regressions.

### 2. Controlled & Multi-Channel Benchmarks

| Experiment | Input / Scope | System | DER (0 ms) | DER (250 ms) | Other Key Metrics |
| --- | --- | --- | ---: | ---: | --- |
| **2-Speaker Annotated** | 30 s meeting, overlap present | Energy-VAD Fallback vs. **Learned Diarizer** | 49.57% → **5.99%** | 46.39% → **0.00%** | Robustness probes: `9.65%`–`10.14%` DER |
| **NOTSOFAR-1 Desktop** | 10 s simulated CSS (Ch 0 / 7-ch mean, 2 spk) | **Nemotron native** vs. Sherpa ONNX | **9.91% / 9.66%** vs. 18.87% / 26.61% | **0.32% / 0.20%** vs. 13.47% / 21.07% | Nemotron: **8.27–8.49% JER**, **90.1–90.4% Overlap F1**, **0.056–0.070 RTF** |
| **57-Min Podcast Overlap** | 12 reviewed clips (3 overlaps, 9 controls) | Raw Separator vs. **Shared-Peak Norm ($L=0.98$)** | — | — | Confirmed overlap gate passes: `0/3` → **`2/3`**; false accepts: `2/9` → **`1/9`** |

### 3. Automated Test Suite
- **`pytest -q` (current workspace):** `497 passed, 7 skipped, 16 failed` *(the 16 failures are localized to `tests/viewer/` & `tests/experiments/` config-path assumptions and 2 mock/config assertions; core `dsp`, `database`, `integration`, and `api_cli` suites are covered)*.

---

## 08 / Pipeline Limits

### Delivered vs. Inherent Pipeline Limits

| Held & Working Today (✓) | Pipeline Limits (–) |
| --- | --- |
| End-to-end **Unified Pipeline** (DSP → 6-stage AI → SQLite) | **Dense Overlap:** Gated separator (`2/3` pass) limits bleed |
| **Skippable DSP** for native Meet transcripts & raw text | **Acoustic Clustering:** Groups voices; names rely on cues |
| **Measured CPU diarization** (Sherpa + optional Nemotron-3) | **Quiet Speech & Chunks:** Edge segments may clip in STT |
| **Evidence-linked RAG** & 13-table SQLite knowledge graph | **LLM Context & Drift:** Mitigated via chunking & citations |
| **Full-Stack Interfaces** (FastAPI + connected React Web UI, CLI/TUI & DSP Viewers) | — |

---

## 09 / Close

### A complete, end-to-end evidence-preserving conversation intelligence system.

With measured multi-speaker DSP benchmarks, a decoupled 6-stage AI pipeline, durable SQLite persistence, and working API/CLI/UI surfaces—our core engineering contribution is **preserving verifiable evidence across every hop** rather than hiding uncertainty behind black-box summaries.

*Thank you · Questions welcome*

---

- **Repository:** [PrithvirajSinghChauhan8444 / Audio_File](https://github.com/PrithvirajSinghChauhan8444/Audio_File)
- **Team:** Madhv Joshi · Prithviraj Singh Chauhan · Raj Chaudhary
- **Supervisor:** Dr. Anurag Singh (ECE) · **Panel:** Dr. Bipin Chandra Mandi · Dr. Maifuz Ali
