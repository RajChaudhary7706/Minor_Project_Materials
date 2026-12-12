# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Faculty examiners and review-panel members evaluating a minor project. They watch a 10-20 minute viva presentation, usually projected on a classroom screen, with the presenter driving the deck live and answering questions afterwards. The panel is technically literate but not necessarily familiar with this project's stack.

## Product Purpose

A web-based presentation that stands in for a slide deck during the project viva for Multi-Speaker Conversation Intelligence. It must let the panel understand the problem, the system, the measured evidence, the limitations and the future work, and judge the project credible. Success means the panel can follow the whole story in 10-20 minutes and ask informed questions at the end.

## Positioning

An end-to-end, speaker-aware conversation intelligence prototype: 16 kHz DSP and diarization feed a six-stage AI pipeline that builds an evidence-linked knowledge graph, with every number tied to its recording, method and collar. It reports real DSP measurements (5.99% DER against a 49.57% energy-VAD fallback on one annotated 30 s meeting) while staying explicit about what is not deployed or not proven.

## Operating Context

- Viva/review setting, projected, presenter-controlled, 10-20 minutes.
- Content is derived from the project's Markdown report and the existing 12-topic deck.
- The current implementation is a Next.js app served locally on port 3030.
- The panel may ask follow-up questions, so the deck must keep the numbers and their scope traceable.

## Capabilities and Constraints

- Keep the 12 topics' substance: overview, problem, architecture, DSP engine, AI intelligence, knowledge system, implementation, experiments, verification, future work, team, references.
- Rewrite all copy for the viva: shorter, plainer, only what matters. The deck is not a report dump.
- Redesign the data visuals: the current Recharts bar charts read as childish and must become precise, editorial, annotated evidence graphics.
- Add visual animations that explain the complete workflow end to end.
- Scroll-triggered animation is explicitly requested.
- Never invent team members, faculty names, benchmarks, customers or deployment claims. Missing facts stay missing or marked as not available.
- Numbers must keep their recording, method and collar; DER is never converted to accuracy or WER.
- Must run as a static-ish presentation with no backend dependency.

## Brand Commitments

- Project name: Multi-Speaker Conversation Intelligence.
- Repository owner named in the material: PrithvirajSinghChauhan8444 / Audio_File.
- Four developer scopes already named: DSP & Speech Processing; AI Processing & Extraction; AI Memory & RAG; Database & Vector KB.
- Honest framing is a commitment: limitations, mock persistence and undeployed targets are stated, not hidden.

## Evidence on Hand

- Full 12-slide content and data in `src/data/*.ts`, `src/components/slides/DeckSlidesPart1.tsx`, `src/components/slides/DeckSlidesPart2.tsx`.
- Measured results: 5.99% zero-collar DER vs 49.57% fallback; 250 ms collar 0.00% vs 46.39%; robustness 6.13-10.14% DER; ES2002a/ES2005a comparisons; NOTSOFAR 7-channel mean 9.66%; 460 passed / 7 skipped / 1 failed of 468 pytest tests; 241 Python files compiled; 13 API routes exercised.
- 3D scene components in `src/components/three/` with 2D fallbacks.
- No photographs, logos or external brand assets are required by the brief.

## Product Principles

1. Evidence over adjectives: every claim carries its number or its scope.
2. Explain the mechanism: the panel should see how audio becomes knowledge, not just hear that it does.
3. One story, 10-20 minutes: ruthlessly cut anything that does not move the viva forward.
4. Honesty is part of the design: limitations and undeployed pieces are visible, not buried.
5. Presenter-first: legible from the back of a room, controllable live, calm under reduced motion.

## Accessibility & Inclusion

- Projector-legible type and contrast.
- Keyboard navigation for live presenting.
- Reduced-motion support; content must never be hidden behind animation.
