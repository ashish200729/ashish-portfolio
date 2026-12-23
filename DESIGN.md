---
name: Ashish Portfolio
description: A quiet, text-led portfolio.
colors:
  canvas: "rgb(255 255 255)"
  canvas-raised: "rgb(243 243 243)"
  ink: "rgb(41 43 40)"
  ink-secondary: "rgb(98 101 94)"
  ink-tertiary: "rgb(114 118 108)"
  edge: "rgb(222 222 214)"
  edge-subtle: "rgb(234 233 227)"
  accent: "rgb(72 99 75)"
  accent-background: "rgb(237 240 233)"
  highlight: "rgb(248 185 157)"
  highlight-ink: "rgb(53 37 30)"
  dark-canvas: "rgb(21 22 20)"
  dark-raised: "rgb(38 38 38)"
  dark-ink: "rgb(238 239 233)"
  dark-ink-secondary: "rgb(180 184 172)"
  dark-ink-tertiary: "rgb(155 161 143)"
  dark-edge: "rgb(54 58 49)"
  dark-edge-subtle: "rgb(41 45 37)"
  dark-accent: "rgb(191 206 169)"
  dark-accent-background: "rgb(41 49 36)"
  dark-highlight: "rgb(113 70 50)"
  dark-highlight-ink: "rgb(255 240 230)"
typography:
  statement:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  highlights-title:
    fontFamily: "Caveat, cursive"
    fontSize: "38px"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "20px"
  metadata:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "20px"
  activity-label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: "16px"
  identity:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "24px"
  contact-title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: "28px"
rounded:
  highlight: "4px"
  avatar: "12px"
  preview: "16px"
spacing:
  compact: "12px"
  group: "24px"
  section: "48px"
components:
  project-preview:
    backgroundColor: "{colors.canvas-raised}"
    rounded: "{rounded.preview}"
  icon-button:
    textColor: "{colors.ink-secondary}"
    size: "36px"
---

## Overview

**Creative North Star: "A page about a person, with the work in the middle."**

This is a portfolio, not a product landing page (user decision, 2026-12-23). It introduces Ashish in his own words at reading size, shows three products in one row, then lists the record. There are no oversized headlines, call-to-action buttons, full-width product cards, or scroll effects.

The warmth comes from three small things: the peach marks on his roles, the handwritten “Highlights”, and the cat. The product previews carry the rest of the color.

## Colors

Use canvas and raised canvas for tonal depth. Olive-gray text creates hierarchy. The peach highlight marks only the two roles in the introduction, and text selection. Dark mode translates the same hierarchy onto a dark olive canvas. Tokens originate in `src/index.css`; Tailwind maps them to semantic names.

Small text on a raised canvas uses secondary ink, rather than tertiary ink, to meet contrast requirements.

## Typography

Self-host Geist for everything except the “Highlights” title, which is Caveat at 38px. Nothing in Geist on the home page is larger than the 22px opening line (20px on phones). The introduction is 15px, section text is 14px, and section titles, dates, and captions are 12px.

## Layout

The header, text, and footer share one 624px reading column (560px of text) on every page. Only Highlights is wider: a 1064px column holding three equal tiles, about 317px each. Below 768px the tiles stack in one column.

The home page runs in this order: introduction, Highlights, Experience, Research & writing, Education, About with the GitHub year, Contact, footer.

The full GitHub year scales to its container; below 480px it splits into two half-year rows, with no scrollbars or hidden days. Below 480px the header shows the first name and a shorter role, and below 640px it drops About, which is on the page anyway.

## Motion

- **Load:** the introduction and Highlights rise 8px and fade in once. Nothing else animates on scroll.
- **Pages:** navigation runs in a view transition. Opening a tile grows its image into the project page's image or film. The theme switch cross-fades the same way. Browsers without the API, and reduced motion, switch instantly. Back and forward are left to the browser.
- **Hover:** a tile's image grows by 2%.

## Visitor count

The home page footer is one quiet line: copyright, the visitor sentence with the visitor’s ordinal emphasized, and the current song. Nothing visitor-related appears near the top of the page.

## Elevation & Depth

Main surfaces remain flat, using pale preview backgrounds and fine borders. Avoid decorative shadows. The skip link may use a small shadow when keyboard-focused.

## Shapes

Tiles have 16px corners and an inside hairline, so light and dark previews both keep an edge. The avatar has 12px corners, and icon buttons are circular.

## Components

### Previews

Each tile shows **one part of the product, large enough to read at 317px wide**, on a backdrop from that product's own world: Orbit's soft gradient, MusterBot's pixel desert, Ventmark's dotted black. A whole window shrunk to tile size is unreadable, so never use one. Export at 1200×750 WebP. The interface shown must be real, captured from the product or the demo on its own website, and a project page's caption says which.

Under a tile: name, one number or status, and a one-sentence summary.

### Pages

A project page uses the reading column in this order: back link, mark, name and summary, one meta line, public links, up to three numbers, product image or film, one paragraph on the problem, What I built, What it builds on, How it fits together (only for multi-part systems), Engineering decisions, Limits and status, and the stack. Sections without content are left out, so small projects stay short.

A film is a 16:9 rounded video that autoplays muted and loops, with no browser controls. The whole frame is one button that pauses and resumes it, with a small play icon in the lower left while paused so it doesn’t cover the title. Visitors who prefer reduced motion or have data saver on get the poster and play icon instead of autoplay. A one-line caption gives its length, and a screen-reader description covers the on-screen text. Line glyphs inherit text color so they work in both themes; MusterBot’s pixel robot keeps its brand orange and white eyes. 

The header has three words, Work, Research, and About, plus the theme button. The current section is ink and the others are secondary. The research index retains fuller summaries, clamped to two lines, with balanced title wrapping. Working papers use a clear abstract, section links, citations, native audio controls where relevant, and interactive figures backed by readable data tables; they inherit the same typography, palette, and theme. Research share images use the same restrained type and palette, with actual sample waveforms where available.

A working paper shows up to three Key results between its cover and abstract. Figures are data-driven, and each keeps a readable text or table equivalent, on the page and in the crawlable fallback.

Experience, research, and education share one row (`Entry` in `src/components/Section.tsx`): name, quieter role, date on the right, and at most two short lines below. Experience adds a 24px logo, or a briefcase where there is none. On phones the date moves under the name.

The song shows live or last-played activity when available, otherwise the selected song labeled On repeat. Theme buttons name the destination theme and retain a visible focus outline. Contact is one sentence, the email address, and a Copy button that turns into a check.

Actions are text links with subtle underlines, not buttons. Icon buttons use tonal hover feedback. Hover movement and the cursor cat respect reduced motion.

## Do's and Don'ts

- Do retain the quiet palette, modest type scale, and reading width.
- Do use factual existing assets, names, and destinations.
- Do keep project links accessible from the keyboard.
- Don't add expansion controls; project depth belongs on its own page.
- Don't invent product screenshots, metrics, or live activity.
- Don't clip or horizontally scroll the GitHub calendar.
