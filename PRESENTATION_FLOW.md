# Minor Project Presentation Flow & Speaking Script (10–12 Minutes)

> **Goal:** Explain *what* happens at each stage and *why* we designed it that way—clear, logical, and free of code/file-path clutter.  
> **Team:** Prithviraj Singh Chauhan · Madhv Joshi · Raj Chaudhary  
> **Suggested Split:** **Speaker 1** (Problem, Solution & Architecture) → **Speaker 2** (DSP & Diarization) → **Speaker 3** (AI Pipeline, Knowledge Graph, Benchmarks & Demo)

---

## Flow Overview (8 Steps)

```text
1. Hook & Problem Statement (1.5 min)
2. Proposed Solution & Core Idea (1 min)
3. High-Level Architecture — Dual Entry & Decoupling (1.5 min)
4. Stage A: DSP Engine — Cleaning & Diarization (2 min)
5. Stage B: 6-Layer AI Pipeline & Knowledge Graph (2.5 min)
6. Walkthrough Example — Tracing One Meeting End-to-End (1 min)
7. Benchmark Scores & What We Measured (1.5 min)
8. Conclusion, Honest Scope & Future Work (1 min)
```

---

## Step 1 · Hook & Problem Statement *(~1.5 min · Speaker 1)*

**Show:** Slide `01 / Open` → Slide `02 / Problem`

**What to say:**
- **Start with the real-world pain:**
  *"Every team records meetings, lectures, and discussions. The recording preserves everything that was said—but finding out **what was decided**, **who committed to which task**, or **why a decision changed** still means replaying long audio or scanning walls of unattributed text."*
- **Explain the three technical failure modes:**
  1. **No Speaker:** A single microphone captures a mixture of voices (`x[n] = s₁[n] + ... + sₖ[n] + n[n]`). Standard speech-to-text flattens this into text and loses *who* spoke *when*.
  2. **No Evidence:** Generic AI summarizers generate nice paragraphs, but you cannot verify whether a decision was actually made or hallucinated.
  3. **No Memory:** Every meeting is processed in isolation. If Team Meeting #3 cancels a decision from Meeting #1, a normal summarizer doesn't know the old decision is now outdated.

---

## Step 2 · Proposed Solution *(~1 min · Speaker 1)*

**Show:** Slide `02 / Problem` (Solution column)

**What to say:**
- *"Our system, **Audio File**, solves all three problems by turning raw meeting audio or transcripts into four structured outputs:"*
  1. **A Speaker-Attributed Timeline:** Shows who spoke when, and explicitly flags overlapping speech.
  2. **Evidence-Linked Insights:** Extracts facts, decisions, and action items—each tied to its exact timestamp and verbatim quote.
  3. **A Cross-Session Knowledge Graph:** Tracks whether new information *reinforces*, *supersedes*, or *contradicts* earlier meetings.
  4. **Grounded Q&A (RAG) & Web Workspace:** Lets users ask questions in natural language and jump straight to the exact audio moment that backs up the answer.

---

## Step 3 · High-Level Architecture *(~1.5 min · Speaker 1)*

**Show:** Slide `03 / Architecture`

**What to say:**
- **Focus on the "Why" behind the design (Dual Path + Decoupling):**
  *"We designed a **decoupled, skippable-DSP architecture** with two entry points:"*
  - **Path 1 (Raw Audio):** Audio enters the **DSP Engine** to be cleaned, split by speaker, and cut into timestamped clips, which then go to Speech-to-Text and AI analysis.
  - **Path 2 (Native Transcript / Text):** If we already have a Google Meet `.vtt`/`.json` transcript or text, we **skip DSP and acoustic STT completely** and go straight to AI analysis—saving compute and avoiding unnecessary transcription errors.
- **Show how everything connects end-to-end:**
  *"Both paths feed the same **6-stage AI Pipeline**, persist into a **13-table SQLite Knowledge Store**, and are served through a **FastAPI backend** to our **connected React Web UI, CLI/TUI, and DSP viewers**."*

---

## Step 4 · DSP Engine: From Sound to Speaker Timeline *(~2 min · Speaker 2)*

**Show:** Slide `04 / DSP Engine`

**What to say:**
- *"Why do we need DSP before AI? Because speech models fail if you feed them raw, unconditioned recordings."*
- **Walk through the 3 steps in plain English:**
  1. **Conditioning:** We convert any audio to **16 kHz mono** (8 kHz Nyquist covers human speech), remove DC electrical offset, apply **anti-aliased resampling**, and peak-normalize to `0.95`—while always keeping the original recording untouched.
  2. **Diarization (Who spoke when):**
     - We support two neural backends: **Sherpa** (our default: `pyannote 3.0` segmentation + `TitaNet-small` embeddings + cosine clustering) and **NVIDIA Nemotron-3** (optional direct multi-channel activity prediction).
     - Importantly, DSP outputs **anonymous labels** (`SPEAKER_00`, `SPEAKER_01`)—it groups voices acoustically, **without guessing real names**.
  3. **Honest Overlap & Clip Export:**
     - When two people talk at once, we **flag the overlap** instead of hiding it, and export timestamped `.wav` clips so every downstream insight stays anchored to real audio time.
     - *(Bonus point if asked about separation)*: We also tested experimental overlap separation (SepFormer); fixing an unnormalized amplitude bug improved confirmed overlap gate passes from `0/3` to `2/3`.

---

## Step 5 · Six-Stage AI Pipeline & Knowledge Graph *(~2.5 min · Speaker 3)*

**Show:** Slide `05 / Six-Stage AI Pipeline` → Slide `06 / Knowledge & Evidence Chain`

**What to say:**
- *"Once we have speaker-labeled clips or a transcript, our **6-stage AI Pipeline** turns words into verified knowledge:"*
  1. **Transcribe:** Runs Whisper/cloud STT (with SHA-256 audio caching so we never re-transcribe identical audio) and stitches same-speaker turns.
  2. **Verify Speakers:** Looks for conversational cues—like *"Hi, I'm Madhv"*—and matches them against registered profiles. If there's no evidence, the speaker stays anonymous.
  3. **Extract Insights:** Resolves pronouns (like *"I'll handle it"*) when context supports it, and extracts **facts, decisions, and action items** with verbatim citations.
  4. **Remember (Knowledge Graph):** Compares new insights against past sessions and classifies them as `NOVEL`, `REINFORCE`, `SUPERSEDE`, `CONTRADICT`, or `ELABORATE`, recording every change in an audit log.
  5. **Summarize:** Builds a **Session Summary** and updates a rolling **Project Summary** across meetings.
  6. **Answer (RAG Q&A):** Ranks stored knowledge using lexical/keyword match, entity/intent alignment, and status weight (`ACTIVE = 1.0`, `SUPERSEDED = 0.35`, `RETRACTED = 0.0`), traverses graph edges to find updated decisions, and answers **only from evidence**—or explicitly says *"not found"*.

---

## Step 6 · Quick Concrete Walkthrough *(~1 min · Speaker 3)*

**What to say (ties the whole pipeline together in 3 sentences):**
- *"To see this in one example: imagine a 3-sentence meeting where `Voice A` says the upload test is failing, `Voice B` suggests using a short WAV for the demo, and `Voice A` says 'Agreed, I'll fix it by Friday.'"*
- *"DSP separates `Voice A` and `Voice B` with timestamps. The AI layer transcribes those turns, extracts one **Fact** (upload test failing), one **Decision** (use short WAV), and one **Action Item** (Voice A fixes test by Friday)—all linked to the exact timestamps."*
- *"If a user later asks **'What should be fixed before Friday?'**, RAG retrieves that action item, cites the exact turn, and lets you click to hear that exact moment in the web UI."*

---

## Step 7 · Benchmark Scores & Evaluation *(~1.5 min · Speaker 2 or 3)*

**Show:** Slide `07 / Benchmark Scores & Measured Evidence`

**What to say:**
- *"We didn't just build the pipeline—we measured it locally on CPU using standard **Diarization Error Rate (DER)** (lower is better; measures speaker timing and attribution, not word accuracy)."*
- **Highlight the key numbers:**
  1. **AMI ES2005a (150 s, 4-speaker real meeting):**
     - Default Sherpa: `30.45%` DER (`0 ms` collar), `16.24 s` runtime.
     - Optional Nemotron-3: **`18.93%` DER** (`0 ms` collar) in **`5.87 s`**—a **37.8% relative error reduction** and **2.77× speedup**, cutting speaker confusion from `21.84 s` to `1.57 s`.
  2. **AMI ES2002a (150 s, 4-speaker regression check):**
     - Sherpa scored **`26.87%` DER** vs. Nemotron's `30.01%–30.63%` (Nemotron missed more quiet speech here).
     - **Why this matters:** *This proved no single model wins everywhere, which is why we kept Sherpa as default and made Nemotron selectable.*
  3. **Controlled & Multi-Channel Checks:**
     - 30 s 2-speaker meeting: Energy-VAD `49.57%` → Learned diarizer **`5.99%` DER** (`0.00%` with `250 ms` collar).
     - NOTSOFAR-1 10 s CSS check: Nemotron **`9.66%` DER** (7-ch mean) vs. Sherpa `26.61%`.
  4. **Software Verification:** `497` automated tests passing in `pytest -q` (with `7` skipped, `16` localized config-path/mock assertions).

---

## Step 8 · Conclusion, Honest Scope & Future Work *(~1 min · Speaker 1)*

**Show:** Slide `08 / Limits & Next` → Slide `09 / Close`

**What to say:**
- *"Today, we have a complete, end-to-end working system: optional DSP, a 6-stage AI pipeline, durable 13-table SQLite storage, a FastAPI backend, and a connected React web workspace + CLI/TUI."*
- **Be honest about future scope (panelists love this):**
  - *Formal WER & Extraction F1 benchmarks* on held-out human-annotated transcripts.
  - *Live meeting streaming / OAuth bots* (currently works on uploaded audio and transcripts).
  - *PostgreSQL + pgvector & multi-tenant auth* for large-scale cloud deployment.
- **Close:** *"Our core contribution is preserving verifiable evidence across every stage—from raw sound waves to cited answers. Thank you, we're ready for questions."*

---

## Rapid-Fire Viva Q&A Cheat Sheet *(Speaker Prep Only — Do NOT Put on Slides)*

> **Important:** Keep this Q&A section strictly for your own preparation. **Do not include it on the presentation slides** shown to the judges.

| Likely Panel Question | 15-Second Answer |
| --- | --- |
| **Why is DSP optional?** | When a Google Meet `.vtt`/`.json` transcript already exists, running acoustic diarization and STT wastes compute and adds transcription errors—so we skip straight to AI analysis. |
| **Does your system recognize real people from their voice?** | No—acoustic diarization only groups voices as `SPEAKER_00`, `SPEAKER_01`. Real names come from native transcript metadata or conversational cues (self-intros/vocatives) matched to registered profiles. |
| **Why not replace Sherpa with Nemotron everywhere?** | On `ES2005a` Nemotron cut DER to `18.93%`, but on `ES2002a` it missed quiet speech (`30.01%` vs. Sherpa's `26.87%`). Keeping both behind one interface lets us pick the best backend per workload. |
| **How do you prevent LLM hallucinations in Q&A?** | RAG retrieves only stored, evidence-linked content units, down-weights superseded ones (`0.35`), and requires verbatim citations—returning an explicit *"not found"* if no evidence exists. |
| **Can this run without paid API keys?** | Yes—every layer supports local or offline modes (`sherpa`/`nemo_native` for DSP, `faster-whisper` for STT, `ollama` or `mock` for LLM, and `sqlite` for storage). |
