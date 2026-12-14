---
name: Julien Glin Portfolio
description: A software & AI engineer's portfolio set as an editorial magazine profile, with giant condensed vermilion type on warm paper.
colors:
  paper: "oklch(0.955 0.017 80)"
  paper-2: "oklch(0.978 0.009 80)"
  ink: "oklch(0.23 0.025 262)"
  ink-soft: "oklch(0.46 0.022 262)"
  rule: "oklch(0.23 0.025 262 / 0.14)"
  accent: "oklch(0.535 0.19 34)"
  accent-ink: "oklch(0.985 0.006 80)"
  sand: "oklch(0.84 0.055 70)"
  paper-dark: "oklch(0.19 0.018 262)"
  paper-2-dark: "oklch(0.225 0.02 262)"
  ink-dark: "oklch(0.94 0.012 80)"
  ink-soft-dark: "oklch(0.72 0.015 80)"
  rule-dark: "oklch(0.94 0.012 80 / 0.14)"
  accent-dark: "oklch(0.68 0.17 38)"
  accent-ink-dark: "oklch(0.19 0.018 262)"
  sand-dark: "oklch(0.4 0.04 60)"
typography:
  display:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 9vw, 8rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  display-accent:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(3.75rem, 11vw, 10rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  serif-title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(3.25rem, 8vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  serif-accent:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.16em"
  signature:
    fontFamily: "Herr Von Muellerhoff, cursive"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  full: "9999px"
  card: "2rem"
spacing:
  frame-x-sm: "20px"
  frame-x-md: "32px"
  frame-x-lg: "56px"
  frame-max: "88rem"
  section-y: "80px"
  section-y-lg: "112px"
  title-gap: "56px"
  title-gap-lg: "80px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-on-accent:
    backgroundColor: "{colors.accent-ink}"
    textColor: "{colors.accent}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-on-accent-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-on-accent-outline:
    backgroundColor: "transparent"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-on-accent-outline-hover:
    backgroundColor: "{colors.accent-ink}"
    textColor: "{colors.accent}"
  pill:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  domain-card:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "48px"
  domain-index-bar:
    backgroundColor: "{colors.rule}"
    height: "2px"
  domain-index-bar-fill:
    backgroundColor: "{colors.accent}"
    height: "2px"
  side-rail:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-soft}"
    width: "56px"
---

# Design System: Julien Glin Portfolio

## Overview

**Creative North Star: "The Magazine Profile"**

The site reads as a long-form magazine feature about one engineer. A warm paper ground carries navy-black ink, and one vermilion does all the shouting: the giant two-line name, the section rules, the domain cards and the drenched contact close. Type is the main material. A condensed black display face is set uppercase and enormous, an italic serif handles numerals, dates and asides, a plain grotesk carries the reading text, and a handwritten signature signs the page twice.

Density is low and the rhythm is editorial. Each section opens on a huge title with a hairline running to the margin, and the title's setting changes from act to act (condensed ink, a larger condensed vermilion, a serif italic) so the scroll reads as a sequence. Content sits on a 12-column grid inside a wide frame. Depth comes from color fields and hairlines, not from shadows. The side rail carries a running head, like a magazine folio, that names the section being read. Motion is limited to one orchestrated hero entrance, sticky stacking domain cards with their progress index, a short fade when the running head changes, and color transitions on hover.

This world replaced an earlier "standards manual" system of numbered specification sheets, which the user rejected as too simplistic. Nothing from that system carries over.

**Key Characteristics:**
- Warm paper, navy-black ink, a single vermilion; sand as the only quiet secondary tint.
- Condensed black uppercase display at magazine scale (hero name about 14.5vw).
- Italic serif for numerals, dates, standfirsts, captions and asides, and for one section title.
- A running head in the side rail: section number and name, the way a magazine folio works.
- Fully rounded pills and actions; 2rem rounded cards; a full arch for the portrait.
- Hairline rules and solid color fields in place of shadows.
- Full parity across FR/EN and light/dark.

## Colors

A warm-paper editorial palette with one strong colour and everything else in ink.

### Primary
- **Vermilion** (`accent`): the single strong colour. Giant hero name, current-employer emphasis, section title accents on skills, active nav underline, timeline dots, bullet dashes, focus outline, text selection, the primary action, the rail's location block, the medallion, and the full-bleed contact close. In dark mode it lifts to a lighter, slightly warmer vermilion (`accent-dark`).
- **Vermilion Ink** (`accent-ink`): text and controls set on vermilion fields. It turns navy in dark mode so contrast holds against the lighter accent.

### Secondary
- **Sand** (`sand`): a quiet secondary tint. Used for the disc behind the portrait and as the fourth domain card field. It never carries text by itself except on that card.

### Neutral
- **Warm Paper** (`paper`): the page ground. In dark mode it becomes a deep navy (`paper-dark`).
- **Light Leaf** (`paper-2`): a lighter leaf for the side rail, the skills band, the portrait arch, pills and the first domain card.
- **Navy-Black Ink** (`ink`): all primary text, the strong top rules on project rows and skill columns, the active filter chip, and the hover fill of every action.
- **Soft Ink** (`ink-soft`): captions, ledes, secondary text and inactive nav (held at 5:1 or better on paper).
- **Hairline** (`rule`): ink at 14% opacity for borders, section-title runs, pill outlines and timeline spines.

### Named Rules
**The One Voice Rule.** Vermilion is the only saturated colour on the page. Sand is a tint, never a second accent; do not add a blue, green or gradient.

**The Ink Hover Rule.** Every action turns to an ink fill with paper text on hover, whatever its resting colour. Inside the vermilion contact close, the outline actions instead fill with vermilion ink.

## Typography

**Display Font:** Big Shoulders 800/900 (with Arial Narrow)
**Serif Font:** Instrument Serif, normal and italic (with Georgia)
**Body Font:** Hanken Grotesk (with system sans)
**Signature Font:** Herr Von Muellerhoff (with cursive)

**Character:** A loud condensed headline voice against a soft italic serif and a neutral grotesk, the way a magazine pairs a poster headline with a literary byline.

### Hierarchy
- **Display** (900, uppercase, line-height 0.86, -0.01em): the default section title, in ink (What I build, Projects, Skills); the hero name scales to 27vw on mobile, 14.5vw on desktop, capped at 13.5rem; the contact title reaches `clamp(3.5rem, 12vw, 11rem)`; domain card titles reach `clamp(3rem, 7vw, 6.5rem)`.
- **Display accent** (same recipe, larger and in vermilion): the louder section-title act (Experience).
- **Serif title** (Instrument Serif italic, mixed case, line-height 0.95, -0.02em): the quiet section-title act (Background / Parcours).
- **Headline** (same recipe, smaller): employer names, school names, featured project titles and the "More projects" heading, between `clamp(2.25rem, 4.5vw, 3.75rem)` and `clamp(2.75rem, 6vw, 5.5rem)`. Skill column titles sit at 1.875rem in vermilion.
- **Serif accent** (Instrument Serif, usually italic): domain counters ("01 / 04") and the big vermilion counter of the domain index (4.5rem), period dates, the "Currently at" line (the job title kept as written, never case-transformed), standfirsts at `clamp(1.5rem, 2.6vw, 2.25rem)` within 40ch, the portrait caption, the section number in the rail's running head, the interests line, filter counts, and the email address in the contact close.
- **Title** (Hanken 700, 1.25rem, -0.01em): titles of the compact project list.
- **Body** (Hanken 400, 1.125rem to 1.25rem, relaxed leading): taglines, descriptions and bullets, held to 44 to 70ch.
- **Label** (Hanken 600, 0.75rem, 0.16em tracking, uppercase, soft ink): names a field such as a project's category and origin, or "Outside work". Nav links use the same voice at 0.8125rem and 0.14em; the domain index links at 0.875rem and 0.12em; the rail uses it at 0.6875rem and 0.22em, set vertically.
- **Signature** (Herr Von Muellerhoff): the first name, in vermilion under the hero tagline and in vermilion ink in the contact close. Decorative and `aria-hidden`.

### Named Rules
**The Condensed Shout Rule.** Headings are condensed, black, uppercase and tight (line-height 0.86). Do not set headings in the serif or the grotesk, except the compact project list titles and the serif section-title act.

**The Three Acts Rule.** A section title takes one of three settings: condensed ink (the default), condensed vermilion at a larger size, or serif italic in mixed case. Pick per section so neighbouring sections differ; the hairline run to the margin stays in every case.

**The Serif Numeral Rule.** Numbers that tell time or order (years, periods, counters, counts) are set in the italic serif, not the grotesk.

**The Label Below Rule.** The uppercase tracked label names a field and sits under or beside its heading. It is never placed above a heading as a kicker.

## Layout

Every section shares one frame: centred, max-width 88rem, side padding 20px, 32px from `sm`, 56px from `lg`. On `lg` the whole page shifts right by 56px to clear a fixed vertical side rail. Sections pad 80px top and bottom, 112px from `sm`; the contact close pads 96px and 128px.

Content runs on a 12-column grid at `lg` with 40px gutters. The hero splits 7 and 5 (name and copy left, portrait right). On phones a small arch over a sand disc sits beside the second line of the name, so the person is on the first screen. The build section splits 3 and 9 on `lg`: a sticky domain index pinned at 5.5rem on the left, the stacking cards on the right; inside each card the content splits 7 and 5 from `xl`. Featured projects split 6 and 6. Experience sets the timeline spine at 25% from the left with dates hung in the left margin on wide screens. Skills run three columns, education two cards, the compact project list two columns.

Section titles sit 56px above their content (80px from `sm`) and run a hairline to the right margin. The header is sticky, 64px tall, with a translucent paper backdrop blur, and `scroll-padding-top` is 5rem so anchors clear it.

### Named Rules
**The Shared Frame Rule.** Every section uses the frame recipe. Full-bleed colour (the skills band, the contact close) sits outside the frame and puts the frame inside it.

## Elevation & Depth

The system is flat. Depth comes from solid colour fields (paper, light leaf, ink, vermilion, sand) and hairlines. The domain cards stack as sticky layers while you scroll, each pinned 1.25rem lower than the last, and separate by their field colour and a hairline top edge rather than a shadow. The header separates from content with a translucent paper backdrop blur.

### Named Rules
**The No-Shadow Rule.** Cards, pills, actions and rows carry no box shadow. Separation is a hairline, a stronger ink rule, or a change of field.

## Shapes

Two radii and one silhouette. Actions, pills, filter chips, the language switch, the theme toggle, timeline dots and the medallion are fully round. Domain cards and education cards use a 2rem radius. The portrait sits in an arch (rounded top, square bottom) over a round sand disc.

Lines carry the rest of the form language: 1px hairlines for borders and section-title runs, an 80% ink top rule on featured project rows, a 2px ink top rule on skill columns, a 2px vermilion underline for the active nav item, and short vermilion dashes for bullets and the hero role line.

### Named Rules
**The Round-Or-Ruled Rule.** An element is either fully round (pill, action, dot), a 2rem card, or an open row defined by a rule. No small radii in between.

## Components

### Buttons
Tactile, rounded, and quick to turn to ink.
- **Shape:** fully round, minimum height 48px, 24px side padding, 15px semibold text with an optional 20px icon.
- **Primary:** vermilion fill with vermilion-ink text ("Download CV").
- **Secondary:** transparent with a 40% ink outline and ink text.
- **Hover / Focus:** both fill with ink and turn text to paper over 200ms. Focus is a 2px vermilion outline offset 3px, site-wide.
- **On vermilion:** inside the contact close the primary inverts to a vermilion-ink fill with vermilion text and turns to ink on hover; the outline actions use a 50% vermilion-ink border and fill with vermilion ink (vermilion text) on hover.

### Chips
- **Pill:** light-leaf fill, hairline outline, 13px medium text, fully round. Used for technology stacks on projects and experience.
- **Filter chip:** 44px tall, hairline outline, soft-ink text with an italic serif count. Active state fills with ink and paper text; `aria-pressed` carries the state.
- **Status badge:** a small vermilion pill with uppercase tracked vermilion-ink text ("Current") beside the current job title.

### Cards / Containers
- **Domain card:** 2rem radius, 28px padding (48px from `sm`), at least `min(70vh, 34rem)` tall. Four rotating fields: light leaf with a vermilion title, vermilion with vermilion-ink text, ink with paper text, sand with ink text. Each carries a serif counter, a display title, a body paragraph and outline tags tuned to its field.
- **Education card:** 2rem radius, hairline border, no fill, a large italic serif period in vermilion above a headline school name.
- **Project row:** no container. An ink top rule, a display title with a label under it, then description, pills and a vermilion "View the code" link with an up-right arrow.

### Navigation
- **Header:** sticky, 64px. On the left an italic serif "jg" monogram (mobile only) that swaps for the condensed vermilion name once the hero name scrolls away. Uppercase tracked links on desktop, soft ink at rest, ink on hover; the current section gets a 2px vermilion underline that scales in from the left.
- **Language switch:** a vermilion-outlined round group of two buttons; the active language fills vermilion.
- **Theme toggle:** a 44px round icon button, soft ink, with a faint ink wash on hover.

### Side Rail
A 56px fixed spine on desktop only, light leaf with a hairline right border. An italic serif "jg" monogram in vermilion at the top, then a vertical running head: the focus line ("Backend · AI · DevOps") while the hero is in view, then the section being read as "NN · Section label", the number in vermilion italic serif and the label in the tracked uppercase voice. It fades in (0.5s, expo-out) each time the section changes. A vermilion block takes the bottom 42% with the location and current employer set vertically.

### Domain Index
On `lg`, a sticky column beside the stacking domain cards. A large vermilion italic serif counter of the card on top ("02" over a soft-ink "/ 04"), then the domain names as links, each over a 2px hairline track whose vermilion fill scales in from the left (500ms, expo-out) for every card reached so far. The active link is ink, the others soft ink; the active card is read from scroll position.

### Staged Portrait
The hero's right column. A sand disc behind, a pinstriped light-leaf arch with a 25% ink hairline holding the photo (or an italic serif "jg" monogram in vermilion until the photo is supplied), set as a figure with an italic serif caption ("Name — Location") in soft ink under it, and a flat round vermilion medallion with the graduation year in italic serif, ringed in paper, with the school and class year in a vermilion label under it. On phones the same arch appears small beside the name's second line, over its own sand disc.

### Experience Timeline
A hairline spine with round vermilion-outlined dots (filled for the current role). The period hangs in italic serif in the left margin on wide screens; the company is a headline, vermilion for the current role.

### Contact Close
A full-bleed vermilion section: a giant display title, the email in large italic serif with a 1px underline that thickens on hover, the inverted action row, and the signature with the location bottom right.

### Motion
One orchestrated entrance, only when motion is allowed: each line of the hero name rises out of its mask (1.1s, the second line 120ms later), the portrait arch opens from the bottom (1.4s, 350ms delay), and the hero copy fades up (0.9s, 550ms delay), all on an expo-out curve. The same curve drives the domain index progress bars and the running-head fade. With reduced motion, everything is visible at once and smooth scrolling turns off.

## Do's and Don'ts

### Do:
- **Do** keep vermilion as the only strong colour, and set the biggest type in it.
- **Do** open every section with a display title in one of the three acts (condensed ink, condensed vermilion, serif italic) and its hairline run to the margin.
- **Do** set years, periods, counters and counts in the italic serif.
- **Do** use the shared frame (max 88rem; 20/32/56px side padding) for every section.
- **Do** separate content with hairlines, ink rules or colour fields.
- **Do** turn actions to an ink fill with paper text on hover, and keep the 2px vermilion focus outline.
- **Do** keep FR/EN and light/dark in parity; every colour comes from the eight tokens in both themes.

### Don't:
- **Don't** put box shadows on cards, pills, actions or rows.
- **Don't** add a second accent colour or colour gradients (the pinstripe hairline pattern inside the arch is the one sanctioned repeating line), and don't let the dark theme slide into the generic developer-portfolio look (neon, glows, terminal styling); it stays navy paper with the same vermilion.
- **Don't** place an uppercase label above a heading as a kicker.
- **Don't** use radii other than fully round or 2rem.
- **Don't** depend on project screenshots; they do not exist.
- **Don't** invent metrics, testimonials or logos to fill space.
