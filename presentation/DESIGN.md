---
name: Multi-Speaker Conversation Intelligence
description: A viva walkthrough of a speaker-aware meeting intelligence system, set in a measurement chamber.
colors:
  ink: "#14161A"
  ink-2: "#2A2D31"
  muted: "#5C5F63"
  foam: "#DEDAD1"
  foam-deep: "#C3BEB4"
  paper: "#F4F1EA"
  paper-2: "#EAE5DA"
  chamber: "#222528"
  chamber-mid: "#16181A"
  chamber-deep: "#0E0F10"
  signal: "#3FBF93"
  signal-deep: "#1F6B52"
  calibration-amber: "#D99A2B"
  amber-ink: "#7A4F0D"
  amber-soft: "#F0C46B"
typography:
  display:
    fontFamily: "Barlow Condensed, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "0.005em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 500
    letterSpacing: "0.16em"
  readout:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0.02em"
rounded:
  square: "0px"
spacing:
  container: "1280px"
  section: "80px"
  section-wide: "112px"
  gap-tight: "12px"
  gap: "20px"
  gap-loose: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "14px 19px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.chamber-deep}"
    textColor: "{colors.paper}"
  instrument-plate:
    backgroundColor: "{colors.chamber}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "20px"
  paper-plate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "20px"
  station-button-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "6px 8px"
---

# Design System: Multi-Speaker Conversation Intelligence

## Overview

**Creative North Star: "The Measurement Room"**

This is an acoustic measurement chamber turned into a presentation: warm-gray wedge foam as the field, charcoal instrument plates as the working surfaces, paper labels as the record. Nothing is decorative for its own sake. Every line either measures, connects, or labels, and the one phosphor signal is the only thing allowed to glow.

The system is built for a faculty viva on a projector. It is deliberately light where the argument is being read and deliberately dark where a reading is being taken, so the page has the rhythm of a lab walkthrough rather than a slide carousel. Type is condensed and upright, like silkscreen on equipment; mono is reserved for numbers, identifiers and states.

Density is uneven by design. A station can be a single sentence over a formula, or a full instrument panel of stages. The scroll is the narrative spine, and motion is the act of measuring: a signal advances, a stage focuses, a bar grows.

**Key Characteristics:**
- Warm-gray foam field, charcoal instrument plates, paper record surfaces.
- One phosphor signal; calibration amber only as a second, marked channel.
- Square corners, hairline rules, no shadows, no glass.
- Condensed display caps, a workhorse grotesk for reading, mono for measurement.
- Scroll-driven sequences instead of card grids.

## Colors

A restrained instrument palette: two warm neutrals, one near-black, one signal green, one calibration amber.

**The Entry Exception Rule.** Station 01 (the entry page) keeps the institute navy from the college template (`#open` in `globals.css`: navy `#15256D`, periwinkle band `#939BBD`, steel `#3E698D`, soft `#B6C7D5`). Every station after it uses the warm palette below.

### Primary
- **Signal Phosphor** (#3FBF93): live signal, measured values, active states and the one accent on dark plates. It appears only where something is actually happening.
- **Deep Signal** (#1F6B52): signal text on light surfaces, where the phosphor is too light to read.

### Secondary
- **Calibration Amber** (#D99A2B): the playhead, overlap markers, and the second data channel on instrument plates.
- **Amber Ink** (#7A4F0D): amber used as text on paper, darkened to hold contrast.
- **Amber Soft** (#F0C46B): scope and caveat text on charcoal.

### Neutral
- **Instrument Charcoal** (#222528): the primary dark plate.
- **Chamber Black** (#0E0F10): the deepest ground and button fill.
- **Wedge Gray** (#DEDAD1): the light section field, drawn from the foam motif.
- **Paper** (#F4F1EA): record surfaces, detail panels, light section ground.
- **Ink** (#14161A): primary text and hairlines.
- **Muted** (#5C5F63): secondary text on light surfaces.

### Named Rules
**The One Signal Rule.** Phosphor green marks live signal or measured state. It is never decoration, never a background wash, and never used to make something look important.

**The Two Grounds Rule.** Light bands are the chamber field; dark bands are instrument plates. A dark band is a change of working surface, never a mood.

**The Amber Legibility Rule.** Amber is a marker on charcoal. When it has to be read as text on paper, use Amber Ink.

## Typography

**Display Font:** Barlow Condensed (with Archivo, system-ui)
**Body Font:** Archivo (with system-ui)
**Label/Mono Font:** JetBrains Mono

**Character:** A lab instrument's silkscreen paired with a working report face. Condensed caps give station titles and step names their plate-like compression; Archivo keeps prose plain and readable; mono is the voice of anything that was measured.

### Hierarchy
- **Display** (600, `clamp(2.4rem, 5vw, 4.6rem)`, 0.92): station titles and the opening thesis. Uppercase, tight, never longer than three lines.
- **Headline** (600, `clamp(1.5rem, 2.4vw, 2rem)`, 0.95): chart titles and component titles.
- **Title** (600, 1.25-1.7rem, 1): stage names and step names.
- **Body** (400, 13.5-15px, 1.6): prose, max 62-64ch.
- **Label** (500, 10px, 0.16em, uppercase): metadata, scope lines, axis labels, station counters.
- **Readout** (500, 12-13px, tabular numerals): numbers, formulas, identifiers.

### Named Rules
**The Readout Rule.** Anything that is a measurement, identifier or state is mono and tabular. Prose is never mono.

**The Caps Rule.** Display caps are for station and step names only. Paragraphs are never set in caps.

## Layout

A 1280px content measure inside full-width bands, with 20px gutters on phones and 32px above 640px. Sections are separated by 80px of vertical padding, 112px on wide screens, and by a 1px rule. The top instrument bar is fixed at 60px including its 2px progress line; content clears it with 80px of top padding.

The deck is a sequence of stations, each intending to hold one argument. The DSP station is the exception: on desktop it becomes a 300vh scroll sequence with a sticky 100svh inspection scope, so sixteen stages can be walked without leaving the screen. Below 1024px, and whenever reduced motion is requested, the same content becomes a static stage list. Two-column splits are `lg:` only; below that everything is one column in reading order.

### Named Rules
**The One Station Rule.** Each band carries one argument. A station that needs two screens earns them with a scroll-driven sequence, not with more text.

**The Sticky Only When Earned Rule.** A sticky viewport is allowed only for a sequence the user advances; never to pin decoration.

## Elevation & Depth

There are no shadows. Depth is tonal and structural: the wedge field sits behind, paper plates sit on it, charcoal instrument plates sit above both, and 1px rules carry the joins. Connection is drawn with signal lines and link rails, not with glow.

### Named Rules
**The Flat Instrument Rule.** No box shadows, no glass, no blur, no bevels. Depth comes from value, rule weight and plate nesting.

## Shapes

Everything is square: 0 radius on buttons, plates, tags, tracks and chart marks. Borders are 1px hairlines; the strongest rule is 34% ink. The recurring silhouette is the wedge: a 72×36 SVG tile of alternating triangles used as a low-contrast field. Link rails are a hairline with 7px end ticks. Buttons are rectangles, never pills.

## Components

### Buttons
- **Shape:** square (0 radius), 1px border.
- **Primary:** ink fill, paper text, 46px min height, 14px/19px padding, mono 11px uppercase with 0.14em tracking.
- **Hover / Focus:** lifts 2px and deepens to chamber black; focus is a 2px deep-signal outline at 3px offset.
- **Ghost:** transparent with ink text, hover fills with 6% ink.

### Station Navigation
- **Style:** mono 9.5px uppercase, 0.1em tracking, on the charcoal bar.
- **States:** inactive is 55% paper; active is a paper fill with ink text. Hidden below 1024px, where the bar shows the active station counter instead.

### Instrument Plate
- **Corner Style:** square.
- **Background:** Instrument Charcoal.
- **Border:** 1px Chamber Black.
- **Internal Padding:** 16-24px.
- **Use:** anywhere a reading is taken: the scope, the workflow detail, the stage panel, the evidence chain.

### Paper Plate
- **Corner Style:** square.
- **Background:** Paper.
- **Border:** 1px 34% ink.
- **Use:** the record under a reading: chart panels, stage detail, graph detail.

### Status Tag
- **Style:** 1px border, mono 9px uppercase, 0.14em tracking, square.
- **States:** measured/implemented in deep signal; partial in amber ink with an amber border; proposed/future in muted with a neutral border.

### Stage Tick
- **Style:** 44px tall, 18-22px wide, a bottom-anchored bar whose height encodes position in the DSP walk. Active is phosphor over deep signal; past is ink; future is a hairline.

### Evidence Track
- **Style:** 28px tall, 1px left rule, quartile ticks, a filled bar for the primary value and a 2px marker for the secondary (collar) value. A printed scale sits beneath every chart.

## Do's and Don'ts

### Do:
- **Do** keep one signal accent per screen and let ink and paper carry the rest.
- **Do** print the scope, recording, method and collar beside every number.
- **Do** use the wedge field as the chamber ground and reserve charcoal for measurement surfaces.
- **Do** let the heading lead and the metadata follow it.
- **Do** keep content visible by default; motion is an enhancement, never a gate.
- **Do** keep the DSP walk on desktop and give mobile a readable static list.

### Don't:
- **Don't** use violet, lavender or a multi-hue status palette.
- **Don't** put a kicker or eyebrow above a heading.
- **Don't** use rounded cards, pills, glass, blur or box shadows.
- **Don't** use gradient text or glow as emphasis.
- **Don't** set prose in monospace or paragraphs in display caps.
- **Don't** animate every section with the same entrance.
- **Don't** hide content behind scroll animation or reduced-motion branches.
