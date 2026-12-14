# Presentation Page-by-Page Guide (Stations 01–09)

> **Purpose:** A practical walkthrough guide mapped directly to the **9 pages (stations)** of the live web presentation (`VivaDeck`). Use this to know **what is on screen**, **what to click/show**, **how to explain each page**, and **how to hand off between speakers**.
>
> **Suggested Time:** 10–12 minutes total  
> **Suggested Speaker Split:**
> - **Speaker 1:** Pages `01` (Open), `02` (Problem), `03` (Architecture) *(~3.5 min)*
> - **Speaker 2:** Page `04` (DSP) & Page `07` (Evidence) *(~3.5 min)*
> - **Speaker 3:** Page `05` (AI), Page `06` (Knowledge), Page `08` (Limits), Page `09` (Thank You) *(~4 min)*

---

## Quick Navigation & Controls Cheat Sheet

| Page | Station Label | Interactive Controls on Screen | Target Time |
| :--- | :--- | :--- | :--- |
| **01** | Open | **"Begin the walkthrough →"** button | 0:30 |
| **02** | Problem | Static two-column comparison (Mixture Plate vs. A/B/C Failures) | 1:15 |
| **03** | Architecture | **10-step scroll/click flow** across 5 nodes (`INGEST` → `INTERFACES`) | 1:45 |
| **04** | DSP | **16-stage scroll/click scope** across 5 groups (`Condition` → `Overlap`) | 2:15 |
| **05** | AI | **6-stage selector** (`13.1 STT` → `13.6 Answer`) with live flow diagrams | 2:00 |
| **06** | Knowledge | **5-layer schema selector** (`Tenancy` → `Provenance`) + Table Inspector | 1:30 |
| **07** | Evidence | Headline DER cards + Diarization Scoreboard + Robustness Probes | 1:30 |
| **08** | Limits | **Held** vs. **Pipeline Limits** + **4 Potential Extensions** | 1:00 |
| **09** | Thank You | Closing emblem + **"Return to start ↑"** | 0:15 |

---

## Page 01 — Open (`#open`)
**On Screen:** Project title (*"Multi-Speaker Conversation Intelligence: From Meeting Audio to Searchable Insights"*), subtitle (*Integrated DSP Diarization, 6-Stage AI Extraction & Evidence-Linked RAG*), team members, supervisor (Dr. Anurag Singh), date (`14/12/26`), and IIIT Naya Raipur emblem.

### How to Explain It
1. **Introduce the team & topic in one crisp sentence:**
   > *"Good morning/afternoon everyone. I'm [Name], along with [Teammates], and under the guidance of Dr. Anurag Singh, we built **Audio File**—an end-to-end multi-speaker conversation intelligence system that turns raw meeting audio or transcripts into speaker-attributed, evidence-linked, searchable knowledge."*
2. **Click "Begin the walkthrough →"** to transition smoothly into Page 02.

---

## Page 02 — Problem (`#problem`)
**On Screen:**
- **Left Plate (Dark):** Single-microphone mixture equation `x[n] = Σ sₖ[n] + n[n]` (`K sources + noise`) and an **overlap bar** showing multiple speakers talking over each other.
- **Right Column:** Three failure modes (**A. No speaker**, **B. No evidence**, **C. No memory**) with `→` arrows showing our system's answer.

### How to Explain It
1. **Point to the left equation first (physical reality):**
   > *"When one microphone records a meeting, it doesn't capture separate tracks—it captures a single combined signal `x[n]`, a mixture of `K` speakers plus background noise, often with overlapping speech. Standard speech-to-text flattens this into plain text and throws away who spoke and when."*
2. **Walk down the three failure modes (A → B → C) on the right:**
   - **A. No speaker:** *"A plain transcript tells you what was said, not who said it. We solve this with acoustic diarization and conversational identity verification—matching names only when dialogue evidence supports it."*
   - **B. No evidence:** *"Generic LLM summaries often hallucinate or drift from the original words. Every fact, decision, and action item in our system retains its exact timestamp, speaker, and verbatim quote."*
   - **C. No memory:** *"Normal summarizers treat every meeting as isolated. If Meeting 3 cancels a decision from Meeting 1, the old decision never retires. We solve this with a persistent knowledge graph (`REINFORCE`, `SUPERSEDE`, `CONTRADICT`) and an immutable audit log."*

---

## Page 03 — Architecture (`#architecture`)
**On Screen:** Interactive 10-step pipeline walkthrough grouped into 5 system blocks: `INGEST` → `DSP ENGINE` → `AI PIPELINE` → `KNOWLEDGE` → `INTERFACES`, with a live SVG diagram updating for each step.

### How to Explain It
Don't read every bullet—explain the **two big architectural ideas** while stepping through the diagram:
1. **Dual-Entry & Skippable DSP (Step 01 `Capture`):**
   > *"We designed a decoupled architecture with two entry points. If you upload raw audio (`WAV/MP4`), we preserve the original untouched and send a working copy through our DSP Engine. If you already have a native Google Meet `.vtt`/`.json` transcript or text, the pipeline **skips DSP and acoustic STT completely** and jumps straight to AI analysis—saving compute and avoiding unnecessary transcription errors."*
2. **End-to-End 10-Step Flow (Click or scroll through Steps 02–10 briefly):**
   - **DSP (`02 Condition`, `03 Diarize`):** *"Audio is standardized to 16 kHz mono, diarized into anonymous speaker tracks (`SPEAKER_00`, `SPEAKER_01`), and overlapping speech is explicitly flagged."*
   - **AI (`04 Transcribe` → `08 Summarise`):** *"Clips are transcribed with SHA-256 caching, speaker names are verified from dialogue cues, typed insights (facts, decisions, action items) are extracted, linked into the knowledge graph, and rolled into session and project summaries."*
   - **Knowledge & Interfaces (`09 Retrieve`, `10 Answer`):** *"Queries are scored by lexical/entity match, recency, and status weight (`ACTIVE = 1.0`, `SUPERSEDED = 0.35`, `RETRACTED = 0.0`), then answered strictly from retrieved evidence—or an explicit not-found."*

---

## Page 04 — DSP (`#dsp`)
**On Screen:** A 16-stage interactive DSP oscilloscope/lab (`12.1` to `12.16`) organized into 5 tabs/groups (**Condition**, **Analyse**, **Identify**, **Place**, **Overlap**) with an **Inspection scope** dark plate on the right showing a live graphic for every single step.

### How to Explain Each Graphic (Steps `12.1` – `12.16`)

#### Group 1 · Condition (`12.1` – `12.8`)
1. **`12.1` Physics of Sound (`PRESSURE → VOLTAGE`):**
   - *Graphic:* Two stacked sine waves—`pressure` (green) and `voltage` (amber)—with a label *"microphone transduces pressure → voltage"* and *"vocal folds → pitch · tract → formants"*.
   - *Say:* *"Sound starts as air-pressure waves shaped by vocal folds (pitch) and vocal tract (formants). The microphone converts those pressure changes into an electrical voltage waveform."*
2. **`12.2` Discrete Sampling (`SAMPLING · Fs`):**
   - *Graphic:* Continuous green sine wave overlaid with 25 vertical amber stems and sample dots (`n = 0`, `every 1/Fs seconds`, `t = n / Fs`).
   - *Say:* *"To process audio digitally, we sample the continuous wave every `1/Fs` seconds. Each dot is sample index `n`, which maps directly back to real time `t = n / Fs`."*
3. **`12.3` Canonical 16 kHz Processing (`NYQUIST = Fs/2 = 8 kHz`):**
   - *Graphic:* 40-bar frequency spectrum with a dashed amber **Nyquist 8 kHz** line at 40%: bars below 8 kHz are highlighted green (*"speech energy kept"*), bars above are dimmed (*"above 8 kHz discarded"*).
   - *Say:* *"We standardize to 16 kHz because its 8 kHz Nyquist limit captures human speech energy while cutting compute—and every speech model we use expects 16 kHz."*
4. **`12.4` Mono Conversion (`MONO · (L+R)/2`):**
   - *Graphic:* Three stacked waveforms: `left`, `right` (phase-shifted), and `(L+R)/2` in amber, with the note *"one channel required by VAD · STT — spatial cues are lost"*.
   - *Say:* *"Stereo channels are averaged into a single mono stream because VAD and STT expect one channel—though we note that spatial direction cues are lost."*
5. **`12.5` DC Offset Removal (`DC OFFSET REMOVED`):**
   - *Graphic:* Top waveform `before` floats above the dashed zero-line (`mean ≠ 0 — DC bias`); bottom waveform `centred` sits symmetrically on zero (`centred[n] = x[n] − mean`).
   - *Say:* *"Hardware can add a constant electrical DC offset. Subtracting the mean re-centers the waveform on zero before energy checks—this fixes electrical bias, not acoustic noise."*
6. **`12.6` Peak Normalization (`PEAK → 0.95`):**
   - *Graphic:* Top `loud` waveform crosses the dashed amber `+0.95 / −0.95 ceiling`; bottom `scaled` waveform fits cleanly inside (`× 0.95 / peak`).
   - *Say:* *"We scale peak amplitude to 0.95 full-scale so quiet and loud recordings sit in a safe dynamic range without clipping. Crucially, scaling is not denoising—noise scales up too."*
7. **`12.7` Linear vs. Anti-Aliased Resampling (`ANTI-ALIAS ↓ 16 kHz`):**
   - *Graphic:* Top shows `native rate — many samples` (49 green dots); bottom shows `after anti-alias filter — 16 kHz` (13 amber dots), with a `low-pass` box on the right (*"blocks aliasing before downsampling"*).
   - *Say:* *"Before dropping from 44.1/48 kHz down to 16 kHz, a polyphase low-pass filter removes frequencies above 8 kHz so they don't fold back as false low-frequency aliases."*
8. **`12.8` RMS Energy & dBFS (`RMS · dBFS`):**
   - *Graphic:* Speech waveform sliced into 8 dashed vertical frames above an amber bar chart showing each frame's `dB` level (`frame RMS → dBFS`).
   - *Say:* *"We slice the signal into short frames and compute root-mean-square energy in decibels (dBFS) to measure how loud each frame is."*

#### Group 2 · Analyse (`12.9` – `12.11`)
9. **`12.9` Voice Activity Detection (`VOICE ACTIVITY`):**
   - *Graphic:* Waveform overlaid with shaded green bands (`speech-active frames`), dark bands (`silence / background`), and a horizontal dashed amber `energy threshold` line.
   - *Say:* *"VAD separates speech-active frames from silence using energy thresholds or learned segmentation—detecting activity only, not words or identity."*
10. **`12.10` Discrete Fourier Transform (`FFT SPECTRUM`):**
    - *Graphic:* Left shows `time window x[n]` (green wave) `→` right shows 16 vertical amber bars `frequency bins X[k]`.
    - *Say:* *"FFT converts a short time window into frequency bins `X[k]`, showing which frequencies are active inside that frame."*
11. **`12.11` STFT & Hann Windowing (`STFT · HANN`):**
    - *Graphic:* A 16×48 time-frequency heatmap spectrogram (green/amber/white energy cells from `0 Hz` to `8 kHz`) next to a bell-shaped amber **Hann** taper curve.
    - *Say:* *"Stacking FFTs over overlapping frames forms a spectrogram. Each frame is tapered with a smooth Hann window so sharp frame edges don't leak false frequencies."*

#### Group 3 · Identify (`12.12` – `12.13`)
12. **`12.12` Speaker Embeddings (`EMBEDDING SPACE`):**
    - *Graphic:* 2D scatter plot of 26 colored dots (green, amber, blue) across a grid, labeled `192-D or 512-D per region` and `acoustic vector — not a name`.
    - *Say:* *"Each speech region is projected into a 192-D or 512-D acoustic vector. Similar voices land near each other, but these points are purely acoustic—still not human names."*
13. **`12.13` Diarization Backends & Clustering (`CLUSTERING · d = 1 − cos`):**
    - *Graphic:* Same scatter plot now enclosed by three dashed cluster circles around the centroids, labeled `complete-linkage · threshold tuned on dev data` and `too high → merge · too low → split`.
    - *Say:* *"We cluster embeddings using cosine distance (`d = 1 − cos`) with Sherpa (`pyannote 3.0 + TitaNet-small`) as default and optional Nemotron-3. Tuning the threshold balances over-merging vs. over-splitting."*

#### Group 4 · Place (`12.14` – `12.15`)
14. **`12.14` Timestamp-Preserving Timeline (`SPEAKER TIMELINE`):**
    - *Graphic:* Three horizontal tracks (`SPEAKER_00`, `SPEAKER_01`, `SPEAKER_02`) with colored segment blocks and amber blocks where `amber = overlap flagged`, keeping `0 s — original timestamps kept`.
    - *Say:* *"Clusters become a chronological timeline of anonymous speaker tracks (`SPEAKER_00`, `01`, `02`) with original timestamps preserved and overlaps highlighted in amber."*
15. **`12.15` Overlap Detection (`OVERLAP INTERVAL`):**
    - *Graphic:* Two overlapping bars (`a → b` in green, `c → d` in amber) with a dashed white intersection box (`o = max(0, min(b, d) − max(a, c)) > 0`).
    - *Say:* *"Whenever two speaker intervals intersect, both labels are preserved and the intersection is explicitly flagged as overlapping speech rather than discarded."*

#### Group 5 · Overlap (`12.16`)
16. **`12.16` Experimental Overlap Separation (`SEPARATION GATE`):**
    - *Graphic:* Top `mixed` waveform → `attempted separation (SepFormer)` + badge `CONFIDENCE GATE — 2 / 3 PASS` → two separated waveforms below (`voice A` in green, `voice B` in amber).
    - *Say:* *"We also tested SepFormer source separation on overlapping speech. Fixing an unnormalized amplitude bug (peak `~35.5 → 0.98`) raised confirmed overlap gate passes from `0/3` to `2/3`—kept clearly marked as experimental."*

---

## Page 05 — AI (`#ai`)
**On Screen:** Interactive 6-stage AI Pipeline (`13.1 STT` → `13.6 Answer`) with a live SVG flow diagram on the right.

### How to Explain It
Click through the 6 stages one by one (`15–20 seconds` each):
1. **13.1 STT (`Transcribe`):** *"Audio clips are transcribed (Whisper / Faster-Whisper / cloud STT with SHA-256 caching), sorted chronologically, and adjacent same-speaker turns are stitched while keeping overlap flags."*
2. **13.2 Verify (`Speaker Verification`):** *"Look at the diagram: `SPEAKER_00` only becomes `Arjun M.` if there is explicit contextual proof like a self-introduction or profile match. A stray name mention in conversation is rejected—unresolved speakers stay anonymous."*
3. **13.3 Extract (`Structured Extraction`):** *"Each utterance is mapped into typed units—facts, decisions, or action items—with owner, deadline, and a mandatory verbatim citation (`utt_042`)."*
4. **13.4 Remember (`Knowledge Graph`):** *"New units are compared against prior project memory (`REINFORCE`, `SUPERSEDE`, `CONTRADICT`, `ELABORATE`). When a new decision replaces an old one, the old unit's status becomes `superseded` and an immutable `change_log` entry records why."*
5. **13.5 Summarise (`Multi-Level Summaries`):** *"Generates both a per-session summary (decisions, open questions) and a rolling project summary across sessions."*
6. **13.6 Answer (`Evidence-Linked RAG`):** *"Questions are answered using weighted retrieval and graph-edge traversal—always returning verbatim citations, or an explicit `not-found` if evidence is missing."*

---

## Page 06 — Knowledge (`#knowledge`)
**On Screen:** Title *"13 tables, zero lost evidence"*. Left column: 5 clickable schema layers (`Tenancy & Registry`, `Sessions & Transcripts`, `Knowledge Graph`, `Multi-Session Summaries`, `DSP & Run Provenance`). Right column: Live Table Inspector + Retrieval Status Weights (`ACTIVE 1.00`, `FLAGGED 0.70`, `SUPERSEDED 0.35`, `RETRACTED 0.00`).

### How to Explain It
1. **Click through 2–3 key layers on the left (especially `Knowledge Graph`):**
   > *"All pipeline outputs live in a **13-table SQLite database** organized into five clean layers:"*
   - **Tenancy & Registry:** *"Isolates data per `user` and `workspace`, and stores `projects` and registered `speakers`."*
   - **Sessions & Transcripts:** *"Stores every meeting `session` and verbatim timestamped `utterances`."*
   - **Knowledge Graph (Core Memory):** *"Our `SimilarityMatcher (≥ 0.85)` and `RelationshipClassifier` connect `content_units` via typed `edges` and log every status change in an immutable `change_log`."*
   - **Summaries & Provenance:** *"Stores `session_summaries`, rolling 10-session `project_summaries`, `dsp_artifacts`, and `pipeline_runs`."*
2. **Point to the Status Weights on the bottom right:**
   > *"When RAG retrieves knowledge, `ACTIVE` units have weight `1.00`, `FLAGGED` `0.70`, `SUPERSEDED` drops to `0.35`, and `RETRACTED` is `0.00`—so outdated decisions don't dominate current answers, yet remain traceable."*

---

## Page 07 — Evidence (`#evidence`)
**On Screen:** Three headline KPI cards (`18.93%` AMI ES2005a, `26.87%` AMI ES2002a, `5.99%` Exp 1), a **Diarization Benchmarks (0–50% DER)** bar table, **Robustness Probes (Exp 2)**, and **How to read these** notes.

### How to Explain It
1. **Clarify what DER means right away (prevents viva confusion):**
   > *"All benchmarks were measured locally on CPU using our interval-exact, permutation-invariant scorer. **DER (Diarization Error Rate)** measures speaker timing and attribution error—lower is better—and never measures word accuracy (WER)."*
2. **Walk through the key findings:**
   - **Exp 1 (30 s annotated):** *"Our learned diarizer achieved **5.99% zero-collar DER** (and **0.00%** with a standard ±250 ms collar), compared to **49.57%** for a single-speaker energy-VAD fallback."*
   - **AMI Corpus (150 s, 4 speakers):** *"On `ES2005a`, **NVIDIA Nemotron-3** achieved **18.93% DER** in `5.87 s` CPU (37.8% better than Sherpa's `30.45%`). However, on `ES2002a`, Nemotron missed quiet speech (`30.01%` vs. Sherpa's `26.87%`), which is why **Sherpa remains our default**."*
   - **Exp 2 Robustness & Exp 5 NOTSOFAR:** *"Under 3% amplitude, 15 dB SNR noise, and 48 kHz stereo→mono downsampling, DER stayed bounded between **6.13% and 10.14%**. On NOTSOFAR 10 s mixtures, Nemotron reached **9.66% mean DER** and **90.1–90.4% Overlap F1**."*

---

## Page 08 — Limits (`#limits`)
**On Screen:** Two side-by-side panels (**Held** vs. **Pipeline Limits**) and a bottom 4-column **Potential extensions** grid.

### How to Explain It
> *"To be completely transparent about what we delivered and where the boundaries are:"*
1. **Held (Left):** *"We delivered the complete end-to-end Unified Pipeline, skippable DSP for native transcripts, measured CPU diarization, evidence-linked RAG with the 13-table knowledge graph, and full-stack interfaces (FastAPI + React Web UI, CLI/TUI, and DSP Viewers)."*
2. **Pipeline Limits (Right):** *"Dense simultaneous speech still challenges ASR; acoustic clustering groups voices without biometric proof; quiet edge segments can clip; and LLM context drift is mitigated—not eliminated—via chunking and mandatory citations."*
3. **Potential Extensions (Bottom):** *"Next steps are formal WER & extraction P/R/F1 evaluation on held-out human-annotated transcripts, live streaming with Meet/Zoom OAuth bots, scaling to PostgreSQL + pgvector HNSW, and full PII masking/encryption."*

---

## Page 09 — Thank You (`#close`)
**On Screen:** *"Thank You"*, IIIT Naya Raipur emblem, and **"Return to start ↑"** button.

### How to Explain It
> *"That concludes our walkthrough of **Audio File**. We're happy to take any questions or run a live demo of the web workspace."*

---

## Likely Viva / Panel Questions & Quick Answers

- **Q1: Why not always run DSP on everything?**  
  *A: If a trusted native transcript (like Google Meet `.vtt`/`.json`) already exists, re-running acoustic STT wastes compute and can introduce transcription errors. Our skippable-DSP design bypasses Layer 1 cleanly.*
- **Q2: Why keep Sherpa as default if Nemotron scored 18.93% on ES2005a?**  
  *A: Because on ES2002a, Nemotron missed quiet speech and scored worse (`30.01%` vs. Sherpa's `26.87%`). Sherpa is more consistent across varying volume levels, while Nemotron is available as an optional fast backend.*
- **Q3: Does your system do biometric voiceprint identification?**  
  *A: No—intentionally. Acoustic embeddings only produce anonymous clusters (`SPEAKER_00`). Real names are bound only from conversational evidence (self-introductions, vocatives, registered profiles), and uncertain speakers remain anonymous.*
- **Q4: How do you prevent LLM hallucinations in summaries and Q&A?**  
  *A: Every extracted unit requires a verbatim `utterance_id` citation, retrieval weights down-rank `SUPERSEDED` (`0.35`) and block `RETRACTED` (`0.00`) units, and Stage 6 returns an explicit `not-found` when no supporting evidence exists.*
