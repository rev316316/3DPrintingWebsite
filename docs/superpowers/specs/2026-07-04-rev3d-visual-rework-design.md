# Rev3D — Visual Identity Rework

**Date:** 2026-07-04
**Project:** `my-website` (Rev3D custom 3D printing site)
**Type:** Visual redesign — same content and sections, new visual identity.

## Goal

Rework the Rev3D marketing site so it feels **authored, not generated**. The current
site works but reads as a generic "vibe-coded" dark-neon template. Give it a distinct,
premium visual identity in the **"Molten Craft"** direction: warm, dark, artisanal —
the feel of a real craftsperson's studio, not a stock template.

Keep all existing content, sections, and body copy. This is a look-and-feel rework, not
a feature or information-architecture change. One deliberate exception: the hero headline
is re-set to place **one molten accent word** at the end (e.g. "Craftsmanship in every
*layer*."), reusing Rev3D's existing voice ("Craftsmanship in Every Print" already appears
in About) — no other copy changes.

## Non-goals

- No new sections or features (no gallery, no instant-quote calculator, no upload flow).
- No stack change — stays vanilla HTML/CSS/JS, no build step (decision confirmed).
- No real photography yet — design must stand on typography, texture, and layout, with
  clean image slots left for photos to be added later.

## Design language

### Typography
- **Headlines:** `Fraunces` (variable serif with soft/optical character) — carries the
  "drawn by a person" feel. Used for `h1`/`h2`/`h3` and FAQ questions.
- **Body / UI:** `Hanken Grotesk` — warm humanist grotesque for paragraphs, nav, buttons.
- **Technical accents:** `Spline Sans Mono` — small spec labels (`0.1mm layer`,
  `PLA · PETG`, `48hr`, eyebrows, the direct email). References the engineering domain.
- Delivered via Google Fonts with `preconnect` + `display=swap`. System-font fallbacks in
  every stack so text never blocks render.

### Palette (warm dark — no neon)
| Token | Value | Use |
|-------|-------|-----|
| `--clr-bg` | `#171310` | Espresso page base |
| `--clr-surface` | `#211A14` | Raised surfaces / tiles |
| `--clr-surface-2` | `#2A2118` | Higher elevation / hover |
| `--clr-border` | `#2E2519` | Hairline borders |
| `--clr-border-strong` | `#3A3126` | Emphasized dividers |
| `--clr-text` | `#F2EADF` | Warm off-white primary text |
| `--clr-muted` | `#9A8B7C` | Secondary / muted text |
| `--clr-accent` | `#FF6A1A` | Molten accent — used sparingly |
| `--clr-accent-deep` | `#D9480F` | Deeper ember for pressed/borders |

Accent restraint is a hard rule: molten appears on CTAs, one word in the hero headline,
focus states, and thin highlights — never as large fills or glows.

### Texture (the anti-stock move)
- **Film-grain overlay:** a single low-opacity grain across the whole page, implemented
  as an inline CSS/SVG noise overlay (no external asset, no extra request). Kills the flat
  plasticky look and reads as warmth/craft.
- **Layer-line motif:** fine horizontal hairlines echoing FDM print layers, drawn with CSS
  gradients / inline SVG (zero assets). Used as section dividers and as the hero's
  right-column line art. This is Rev3D's own identity element, not a template flourish.

### Iconography
- Replace emoji glyphs (`● ■ ▲ ◆`) with a consistent **thin-line icon set**, inlined as SVG
  (Lucide-style). Icons inherit color; molten or off-white per context.

### Motion (restrained)
- Reveal only where it earns attention: hero text on load; section headings and service
  tiles on scroll (staggered, subtle, once); accordion expand; button/field hovers.
- No blanket fade-up on every element.
- `prefers-reduced-motion: reduce` disables reveals and transitions.

### Removed "tells"
Floating CSS cube; emoji-glyph icons; blanket fade-up; neon glow shadows; centered-
everything symmetry.

## Layout — section by section

Same sections as today, recomposed for asymmetry, space, and one focal point each.

- **Nav** — Slim, warm-transparent, blurs + deepens on scroll. `Rev3D` wordmark left,
  links right, single molten `Get a quote` button. Mobile: full-height overlay menu
  (reuse existing hamburger, restyled).
- **Hero** — Asymmetric (not centered). Left: mono eyebrow, large Fraunces headline with
  **one molten word** ("Craftsmanship in every *layer*."), human subhead, two buttons
  (solid molten + ghost). Right: layer-line line-art motif + faint grain, plus a clean
  image slot for a future hero photo.
- **About** — Two offset columns. Left: labeled image slot (warm frame, correct
  `aspect-ratio`). Right: "Our Story" copy + the three stats (`500+`, `48hr`, `5★`) as a
  mono-labeled row, not boxed cards.
- **Services** — Break the stock 4-card grid into a **bento layout**: one larger feature
  tile beside three smaller ones (varied sizes). Each tile: thin-line icon, mono
  material/spec tag, one-line description. Same four offerings.
- **FAQ** — Keep the accordion behavior, restyled: hairline dividers (not boxed items),
  molten `+`/`–` that rotates, Fraunces questions.
- **Contact** — Asymmetric: left = pitch + direct email in mono; right = form. Inputs
  restyled as warm inset/underlined fields with molten focus. Preserve existing JS
  validation and Formspree submission.
- **Footer** — Minimal: wordmark, one line, thin layer-line divider above.

## Technical approach

**Stack:** vanilla HTML/CSS/JS, no build step. Deployable anywhere; owner can edit
`index.html` directly.

**Files (reworked in place):**
- `index.html` — restructured markup (asymmetric hero, bento services, image slots,
  inlined SVG icons, font `<link>`s).
- `style.css` — full rewrite around the new token system (palette, type scale, spacing,
  grain + layer-line utilities). Organized top-down: tokens → base → components →
  sections → responsive → reduced-motion.
- `script.js` — **preserve** existing behavior: hamburger toggle, FAQ accordion, navbar
  scroll background, and the contact form's validation + Formspree POST to
  `https://formspree.io/f/xbdvgewv`. Update hardcoded status/nav colors to the new
  palette. Keep the existing IntersectionObserver scroll-reveal (retarget to new reveal
  classes).
- `favicon.svg` — refresh mark to match the new identity.

**Image slots:** real `<figure>` elements with `aspect-ratio` set and a styled empty
state, so adding a photo later is a one-line `src` swap with no layout shift.

**Quality bar:** responsive (mobile → desktop); keyboard-accessible (visible focus,
ARIA on nav toggle + accordion); `prefers-reduced-motion` respected; semantic HTML; no
heavy dependencies; fast first paint.

## Verification

- Open the site in the browser preview; confirm no console errors.
- Check hero, about, services (bento), FAQ, contact render correctly at desktop, tablet,
  and mobile widths.
- Confirm FAQ accordion, mobile menu, navbar-on-scroll, and form validation still work.
- Confirm `prefers-reduced-motion` disables animation.
- Screenshot desktop + mobile as proof.

## Git

Commit the spec now. Commit the implementation once complete and verified (per the
project's commit workflow).
