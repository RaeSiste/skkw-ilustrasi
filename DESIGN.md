---
name: Kejohanan Sukan Tahunan SKKW
description: Empat rumah, empat lorong. Mata ialah jarak.
colors:
  merah: "#d61f3a"
  merah-gelap: "#a8122b"
  biru: "#1f5fe8"
  biru-gelap: "#1546b4"
  kuning: "#ffc61a"
  kuning-gelap: "#dd9f00"
  hijau: "#1fae5b"
  hijau-gelap: "#148044"
  ink: "#111a36"
  ink2: "#43507a"
  kapur: "#ffffff"
  langit: "#dce8fb"
  jauh: "#bdd0f4"
  padang: "#a3bcec"
  garis: "#c5d3ee"
  pasir: "#f4e3bd"
typography:
  display:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 4.9vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.5rem, 1.7rem + 3.4vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.875rem, 1.5rem + 1.5vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.02
  body:
    fontFamily: "Atkinson Hyperlegible Next, Gabarito, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Atkinson Hyperlegible Next, Gabarito, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
rounded:
  none: "0px"
  stadium: "999px"
spacing:
  tepi: "clamp(16px, 4.5vw, 72px)"
  seksyen: "clamp(56px, 8vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.kapur}"
    rounded: "{rounded.stadium}"
    padding: "0 22px"
    height: "48px"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.stadium}"
    padding: "0 22px"
    height: "48px"
  tag-status:
    backgroundColor: "{colors.langit}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stadium}"
    padding: "0 13px"
    height: "30px"
---

# Design System: Kejohanan Sukan Tahunan SKKW

## Overview

**Creative North Star: "Empat Lorong" (four lanes)**

A school running track has four lanes, and the school has four houses. Points are shown as distance: the more points, the further ahead a house's runner is. The same idea repeats at every size, from the full-width race on the home page to the bars of a single event and the four stripes in the logo and footer.

The scene is morning on the school field, read on a phone in daylight. Backgrounds are therefore light and contrast is high. Saturated colour is kept for the houses, so a house is always the first thing seen.

**Key Characteristics:**
- Full-width flat colour bands separated by white lane lines.
- One recurring athlete per house, drawn from joints in code.
- Navy, white and morning blue everywhere that is not a house.
- Motion happens once, for a reason, then stops.

## Colors

Four loud house colours over a quiet blue morning.

### Primary
- **Merah** (#d61f3a), **Biru** (#1f5fe8): white text on top.
- **Kuning** (#ffc61a), **Hijau** (#1fae5b): ink text on top. White fails contrast on both.
- The `-gelap` variants shade sleeves and far limbs in illustrations only.

### Neutral
- **Ink** (#111a36): text, buttons, footer, score sections. **Ink2** (#43507a): secondary text on white or langit.
- **Kapur** (#ffffff): page ground and lane lines.
- **Langit** (#dce8fb), **Jauh** (#bdd0f4), **Padang** (#a3bcec): sky, distant trees, ground. Scenery stays in these three blues.
- **Pasir** (#f4e3bd): the long-jump pit, nothing else.

### Named Rules
**The House Colour Rule.** Red, blue, yellow and green mean a house. Never use them for buttons, links, status or decoration.
**The Name Too Rule.** A house is never identified by colour alone; its name is always beside it, and athletes wear the house letter.

## Typography

**Display Font:** Gabarito (self-hosted, variable). Sturdy, rounded, friendly at heavy weight.
**Body Font:** Atkinson Hyperlegible Next (self-hosted, variable), designed for easy reading.

All digits use Gabarito. Atkinson's digits are excluded through `unicode-range`, because its slashed zero is distracting in scores and dates.

### Hierarchy
- **Display** (800, up to 6rem, 0.96): home page title only.
- **Headline** (800, up to 4.75rem, 1.02): one h1 per page.
- **Title** (800, up to 2.75rem): section headings.
- **Lead** (400, up to 1.4375rem, 1.42): one introduction per page or section, at most 44ch.
- **Body** (400, 1.0625rem, 1.55).
- **Label** (400 or 700, 0.9375rem): captions, tags, notes. Nothing smaller, except table headings under 380px wide and the small totals on an event page (0.875rem).

## Layout

- Side padding `tepi`, section padding `seksyen`. Lanes, scenes and the podium run edge to edge.
- One breakpoint does most of the work: 900px. 640px rearranges photo and event rows; below 380px the menu tightens.
- The menu is a solid bar that never covers content. The score summary under it scrolls away.
- Gallery photos sit in rows of equal height and are never cropped.

## Elevation & Depth

No shadows. Depth comes from overlap inside illustrations and from solid navy sections.

## Shapes

Two shapes: the lane (square-ended band) for content, and the stadium (fully rounded pill, the outline of a track) for anything you press and for status tags. No other radii.

## Components

### Lorong (signature)
Fixed lane order: Merah, Biru, Kuning, Hijau. Band length is points divided by the leader's points, from zero, so the gaps are true. The athlete runs at the end of the band. Driven by `--p` (target) and `--v` (animated).

### Atlet
Poses are sets of joint angles in `lib/atlet.ts`. Merah: tudung and long sleeves. Biru: short hair. Kuning: ponytail. Hijau: curls and headband. Keep each person the same everywhere.

### Babak
1200 x 560 canvas. Phones show roughly x 250 to 950 and wide screens crop the top 140, so keep every athlete inside that area. Each scene shows sports that are really in that event.

### Buttons
Primary is solid ink, outline has a 2px ink line. Hover changes the fill. Minimum height 48px.

### Status tag
Empty circle: Akan datang. Half circle: Sedang berlangsung. Full circle: Selesai.

### Navigation
Current section is a solid ink pill.

### Motion
- On load, athletes run from the start line to their points (1.8s, power2.out), then stop.
- When points change, only the affected house runs again.
- Scenes play once when they come into view.
- Animate transforms and SVG attributes only, with GSAP. No endless loops.
- With reduced motion, everything appears in its final state.

## Do's and Don'ts

### Do:
- **Do** put "data contoh" near every score while the data is sample data.
- **Do** say "seri" when houses share first place.
- **Do** build new illustrations from `lib/atlet.ts` poses.

### Don't:
- **Don't** let scores change unless a person or real data changes them.
- **Don't** place text or menus over athletes.
- **Don't** use a house colour for something that is not a house.
- **Don't** add shadows, gradients or a third corner radius.
