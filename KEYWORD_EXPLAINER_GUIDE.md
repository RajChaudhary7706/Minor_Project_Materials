# Keyword & Design-Choice Explainer Guide

> **Purpose:** Plain-English definitions and **"Why did we choose this?"** explanations for every key technical term across **DSP**, **Database**, and **AI + RAG** in the **Audio File** presentation.

---

## 1. DSP & Diarization (`src/dsp/`)

| Term / Choice | What It Means | Why We Selected / Designed It This Way |
| :--- | :--- | :--- |
| **Canonical 16 kHz Sampling (`Fs = 16,000 Hz`)** | Captures 16,000 amplitude samples per second (`t = n / Fs`). | Speech models (`pyannote 3.0`, `TitaNet`, `Whisper`) are trained on **16 kHz** audio. Using 44.1 kHz or 48 kHz (music/video rates) triples data size without helping speech recognition. Original files are still archived untouched. |
| **8 kHz Nyquist Limit (`Fs / 2 = 8 kHz`)** | The highest frequency a 16 kHz signal can represent without aliasing is half the sampling rate (**8 kHz**). | Almost all human speech intelligibility (fundamental pitch + vocal-tract formants + consonants) sits below **8 kHz**, so 16 kHz preserves speech while cutting compute. *(Note: upsampling cannot recover lost high frequencies.)* |
| **Anti-Aliased Polyphase Resampling** | Applies a low-pass filter before downsampling so frequencies above 8 kHz don't fold back ("alias") into false low frequencies. | Linear resampling is fast for unit tests, but **polyphase anti-aliasing** prevents spectral distortion on real 44.1/48 kHz recordings feeding neural diarizers and STT. |
| **Mono Conversion (`(L + R) / 2`)** | Averages stereo channels into one single acoustic stream. | Baseline VAD, diarizers, and Whisper expect single-channel audio. *(Trade-off: spatial cues are lost and out-of-phase channels can partially cancel.)* |
| **DC Offset Removal (`x[n] − mean`)** | Subtracts the global mean to center the waveform strictly at zero. | Cheap microphones/ADC hardware often add a constant electrical bias; centering prevents false frame-energy and peak-detection readings. *(Does not remove acoustic noise.)* |
| **Peak Normalization (`0.95` Full-Scale)** | Scales the waveform so its highest peak sits at `0.95` (`normalized[n] = 0.95 × centered[n] / peak`). | Keeps quiet and loud recordings in a consistent dynamic range without clipping (`1.0`). **Crucial caveat:** Normalization is **not** denoising—it amplifies background noise along with quiet speech. |
| **RMS Energy & dBFS** | Root-mean-square energy per short frame converted to decibels relative to full scale (`20 · log₁₀(max(RMS, ε))`). | Gives a logarithmic energy curve used by baseline energy VAD to separate speech frames from silence. |
| **Voice Activity Detection (VAD)** | Classifies short frames into speech vs. silence/noise using adaptive energy thresholds or learned segmentation. | Avoids wasting diarization/STT compute on silence. *(Caveat: energy VAD struggles with loud background noise, very quiet speech, or reverberation.)* |
| **FFT / STFT & Hann Windowing** | Converts time-domain audio frames into frequency spectra over time (`X[k]`), tapered with a smooth bell-shaped **Hann window** (`w[n] = 0.5(1 − cos(2πn/(N−1)))`). | Sudden frame edges create artificial frequency spikes ("spectral leakage"); the Hann taper suppresses those artifacts so spectrograms and neural features stay clean. |
| **192-D or 512-D Speaker Embedding** | A fixed-length vector (`ℝ¹⁹²` or `ℝ⁵¹²`) produced by a neural network (e.g., `TitaNet-small`) summarizing a voice's acoustic traits. | Raw audio varies in length; projecting every speech segment into a 192-D/512-D vector lets us compare voices mathematically. **Crucial caveat:** An embedding is an acoustic signature, **never** a person's real name. |
| **Cosine Distance & Complete-Linkage Clustering** | Measures voice dissimilarity via angle (`d(a,b) = 1 − (a·b)/(‖a‖‖b‖)`) and merges clusters using maximum pairwise distance. | Speaker volume shouldn't change identity—cosine distance compares direction, not magnitude. Complete linkage avoids chaining dissimilar voices together; threshold tuning balances over-merging vs. over-splitting. |
| **Sherpa (Default) vs. NVIDIA Nemotron-3** | **Sherpa** (`pyannote 3.0` + `TitaNet-small` + clustering) vs. **Nemotron-3** (GGUF predicting up to 8 channels directly on CPU). | **Sherpa stays default** because while Nemotron was 37.8% better on AMI ES2005a (`18.93%` vs `30.45%` in `5.87 s`), it missed quiet speech on ES2002a (`30.01%` vs Sherpa's `26.87%`). |
| **Overlap Detection (`is_overlap = True`)** | Flags intervals where two speakers intersect (`max(0, min(b,d) − max(a,c)) > 0`) and keeps both speaker labels. | Instead of silently dropping one speaker during crosstalk, we preserve uncertainty explicitly for downstream UI and ASR. |
| **Experimental Overlap Separation (`SepFormer` & `SI-SDR`)** | Separates mixed voices into cleaner tracks; measured by **SI-SDR** (Scale-Invariant Signal-to-Distortion Ratio in dB). | Fixing an unnormalized output peak bug (`~35.5 → 0.98`) raised confirmed overlap gate passes from `0/3` to `2/3` (false accepts `2/9 → 1/9`), though mixed clips remain hard for ASR. |
| **DER, Collar (±250 ms), JER & Overlap F1** | **DER** = `(missed + false-alarm + speaker-confusion) / reference speech time`. **±250 ms collar** forgives tiny boundary jitter; **0 ms** is strict. | DER measures **who spoke when**, **not word accuracy (WER)**. Reporting both `0 ms` and `±250 ms` collars (plus `JER` and `Overlap F1` on NOTSOFAR) gives an honest timing benchmark. |

---

## 2. Database & Knowledge Graph (`src/database/`)

| Term / Choice | What It Means | Why We Selected / Designed It This Way |
| :--- | :--- | :--- |
| **13-Table SQLite Architecture** | Local relational + graph store across 5 layers (`Tenancy`, `Sessions`, `Knowledge Graph`, `Summaries`, `Provenance`). | Zero-setup, single-file local persistence that runs offline on CPU without external DB servers—while clean repository interfaces allow scaling to **PostgreSQL + pgvector** later. |
| **Tenancy & Registry (`users`, `workspaces`, `projects`, `speakers`)** | Hierarchical isolation boundary grouping projects and registered speaker profiles per workspace. | Ensures RAG retrieval and speaker matching never leak data across different teams or projects. |
| **Verbatim Provenance (`sessions`, `utterances`, `utterance_id`)** | Every spoken turn is stored with `start_time`, `end_time`, `speaker_id`, and exact verbatim text. | Every extracted fact, decision, or action item links back to an `utterance_id`, making every AI claim auditable against the original audio/transcript. |
| **Content Units (`content_units`)** | Normalized atomic knowledge items typed as `fact`, `decision`, `action_item`, `speaker_profile_summary`, or `stance`. | Turning walls of transcript text into typed units makes decisions, owners, and deadlines directly queryable. |
| **SimilarityMatcher (`≥ 0.85`) & RelationshipClassifier** | Compares new units against prior records (`≥ 0.85` similarity) and creates typed `edges`: `NOVEL`, `REINFORCE`, `SUPERSEDE`, `CONTRADICT`, `ELABORATE`. | Real projects evolve over multiple meetings. Typed edges track *how* knowledge changed instead of overwriting history or keeping conflicting facts equal. |
| **Immutable `change_log`** | Append-only audit table recording `entity_type`, `entity_id`, `field`, `old`, `new`, `confidence`, `reasoning`, and `timestamp`. | When a decision is `superseded` or `retracted`, you can always trace *when* it changed and *why*—critical for accountability. |
| **Multi-Session Summaries (`session_summaries`, `project_summaries`)** | Stores per-meeting narrative + up to 10 highlights, plus a rolling summary across the last 10 sessions (up to 15 milestones). | Gives users instant high-level context without re-reading every transcript, while staying linked to underlying source IDs. |
| **Provenance Tables (`dsp_artifacts`, `pipeline_runs`)** | Logs 16 kHz metadata, speaker segments, overlap flags, WAV clip paths, model/provider used, and run timings. | Makes every pipeline run reproducible and debuggable. |

---

## 3. AI + RAG Pipeline (`src/ai_layer/`)

| Term / Choice | What It Means | Why We Selected / Designed It This Way |
| :--- | :--- | :--- |
| **Dual-Entry & Skippable DSP** | Raw audio enters DSP → STT; native Meet `.vtt`/`.json` transcripts or plain text skip DSP & acoustic STT. | Re-running acoustic STT on an already-clean transcript wastes compute and adds transcription errors. Decoupling Layer 1 lets both paths share the exact same 6-stage AI pipeline. |
| **SHA-256 Audio Caching & Turn Stitching** | Caches STT results by the audio clip's SHA-256 hash and merges consecutive turns from the same speaker. | Re-running experiments or UI inspections costs **$0** on cached clips, and stitching adjacent turns gives the LLM coherent context while keeping overlap flags intact. |
| **Conversational Speaker Identity Verification (Stage 13.2)** | Maps `SPEAKER_00` → real name only via self-introductions (`"Hi, I'm..."`), direct vocatives, and registered profiles. | Acoustic embeddings alone aren't names, and stray mentions in conversation (*"Did Arjun send it?"*) shouldn't mislabel the speaker. Unverified speakers safely stay anonymous. |
| **Pronoun Normalization & Structured Extraction (Stage 13.3)** | Resolves implicit pronouns (`"I'll handle it"` → `Owner: Arjun`) only when conversationally supported, and attaches verbatim citations. | Makes action items and decisions self-contained and actionable without losing their exact source quote. |
| **Status-Weighted Hybrid Retrieval (Stage 13.6)** | Scores candidate units using lexical, keyword, entity, and intent signals multiplied by recency and status weight: `ACTIVE = 1.00`, `FLAGGED = 0.70`, `SUPERSEDED = 0.35`, `RETRACTED = 0.00`. | Prevents outdated or retracted decisions from outranking current decisions in RAG answers, while still allowing historical lookup if needed. |
| **Graph-Edge Traversal in RAG** | Follows `SUPERSEDE` / `CONTRADICT` / `REINFORCE` edges from retrieved units to connected nodes. | If a user asks about an old topic, traversing `SUPERSEDE` edges automatically surfaces the **newer decision that replaced it**. |
| **Evidence-Only Answering & `not-found` Fallback** | The answer generator composes responses strictly from retrieved units + verbatim utterances, or returns an explicit `not-found`. | Eliminates "helpful" LLM hallucinations when the meeting never actually covered the user's question. |
