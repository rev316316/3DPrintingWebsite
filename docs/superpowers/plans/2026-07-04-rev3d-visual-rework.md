# Rev3D Visual Identity Rework — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the Rev3D marketing site into the warm, dark, artisanal "Molten Craft" visual identity — same content and sections, new authored-feeling look — on the existing vanilla stack.

**Architecture:** Full rewrite of `style.css` around a new CSS-variable token system; restructured semantic markup in `index.html` (asymmetric hero, bento services, image slots, inline SVG icons); `script.js` behavior preserved (hamburger, accordion, navbar-on-scroll, Formspree submit, IntersectionObserver reveal) with hardcoded colors updated. No build step, no dependencies.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, `aspect-ratio`), vanilla ES; Google Fonts (Fraunces, Hanken Grotesk, Spline Sans Mono); static preview via `npx serve` (`.claude/launch.json` → server name `my-website`, port 3000).

## Global Constraints

- Stack stays vanilla HTML/CSS/JS — **no build step, no dependencies, no framework**.
- Palette (exact hex): bg `#171310`, surface `#211A14`, surface-2 `#2A2118`, border `#2E2519`, border-strong `#3A3126`, text `#F2EADF`, muted `#9A8B7C`, accent `#FF6A1A`, accent-deep `#D9480F`.
- Fonts: headings `Fraunces`, body/UI `Hanken Grotesk`, technical labels `Spline Sans Mono`. Always with system fallbacks; loaded with `preconnect` + `display=swap`.
- Molten accent used **sparingly**: CTAs, one hero headline word, focus states, thin highlights — never large fills or neon glows.
- **Preserve** the contact form's Formspree POST to `https://formspree.io/f/xbdvgewv` and its validation behavior.
- **Remove** these "vibe-coded" tells: floating CSS cube, emoji-glyph icons (`● ■ ▲ ◆`), blanket fade-up, neon glow shadows, centered-everything symmetry.
- Keep all body copy. One exception: hero headline re-set to end on a molten word ("Craftsmanship in every *layer*.").
- Accessibility: visible focus states, ARIA on nav toggle + accordion, semantic HTML.
- `prefers-reduced-motion: reduce` disables all reveals/transitions.
- No `<img>` assets yet — image slots are styled empty `<figure>` elements with `aspect-ratio`.

**Verification model:** There is no test runner. Each task is verified in the browser preview: start/reuse the server (`preview_start` name `my-website`), reload, check `preview_console_logs` for errors, inspect structure/CSS with `preview_snapshot`/`preview_inspect`, and screenshot the reworked section. "Expected: PASS" below means the described visual/behavioral result holds with a clean console.

---

### Task 1: Foundation — tokens, fonts, base styles, texture utilities

Lays the new design system every later task consumes. After this task the page renders on the espresso base with the new fonts and grain, even though sections still use old markup.

**Files:**
- Modify: `index.html` (head: replace font/title links; body: add grain overlay element)
- Modify: `style.css` (full replace of `:root` + reset + base + utility layers)

**Interfaces:**
- Produces (CSS variables consumed by all later tasks): `--clr-bg`, `--clr-surface`, `--clr-surface-2`, `--clr-border`, `--clr-border-strong`, `--clr-text`, `--clr-muted`, `--clr-accent`, `--clr-accent-deep`, `--radius`, `--max-w`, `--ease`.
- Produces (utility classes): `.container`, `.section`, `.eyebrow` (mono label), `.grain` (fixed grain overlay), `.layer-lines` (repeating hairline background), `.btn`/`.btn-primary`/`.btn-ghost`, `.reveal` (reveal target retargeted in Task 8).
- Produces (font families): `'Fraunces'`, `'Hanken Grotesk'`, `'Spline Sans Mono'` with fallbacks.

- [ ] **Step 1: Replace the `<head>` font + title block in `index.html`**

Replace lines 6–8 (title + favicon + stylesheet links) with:

```html
  <title>Rev3D | Custom 3D Printing Studio</title>
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Hanken+Grotesk:wght@400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap" />
  <link rel="stylesheet" href="style.css" />
```

- [ ] **Step 2: Add the grain overlay element as the first child of `<body>`**

Immediately after `<body>` insert:

```html
  <div class="grain" aria-hidden="true"></div>
```

- [ ] **Step 3: Replace the top of `style.css` (reset + `:root` + base + utilities)**

Replace the current lines 1–52 (reset through the `h2` rule) with:

```css
/* ── RESET & BASE ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --clr-bg:            #171310;
  --clr-surface:       #211A14;
  --clr-surface-2:     #2A2118;
  --clr-border:        #2E2519;
  --clr-border-strong: #3A3126;
  --clr-text:          #F2EADF;
  --clr-muted:         #9A8B7C;
  --clr-accent:        #FF6A1A;
  --clr-accent-deep:   #D9480F;
  --radius:            14px;
  --max-w:             1120px;
  --ease:              cubic-bezier(0.22, 1, 0.36, 1);
}

html { scroll-behavior: smooth; }

body {
  font-family: 'Hanken Grotesk', system-ui, -apple-system, sans-serif;
  background: var(--clr-bg);
  color: var(--clr-text);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 {
  font-family: 'Fraunces', Georgia, 'Times New Roman', serif;
  font-weight: 500;
  color: var(--clr-text);
  line-height: 1.08;
  letter-spacing: -0.015em;
}
h2 { font-size: clamp(1.9rem, 4vw, 2.8rem); margin-bottom: 18px; }
h3 { font-size: 1.25rem; }

p { color: var(--clr-muted); }

a { color: inherit; }

.container { max-width: var(--max-w); margin: 0 auto; padding: 0 clamp(20px, 5vw, 40px); }

.section { padding: clamp(72px, 12vw, 128px) 0; position: relative; }

/* ── EYEBROW (mono label) ── */
.eyebrow {
  font-family: 'Spline Sans Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--clr-accent);
  display: inline-block;
  margin-bottom: 16px;
}

/* ── TEXTURE: film grain overlay ── */
.grain {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ── TEXTURE: layer-line hairlines ── */
.layer-lines {
  background-image: repeating-linear-gradient(
    to bottom,
    var(--clr-border) 0,
    var(--clr-border) 1px,
    transparent 1px,
    transparent 9px
  );
}

/* ── BUTTONS ── */
.btn {
  display: inline-block;
  padding: 13px 26px;
  border-radius: var(--radius);
  font-family: 'Hanken Grotesk', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.2s var(--ease), background 0.2s var(--ease), border-color 0.2s var(--ease);
}
.btn-primary { background: var(--clr-accent); color: #17130F; }
.btn-primary:hover { background: var(--clr-accent-deep); color: #F2EADF; transform: translateY(-2px); }
.btn-ghost { background: transparent; border-color: var(--clr-border-strong); color: var(--clr-text); }
.btn-ghost:hover { border-color: var(--clr-accent); color: var(--clr-accent); }
.btn-full { width: 100%; text-align: center; }

/* ── SCROLL REVEAL ── */
.reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.7s var(--ease), transform 0.7s var(--ease); }
.reveal.visible { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; transition: none; }
  * { animation: none !important; }
}
```

- [ ] **Step 4: Verify in preview**

Start the server (`preview_start` name `my-website`), reload, then `preview_console_logs` (level error) and `preview_inspect` on `body`.
Expected: PASS — background is `#171310`, body font resolves to Hanken Grotesk, a faint grain is visible, no console errors. (Sections below still show old styling — expected at this stage.)

- [ ] **Step 5: Commit**

```bash
git add index.html style.css
git commit -m "feat(rev3d): add Molten Craft design tokens, fonts, and texture utilities"
```

---

### Task 2: Navigation

**Files:**
- Modify: `index.html` (nav block, lines 13–26)
- Modify: `style.css` (replace navbar + nav-links + hamburger rules)
- Modify: `script.js` (navbar-on-scroll background color, lines 44–46)

**Interfaces:**
- Consumes: tokens + `.container`, `.btn`/`.btn-primary` from Task 1.
- Produces: `.navbar`, `.nav-inner`, `.nav-links`, `.nav-cta`, `.hamburger` (JS in `script.js` already toggles `.open` on `#hamburger` and `#navLinks` — keep those IDs).

- [ ] **Step 1: Replace the nav markup (`index.html` lines 13–26)**

```html
  <nav class="navbar" id="navbar">
    <div class="container nav-inner">
      <a href="#home" class="logo">Rev<span>3D</span></a>
      <ul class="nav-links" id="navLinks">
        <li><a href="#about" class="nav-close">About</a></li>
        <li><a href="#services" class="nav-close">Services</a></li>
        <li><a href="#faq" class="nav-close">FAQ</a></li>
        <li><a href="#contact" class="nav-close nav-cta">Get a quote</a></li>
      </ul>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
```

- [ ] **Step 2: Replace the navbar/nav-links/hamburger CSS block in `style.css`**

Replace the existing `.navbar` … `.nav-links a:hover` rules (and the hamburger rules further down) with:

```css
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: rgba(23, 19, 16, 0.72);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: background 0.3s var(--ease), border-color 0.3s var(--ease);
}
.navbar.scrolled { background: rgba(23, 19, 16, 0.94); border-bottom-color: var(--clr-border); }
.nav-inner { display: flex; align-items: center; justify-content: space-between; height: 68px; }
.logo { font-family: 'Fraunces', serif; font-size: 1.3rem; font-weight: 600; text-decoration: none; letter-spacing: -0.02em; }
.logo span { color: var(--clr-accent); }
.nav-links { list-style: none; display: flex; align-items: center; gap: 30px; }
.nav-links a { color: var(--clr-muted); text-decoration: none; font-size: 0.92rem; font-weight: 500; transition: color 0.2s var(--ease); }
.nav-links a:hover { color: var(--clr-text); }
.nav-cta {
  padding: 9px 18px; border: 1px solid var(--clr-border-strong); border-radius: 10px;
  color: var(--clr-text) !important;
}
.nav-cta:hover { border-color: var(--clr-accent); color: var(--clr-accent) !important; }
.hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 6px; }
.hamburger span { width: 24px; height: 2px; background: var(--clr-text); transition: transform 0.3s var(--ease), opacity 0.3s var(--ease); }
.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

@media (max-width: 760px) {
  .hamburger { display: flex; }
  .nav-links {
    position: fixed; inset: 68px 0 auto 0; flex-direction: column; gap: 4px;
    background: rgba(23, 19, 16, 0.98); padding: 20px clamp(20px, 5vw, 40px) 28px;
    border-bottom: 1px solid var(--clr-border);
    transform: translateY(-120%); transition: transform 0.35s var(--ease);
  }
  .nav-links.open { transform: none; }
  .nav-links a { padding: 12px 0; font-size: 1.05rem; width: 100%; }
  .nav-cta { display: inline-block; margin-top: 8px; }
}
```

- [ ] **Step 3: Update the navbar-on-scroll handler in `script.js` (lines 42–47)**

Replace with a class toggle plus `aria-expanded` sync on the hamburger:

```js
// ── NAVBAR BACKGROUND ON SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});
```

Then in the hamburger handler (lines 5–8) add the ARIA sync:

```js
hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(open));
});
```

- [ ] **Step 4: Verify in preview**

Reload. `preview_console_logs` (error) clean. `preview_screenshot`. Resize to mobile (`preview_resize` preset mobile), `preview_click` `#hamburger`, `preview_snapshot` to confirm the overlay menu opens and `aria-expanded` flips.
Expected: PASS — slim transparent nav, molten "Get a quote" pill, working mobile overlay, background deepens after scrolling.

- [ ] **Step 5: Commit**

```bash
git add index.html style.css script.js
git commit -m "feat(rev3d): rework navigation with molten CTA and mobile overlay"
```

---

### Task 3: Hero

**Files:**
- Modify: `index.html` (hero block, lines 28–43)
- Modify: `style.css` (replace `.hero*` rules; remove `.hero-bg-shape` / cube CSS)

**Interfaces:**
- Consumes: tokens, `.container`, `.eyebrow`, `.btn`/`.btn-primary`/`.btn-ghost`, `.layer-lines`, `.reveal` from Task 1.
- Produces: `.hero`, `.hero-grid`, `.hero-copy`, `.hero-visual`, `.slot` (shared image-slot component reused by Task 4).

- [ ] **Step 1: Replace the hero markup (`index.html` lines 28–43)**

```html
  <section class="hero" id="home">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">// custom 3d printing</span>
        <h1 class="hero-title">Craftsmanship<br>in every <em>layer</em>.</h1>
        <p class="hero-sub">
          Precision parts, prototypes, and custom pieces — printed to spec with
          fast turnaround and honest pricing.
        </p>
        <div class="hero-actions">
          <a href="#contact" class="btn btn-primary">Get a free quote</a>
          <a href="#services" class="btn btn-ghost">See what we offer</a>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-lines layer-lines"></div>
        <figure class="slot slot--hero">
          <span class="slot-label">a print in progress</span>
        </figure>
      </div>
    </div>
  </section>
```

- [ ] **Step 2: Replace the hero CSS (and delete cube/`.hero-bg-shape` rules)**

```css
.hero { min-height: 100vh; display: flex; align-items: center; padding: 96px 0 64px; position: relative; overflow: hidden; }
.hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: clamp(32px, 6vw, 72px); align-items: center; width: 100%; }
.hero-title { font-size: clamp(2.6rem, 7vw, 4.6rem); }
.hero-title em { font-style: italic; color: var(--clr-accent); }
.hero-sub { font-size: 1.1rem; max-width: 460px; margin: 22px 0 32px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 14px; }
.hero-visual { position: relative; aspect-ratio: 4 / 5; }
.hero-lines { position: absolute; inset: 0; opacity: 0.4; mask-image: radial-gradient(70% 60% at 60% 40%, #000 40%, transparent 100%); }
.slot {
  position: relative; display: flex; align-items: flex-end; padding: 16px;
  border: 1px solid var(--clr-border-strong); border-radius: var(--radius);
  background: var(--clr-surface); overflow: hidden;
}
.slot-label { font-family: 'Spline Sans Mono', monospace; font-size: 0.72rem; color: var(--clr-muted); letter-spacing: 0.06em; }
.slot--hero { position: absolute; inset: 12% 0 12% 18%; }

@media (max-width: 860px) {
  .hero-grid { grid-template-columns: 1fr; }
  .hero-visual { display: none; }
  .hero { min-height: auto; padding-top: 120px; }
}
```

- [ ] **Step 3: Verify in preview**

Reload. Console clean. `preview_inspect` `.hero-title em` → color `rgb(255, 106, 26)`. `preview_screenshot`.
Expected: PASS — asymmetric hero, Fraunces headline with molten "layer", layer-line visual on the right (hidden ≤860px), no cube anywhere.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat(rev3d): asymmetric hero with molten headline and layer-line motif"
```

---

### Task 4: About

**Files:**
- Modify: `index.html` (about block, lines 45–80)
- Modify: `style.css` (replace `.about*` rules; remove `.cube-wrapper`/`.about-stats` old rules)

**Interfaces:**
- Consumes: tokens, `.container`, `.eyebrow`, `.slot`/`.slot-label` (Task 3), `.reveal`.
- Produces: `.about-grid`, `.stats`, `.stat`.

- [ ] **Step 1: Replace the about markup (`index.html` lines 45–80)**

```html
  <section class="about section" id="about">
    <div class="container about-grid">
      <figure class="slot slot--about reveal">
        <span class="slot-label">your workspace / a finished print</span>
      </figure>
      <div class="about-copy reveal">
        <span class="eyebrow">// our story</span>
        <h2>Turning digital designs into things you can hold</h2>
        <p>
          Rev3D started with a passion for turning digital designs into
          high-quality physical objects. That focus on detail and reliability
          is behind every order we take on.
        </p>
        <p>
          Whether you need a single custom piece or a small batch, you'll get
          accurate results, fair pricing, and clear communication from start
          to finish.
        </p>
        <ul class="stats">
          <li class="stat"><strong>500+</strong><span>parts printed</span></li>
          <li class="stat"><strong>48hr</strong><span>typical turnaround</span></li>
          <li class="stat"><strong>5★</strong><span>avg. rating</span></li>
        </ul>
      </div>
    </div>
  </section>
```

- [ ] **Step 2: Replace the about CSS**

```css
.about-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(28px, 5vw, 64px); align-items: center; }
.slot--about { aspect-ratio: 4 / 5; }
.about-copy p { margin-bottom: 16px; }
.stats { list-style: none; display: flex; flex-wrap: wrap; gap: 32px; margin-top: 28px; padding-top: 24px; border-top: 1px solid var(--clr-border); }
.stat { display: flex; flex-direction: column; }
.stat strong { font-family: 'Fraunces', serif; font-size: 1.9rem; font-weight: 500; color: var(--clr-text); }
.stat span { font-family: 'Spline Sans Mono', monospace; font-size: 0.72rem; letter-spacing: 0.06em; color: var(--clr-muted); text-transform: uppercase; margin-top: 4px; }

@media (max-width: 760px) { .about-grid { grid-template-columns: 1fr; } }
```

- [ ] **Step 3: Verify in preview**

Reload. Console clean. Scroll to `#about`. `preview_snapshot` shows the three stats as a mono-labeled row (not cards). `preview_screenshot`.
Expected: PASS — offset two-column about, labeled image slot on the left, editorial stat row.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat(rev3d): editorial about section with image slot and mono stat row"
```

---

### Task 5: Services (bento)

**Files:**
- Modify: `index.html` (services block, lines 82–110)
- Modify: `style.css` (replace `.services*`/`.card*` rules)

**Interfaces:**
- Consumes: tokens, `.container`, `.eyebrow`, `.reveal`.
- Produces: `.services-bento`, `.tile`, `.tile--feature`, `.tile-icon`, `.tile-tag`.

- [ ] **Step 1: Replace the services markup (`index.html` lines 82–110)**

Each tile uses an inline Lucide-style SVG (stroke `currentColor`). Feature tile is Props & Cosplay.

```html
  <section class="services section" id="services">
    <div class="container">
      <span class="eyebrow">// what we offer</span>
      <h2>Services built around your project</h2>
      <div class="services-bento">
        <article class="tile tile--feature reveal">
          <span class="tile-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 6v6c0 5 3.5 7.5 8 10 4.5-2.5 8-5 8-10V6z"/><path d="M9 12l2 2 4-4"/></svg></span>
          <h3>Props &amp; Cosplay</h3>
          <span class="tile-tag">helmets · armor · replicas</span>
          <p>Helmets, armor, replicas, and prop pieces printed to fit your build and ready for finishing and paint.</p>
        </article>
        <article class="tile reveal">
          <span class="tile-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg></span>
          <h3>Miniatures</h3>
          <span class="tile-tag">fine detail</span>
          <p>Tabletop miniatures, wargaming pieces, and collectibles printed with fine detail and a clean finish.</p>
        </article>
        <article class="tile reveal">
          <span class="tile-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span>
          <h3>Custom designs</h3>
          <span class="tile-tag">STL · OBJ</span>
          <p>Have an idea, sketch, or STL file? Send it over and we'll bring your design to life with precision.</p>
        </article>
        <article class="tile reveal">
          <span class="tile-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></span>
          <h3>Everyday items</h3>
          <span class="tile-tag">practical</span>
          <p>Phone stands, cable organizers, mounts, and replacement parts — practical solutions built to last.</p>
        </article>
      </div>
    </div>
  </section>
```

- [ ] **Step 2: Replace the services CSS**

```css
.services-bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 40px; }
.tile {
  background: var(--clr-surface); border: 1px solid var(--clr-border); border-radius: 18px;
  padding: 24px; display: flex; flex-direction: column; gap: 8px;
  transition: border-color 0.25s var(--ease), transform 0.25s var(--ease), background 0.25s var(--ease);
}
.tile:hover { border-color: var(--clr-border-strong); background: var(--clr-surface-2); transform: translateY(-3px); }
.tile--feature { grid-row: span 2; justify-content: flex-end; background: var(--clr-surface-2); }
.tile-icon { width: 46px; height: 46px; display: grid; place-items: center; border-radius: 12px; background: rgba(255,106,26,0.12); color: var(--clr-accent); margin-bottom: 4px; }
.tile-tag { font-family: 'Spline Sans Mono', monospace; font-size: 0.72rem; letter-spacing: 0.04em; color: var(--clr-accent); text-transform: lowercase; }
.tile p { font-size: 0.95rem; }
.tile--feature h3 { font-size: 1.7rem; }

@media (max-width: 860px) { .services-bento { grid-template-columns: 1fr 1fr; } .tile--feature { grid-row: auto; grid-column: 1 / -1; } }
@media (max-width: 560px) { .services-bento { grid-template-columns: 1fr; } .tile--feature { grid-column: auto; } }
```

- [ ] **Step 3: Verify in preview**

Reload. Console clean. `preview_snapshot` confirms four tiles, feature tile larger. `preview_inspect` `.tile-icon svg` renders (no broken emoji). `preview_screenshot`.
Expected: PASS — bento layout with one tall feature tile + three, thin-line SVG icons, mono spec tags, no emoji glyphs.

- [ ] **Step 4: Commit**

```bash
git add index.html style.css
git commit -m "feat(rev3d): bento services layout with line icons and spec tags"
```

---

### Task 6: FAQ

**Files:**
- Modify: `index.html` (faq block, lines 112–140)
- Modify: `style.css` (replace `.faq*` rules)

**Interfaces:**
- Consumes: tokens, `.container`, `.eyebrow`, `.reveal`. JS accordion (lines 32–39 of `script.js`) already toggles `.active` on `.faq-item` via `.faq-question` clicks — keep those class names.
- Produces: restyled `.faq-list`, `.faq-item`, `.faq-question`, `.faq-icon`, `.faq-answer`.

- [ ] **Step 1: Replace the faq markup (`index.html` lines 112–140)**

Keep the five existing Q&A pairs verbatim; only the wrapper/eyebrow change. Add `aria-expanded`.

```html
  <section class="faq section" id="faq">
    <div class="container faq-inner">
      <span class="eyebrow">// faq</span>
      <h2>Common questions</h2>
      <div class="faq-list">
        <div class="faq-item reveal">
          <button class="faq-question" aria-expanded="false">What file formats do you accept? <span class="faq-icon" aria-hidden="true"></span></button>
          <div class="faq-answer"><p>We accept STL and OBJ files. If you're unsure which format your software exports, send it over and we'll take care of it.</p></div>
        </div>
        <div class="faq-item reveal">
          <button class="faq-question" aria-expanded="false">How long does it take? <span class="faq-icon" aria-hidden="true"></span></button>
          <div class="faq-answer"><p>Most orders are completed within 48 hours. Larger or more complex prints may take longer, and we'll always provide a clear timeline upfront.</p></div>
        </div>
        <div class="faq-item reveal">
          <button class="faq-question" aria-expanded="false">What materials do you use? <span class="faq-icon" aria-hidden="true"></span></button>
          <div class="faq-answer"><p>We primarily print in PLA and PETG. If you need a specific material, reach out and we'll let you know what's possible.</p></div>
        </div>
        <div class="faq-item reveal">
          <button class="faq-question" aria-expanded="false">How do I place an order? <span class="faq-icon" aria-hidden="true"></span></button>
          <div class="faq-answer"><p>Fill out the contact form below or email us directly. Include your file along with any details about size, color, and quantity.</p></div>
        </div>
        <div class="faq-item reveal">
          <button class="faq-question" aria-expanded="false">How much does it cost? <span class="faq-icon" aria-hidden="true"></span></button>
          <div class="faq-answer"><p>Pricing depends on size, material, and complexity. Contact us for a free, no-obligation quote.</p></div>
        </div>
      </div>
    </div>
  </section>
```

- [ ] **Step 2: Replace the faq CSS (hairline dividers + rotating molten `+`)**

The `.faq-icon` uses CSS pseudo-elements to draw a `+` that becomes `–` when active.

```css
.faq-inner { max-width: 780px; }
.faq-list { margin-top: 32px; }
.faq-item { border-top: 1px solid var(--clr-border); }
.faq-item:last-child { border-bottom: 1px solid var(--clr-border); }
.faq-question {
  width: 100%; text-align: left; background: none; border: none; cursor: pointer;
  font-family: 'Fraunces', serif; font-size: 1.15rem; font-weight: 500; color: var(--clr-text);
  padding: 22px 40px 22px 0; position: relative; display: flex; justify-content: space-between; align-items: center; gap: 16px;
}
.faq-icon { position: relative; width: 16px; height: 16px; flex-shrink: 0; }
.faq-icon::before, .faq-icon::after { content: ''; position: absolute; background: var(--clr-accent); transition: transform 0.3s var(--ease), opacity 0.3s var(--ease); }
.faq-icon::before { top: 7px; left: 0; width: 16px; height: 2px; }
.faq-icon::after { top: 0; left: 7px; width: 2px; height: 16px; }
.faq-item.active .faq-icon::after { transform: rotate(90deg); opacity: 0; }
.faq-answer { max-height: 0; overflow: hidden; transition: max-height 0.35s var(--ease); }
.faq-answer p { padding-bottom: 22px; font-size: 1rem; }
.faq-item.active .faq-answer { max-height: 240px; }
```

- [ ] **Step 3: Sync `aria-expanded` in the accordion handler (`script.js` lines 32–39)**

```js
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) { item.classList.add('active'); btn.setAttribute('aria-expanded', 'true'); }
  });
});
```

- [ ] **Step 4: Verify in preview**

Reload. Console clean. `preview_click` a `.faq-question`, `preview_snapshot` shows the answer expanded and `aria-expanded="true"`; the `+` rotates to `–`. `preview_screenshot`.
Expected: PASS — hairline-divided accordion, Fraunces questions, molten toggling icon, one-open-at-a-time behavior preserved.

- [ ] **Step 5: Commit**

```bash
git add index.html style.css script.js
git commit -m "feat(rev3d): restyle FAQ as hairline accordion with molten toggle"
```

---

### Task 7: Contact

**Files:**
- Modify: `index.html` (contact block, lines 142–168)
- Modify: `style.css` (replace `.contact*`/form rules)
- Modify: `script.js` (form status colors, lines 61, 66, 78, 85 — swap to palette)

**Interfaces:**
- Consumes: tokens, `.container`, `.eyebrow`, `.btn`/`.btn-primary`/`.btn-full`. JS submit handler already reads `#contactForm`, `#formStatus`, and POSTs to Formspree — keep IDs and endpoint.
- Produces: `.contact-grid`, `.contact-copy`, `.contact-form`, `.field`, restyled inputs.

- [ ] **Step 1: Replace the contact markup (`index.html` lines 142–168)**

```html
  <section class="contact section" id="contact">
    <div class="container contact-grid">
      <div class="contact-copy reveal">
        <span class="eyebrow">// get in touch</span>
        <h2>Ready to start your project?</h2>
        <p>Fill out the form and we'll get back to you with a quote within one business day.</p>
        <p class="contact-email"><span class="eyebrow" style="margin:0;">or email</span><a href="mailto:rev316.jp@gmail.com">rev316.jp@gmail.com</a></p>
      </div>
      <form class="contact-form reveal" id="contactForm" novalidate>
        <div class="field">
          <label for="name">Your name</label>
          <input type="text" id="name" name="name" placeholder="Jane Smith" required />
        </div>
        <div class="field">
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" placeholder="jane@example.com" required />
        </div>
        <div class="field">
          <label for="message">Tell us about your project</label>
          <textarea id="message" name="message" rows="5" placeholder="Material, dimensions, quantity, deadline..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Send message</button>
        <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>
```

- [ ] **Step 2: Replace the contact/form CSS (warm inset fields, molten focus)**

```css
.contact-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(28px, 5vw, 64px); align-items: start; }
.contact-copy p { margin-top: 14px; }
.contact-email { display: flex; flex-direction: column; gap: 4px; margin-top: 24px; }
.contact-email a { font-family: 'Spline Sans Mono', monospace; color: var(--clr-accent); text-decoration: none; font-size: 1rem; }
.contact-email a:hover { text-decoration: underline; }
.contact-form { display: flex; flex-direction: column; gap: 18px; }
.field { display: flex; flex-direction: column; gap: 7px; }
.field label { font-size: 0.85rem; font-weight: 500; color: var(--clr-muted); }
.field input, .field textarea {
  font-family: 'Hanken Grotesk', sans-serif; font-size: 0.98rem; color: var(--clr-text);
  background: var(--clr-surface); border: 1px solid var(--clr-border); border-radius: 12px;
  padding: 13px 15px; transition: border-color 0.2s var(--ease), box-shadow 0.2s var(--ease); resize: vertical;
}
.field input::placeholder, .field textarea::placeholder { color: #6E6154; }
.field input:focus, .field textarea:focus { outline: none; border-color: var(--clr-accent); box-shadow: 0 0 0 3px rgba(255,106,26,0.15); }
.form-status { font-family: 'Spline Sans Mono', monospace; font-size: 0.85rem; min-height: 1.2em; margin-top: 4px; }

@media (max-width: 760px) { .contact-grid { grid-template-columns: 1fr; } }
```

- [ ] **Step 3: Update the form status colors in `script.js`**

Replace the hardcoded hex values in the submit handler so they match the palette (keep all logic and the Formspree endpoint unchanged):
- error color `#ff4444` → `#ff6b5e` (two occurrences: empty-fields and catch)
- "Sending..." color `#bf00ff` → `var(--clr-accent)` value `#FF6A1A`
- success color `#4caf50` → `#7BC47F`

```js
  if (!name || !email || !message) {
    status.style.color = '#ff6b5e';
    status.textContent = 'Please fill in all fields.';
    return;
  }

  status.style.color = '#FF6A1A';
  status.textContent = 'Sending...';
```

and in the success/catch branches:

```js
      status.style.color = '#7BC47F';
      status.textContent = 'Message sent! I\'ll get back to you soon.';
```

```js
  } catch {
    status.style.color = '#ff6b5e';
    status.textContent = 'Something went wrong. Try emailing directly.';
  }
```

- [ ] **Step 4: Verify in preview**

Reload. Console clean. `preview_click` the submit button with empty fields → `preview_snapshot` shows "Please fill in all fields." in warm red (validation still fires, no network call). `preview_inspect` `.field input:focus` after `preview_click` shows molten border. `preview_screenshot`.
Expected: PASS — asymmetric contact, warm inset fields with molten focus ring, mono email + status, Formspree endpoint untouched.

- [ ] **Step 5: Commit**

```bash
git add index.html style.css script.js
git commit -m "feat(rev3d): rework contact section with warm inset fields"
```

---

### Task 8: Footer, favicon, reveal retarget, and full-site verification

**Files:**
- Modify: `index.html` (footer block, lines 170–176)
- Modify: `style.css` (replace `.footer*` rules; final responsive/cleanup pass)
- Modify: `script.js` (retarget scroll-reveal selector, lines 18–29)
- Modify: `favicon.svg`

**Interfaces:**
- Consumes: everything prior. JS reveal currently observes `.fade-up`; retarget to `.reveal` (used by Tasks 3–7).

- [ ] **Step 1: Retarget the scroll-reveal in `script.js` (line 19)**

```js
const fadeEls = document.querySelectorAll('.reveal');
```

Add a staggered delay so grouped tiles cascade (insert inside the observer callback, before `add('visible')` is fine as-is; optional stagger):

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
```

- [ ] **Step 2: Replace the footer markup (`index.html` lines 170–176)**

```html
  <footer class="footer">
    <div class="footer-lines layer-lines" aria-hidden="true"></div>
    <div class="container footer-inner">
      <a href="#home" class="logo">Rev<span>3D</span></a>
      <p>&copy; 2026 Rev3D. All rights reserved.</p>
    </div>
  </footer>
```

- [ ] **Step 3: Replace the footer CSS**

```css
.footer { position: relative; padding: 40px 0; border-top: 1px solid var(--clr-border); }
.footer-lines { position: absolute; top: -1px; left: 0; right: 0; height: 40px; opacity: 0.25; mask-image: linear-gradient(to bottom, #000, transparent); }
.footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.footer-inner p { font-family: 'Spline Sans Mono', monospace; font-size: 0.8rem; color: var(--clr-muted); }
```

- [ ] **Step 4: Refresh `favicon.svg` to the molten mark**

Replace file contents with a warm rounded-square "R" on espresso:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#171310"/>
  <path d="M11 23V9h6.2c2.6 0 4.3 1.6 4.3 4 0 1.9-1 3.2-2.8 3.7L22 23h-3.3l-2.9-5.6H14V23z M14 14.9h2.9c1.1 0 1.8-.6 1.8-1.6s-.7-1.6-1.8-1.6H14z" fill="#FF6A1A"/>
</svg>
```

- [ ] **Step 5: Full-site verification pass**

Reload. `preview_console_logs` (error) clean end-to-end.
- Desktop (`preview_resize` preset desktop): scroll the full page; `preview_screenshot`.
- Tablet (preset tablet) and mobile (preset mobile): `preview_screenshot` each; confirm hero stacks, bento collapses, nav overlay works.
- `preview_resize` with `colorScheme: dark` is N/A (site is its own dark theme) — skip.
- Confirm reveals fire once on scroll and the mobile menu, accordion, and form validation all still work.

Expected: PASS — cohesive Molten Craft site across all three widths, clean console, all interactions functional.

- [ ] **Step 6: Commit**

```bash
git add index.html style.css script.js favicon.svg
git commit -m "feat(rev3d): footer, favicon, staggered reveals, and responsive polish"
```

---

## Notes for the implementer

- Work top-down through `style.css`: after Task 1 the file is tokens + base + utilities; each later task appends/*replaces* its own section block. If old rules (e.g. `.hero-bg-shape`, `.cube`, `.about-stats`, `.card`, `.faq-icon` old styles) remain, delete them when you rework that section so no dead CSS lingers.
- Never touch the Formspree endpoint `https://formspree.io/f/xbdvgewv`.
- If `python`/`npx serve` differ on this machine, the preview server name is `my-website` (already in `.claude/launch.json`); just `preview_start` it.
- After the final task, per the project workflow, ensure everything is committed.
```
