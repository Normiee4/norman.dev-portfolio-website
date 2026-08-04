# DESIGN.md — Portfolio Design System
**Style direction:** Cloudy Sky × Pixel Skeuomorphism
**Status:** Locked. Follow this document exactly. Any deviation must be called out and justified, not silently improvised.

---

## 0. Design Thesis

The subject is a developer's personal sky — soft, unhurried, daytime-blue, built up out of small hand-placed pixel objects (clouds, suns, floppy disks, badges) the way a person arranges toys on a shelf. It is **not** neon synthwave, **not** a dark-mode dashboard, and **not** flat modern SaaS. It is a bright, pastel, physical-feeling UI where every card, button, and icon looks like it was cut out of an 8/16-bit sprite sheet and placed onto a soft gradient sky.

**One sentence rule:** if an element looks like it belongs in a dark neon control panel, cut it. If it looks like it belongs in a daytime pixel-art game world (think *Stardew Valley* sky, *Animal Crossing* UI warmth, *Kirby* softness — described only, never imitated or copied), keep it.

**Signature element:** a parallax cloud layer that drifts continuously behind the content at 3 depths, and a single pixel-sprite sun that migrates across the top of the page and shifts the background gradient from dawn → morning → noon → afternoon → night as the user scrolls from hero → contact. This is the one big idea. Everything else stays disciplined around it.

---

## 1. Color System

All colors are defined as CSS custom properties in HSL-derived hex, scaled 50 (lightest) → 900 (darkest). Base/default shade for most UI usage is **500**, unless a component spec below says otherwise.

### 1.1 Sky Blue — primary, backgrounds, hero gradient
```
--sky-50:  #F0F8FC
--sky-100: #DCEEF7
--sky-200: #B8DDF0
--sky-300: #8FC9E8
--sky-400: #6BB6DE
--sky-500: #4A9FD4   /* base */
--sky-600: #3A82B3
--sky-700: #2C6690
--sky-800: #1F4A6D
--sky-900: #14324A
```

### 1.2 Cloud — neutrals, card surfaces, base background
```
--cloud-50:  #FFFFFF
--cloud-100: #FDFBF6
--cloud-200: #F9F4EA
--cloud-300: #F3ECDA
--cloud-400: #E8DFC5
--cloud-500: #DACEA9  /* base — cloud shadow/edge tone */
--cloud-600: #BDAF8C
--cloud-700: #9A8E6E
--cloud-800: #766D54
--cloud-900: #524C3B
```

### 1.3 Sunset Coral — primary accent, CTAs, active states
```
--coral-50:  #FFF1EC
--coral-100: #FFDCD0
--coral-200: #FFB8A3
--coral-300: #FF9075
--coral-400: #FF6F4D
--coral-500: #F0532E  /* base */
--coral-600: #CC3F1F
--coral-700: #A32F16
--coral-800: #7A210F
--coral-900: #52150A
```

### 1.4 Pixel Mint — success, "done" states, secondary badges
```
--mint-50:  #EFFCF6
--mint-100: #D3F7E6
--mint-200: #A6EFCE
--mint-300: #78E4B4
--mint-400: #4FD79B
--mint-500: #2EBD80  /* base */
--mint-600: #229864
--mint-700: #19754C
--mint-800: #125338
--mint-900: #0B3524
```

### 1.5 Sun Gold — secondary accent, highlights, hover glows
```
--gold-50:  #FFFAEB
--gold-100: #FFF0C2
--gold-200: #FFE08F
--gold-300: #FFCE5C
--gold-400: #FFBD33
--gold-500: #F5A623  /* base */
--gold-600: #D3860F
--gold-700: #A9670C
--gold-800: #7F4C0A
--gold-900: #543107
```

### 1.6 Ink Navy — text, pixel borders, shadows
```
--ink-50:  #EEF1F5
--ink-100: #D3DAE3
--ink-200: #A8B5C6
--ink-300: #7C8FA8
--ink-400: #566B87
--ink-500: #35506D
--ink-600: #293F57
--ink-700: #1E2E40
--ink-800: #141F2C
--ink-900: #0B121A   /* base — body text, all pixel borders/shadows */
```

### 1.7 Usage Rules (strict)

| Purpose | Token |
|---|---|
| Page background gradient | Day cycle on scroll: dawn → morning → noon → afternoon → night (see §4.2) |
| Card surface | `cloud-100` or `cloud-50` |
| Card border (pixel/skeuomorphic) | `ink-900`, always solid, always 2–4px, never anti-aliased/soft |
| Body text | `ink-800` on light surfaces |
| Headline text | `ink-900` |
| Primary CTA button | fill `coral-500`, border `ink-900`, hover fill `coral-400`, active/pressed fill `coral-600` |
| Secondary button | fill `cloud-50`, border `ink-900`, hover fill `gold-100` |
| Success / completed task | `mint-500` fill, `ink-900` border |
| Link / interactive text | `sky-700`, hover `coral-600` |
| Shadow (all elements) | flat offset shadow using `ink-900` at 100% opacity, never blurred (see §3.3) |

**Never** use pure black (`#000000`) or pure white (`#FFFFFF`) as a fill color — only `ink-900` and `cloud-50` respectively, to keep everything inside the palette family. Pure white is permitted only as a highlight pixel (1–2px) on sprite icons for a glint/shine effect.

---

## 2. Typography

Three roles, per the pairing rule — never reach for a fourth. All fonts below are free/Google Fonts, self-hosted or loaded via `next/font`.

### 2.1 Display / Pixel Headline — **Silkscreen** (bold weight)
- Use for: hero headline, section titles (`h1`, `h2`)
- This is a true pixel-grid font, chunky enough to stay readable at large sizes unlike thinner pixel fonts
- Always set in `ink-900`, occasionally `coral-500` for the one hero accent word
- Letter-spacing: `0.02em` minimum — pixel fonts collapse without breathing room
- Never use below 20px — it becomes illegible

### 2.2 Badge / Micro-label — **Press Start 2P**
- Use for: nav tags, small pixel badges, status chips, "VIEW" buttons, timestamps in the retro-clock widget, all-caps eyebrow labels
- Always uppercase, always short (2–4 words max per instance) — this font is dense and hostile to long text
- Base size 10–12px only

### 2.3 Body / UI — **Quicksand** (Regular / Medium / SemiBold)
- Use for: paragraphs, nav links, form labels, project descriptions, contact form
- This is the readability workhorse — rounded terminals to stay warm/soft and match the cloud aesthetic without competing with the pixel fonts
- Weights: 400 body copy, 500 UI labels, 600 emphasis/buttons

### 2.4 Data / Mono — **Space Mono**
- Use for: stat numbers, dates, tech-stack tags, code snippets, the retro-clock digits
- Regular for values, Bold for emphasized numbers (e.g. "7 mos experience")

### 2.5 Type Scale
```
--text-xs:   12px / 16px   (Space Mono / Press Start 2P labels)
--text-sm:   14px / 20px   (Quicksand body-small)
--text-base: 16px / 26px   (Quicksand body)
--text-lg:   20px / 28px   (Quicksand emphasis / Silkscreen small headers)
--text-xl:   28px / 34px   (Silkscreen h3)
--text-2xl:  40px / 46px   (Silkscreen h2)
--text-3xl:  64px / 68px   (Silkscreen h1 — hero only, clamp down to 40px on mobile)
```

### 2.6 Rules
- Never pair Silkscreen with Press Start 2P in the same visual block (both pixel, both compete) — one pixel font per component
- Body copy is **always** Quicksand — never Space Mono for anything longer than a single line of data
- All pixel-font text is uppercase or the grid breaks visually; Quicksand can be sentence case

---

## 3. Pixel Skeuomorphism Component Rules

This is the section that keeps the whole thing from sliding into either (a) flat modern UI or (b) full synthwave dashboard. Follow strictly.

### 3.1 Borders
- Every card, button, badge, and input has a **solid 2–4px `ink-900` border** — no exceptions, no gradients on borders
- Border-radius: **0px or 4px only.** No smooth 8–24px rounded corners anywhere. If a "soft cloud" shape is wanted, build it as a literal pixel-stepped cloud silhouette (SVG with blocky steps), not a border-radius trick.

### 3.2 Corner treatment
- Card corners get a small **pixel-notch** (a literal 4×4px or 8×8px square cut from each corner via `clip-path`, in the style of retro game dialog boxes) rather than a rounded corner — this is the primary "skeuomorphic pixel" signature at the component level, distinct from the cloud-drift signature at the page level.

### 3.3 Shadows
- Flat, hard-offset drop shadows only: `box-shadow: 4px 4px 0 var(--ink-900);`
- No blur radius, ever. Blur reads as modern/flat-design, which breaks the pixel-object illusion.
- On hover/press states for buttons: shrink the offset to `2px 2px 0` and translate the element `2px, 2px` to simulate a physical button press.

### 3.4 Icons
- All icons are literal pixel-art sprites (16×16, 32×32, or 48×48 grid, exported crisp/un-antialiased with `image-rendering: pixelated`), not line icons, not filled modern icons
- Social/glyph icons come from `@pxlkit/social` (16×16 pixel-art pack), rendered as inline SVGs flattened to `currentColor` via `components/pixel/PxlIcon.tsx` so they inherit text color on light/dark buttons — brand glyphs (LinkedIn/TikTok) don't exist in the set, so semantic stand-ins are used (Message for email, UserGroup for LinkedIn, Hashtag for TikTok)
- Icon subjects pull from the sky/cloud/retro-tech world: floppy disks for saved items, sun/cloud sprites for status, cassette or CRT-monitor sprites for media, pixel envelope for contact
- Icon palette is restricted to the 6 palettes above — no arbitrary colors introduced per icon

### 3.5 Buttons
```
Default:  fill coral-500, border ink-900 (3px), shadow 4px 4px 0 ink-900, corner-notch 6px
Hover:    fill coral-400, shadow unchanged
Active:   fill coral-600, shadow 2px 2px 0 ink-900, translate(2px, 2px)
Disabled: fill cloud-400, border ink-300, no shadow
```

### 3.6 Cards (project cards, skill badges)
- Base: `cloud-100` fill, `ink-900` 3px border, corner-notches, flat shadow
- Project cards specifically: styled as a **pixel postcard** — a thin `cloud-50` inner border simulating a photo mat, small pixel-cloud sticker in one corner (replaces the reference image's "washi tape" — same compositional idea, different object, on-theme)
- Hover: card lifts via shadow growing to `6px 6px 0`, no scale/rotate transforms (rotation reads as the synthwave-polaroid look we explicitly moved away from)

### 3.7 Progress / stat bars
- Segmented/blocky bars only (discrete pixel chunks, ~8px per segment with 2px gaps) — never a smooth gradient fill bar
- Fill color `mint-500` for positive/complete metrics, `gold-500` for in-progress, always on a `cloud-300` track with `ink-900` border

### 3.8 Motion
- Two motion languages, used deliberately and never mixed on the same element:
  - **Cloud layer (page-level signature):** smooth, slow, `ease-linear`, continuous drift — this is the one place easing should feel analog/soft
  - **UI elements (buttons, cards, badges):** stepped/instant, `steps(2)` or near-instant transitions (≤120ms) — this is what makes pixel objects feel like pixel objects and not smoothed-over modern components
- No parallax-tilt-on-mouse, no smooth spring physics on cards — that reads as modern glassmorphism, which is the opposite direction

---

## 4. Layout

### 4.1 Page structure (single landing page, section anchors)
```
[Nav — sticky, cloud-50 bg, pixel-bordered bottom, logo-left / anchor-links-right]
[Hero — full viewport height, sky gradient bg, sun sprite top-right, drifting cloud layer; headline "Meet Norman" + a pixel-font typing subhead that cycles "Fullstack Developer / Software Developer / App Builder" with a blinking block cursor (static text under prefers-reduced-motion)]
[About — two-column: pixel-avatar/sprite left, Quicksand bio right]
[Skills / Stack — grid of pixel badge chips, grouped by category]
[Projects — horizontal scroll-snap carousel (Zen-Berry / Verifi PH / Ambag), postcard style per §3.6, pixel prev/next arrows + dot indicators]
[Experience — single timeline entry styled as a pixel "quest log" or terminal card: FocusLab-Tech Corp, Fullstack Dev Intern, Dec 2025–Jun 2026]
[Connect — contact form (name/email/message) + contact info, styled as a pixel "mailbox" card]
[Footer — thin, cloud-800 bg, ink-50 text, small pixel icon links]
```

### 4.2 Scroll-driven day cycle

Full dawn → night cycle interpolated continuously on page scroll via `motion` `useScroll` — never per-section hard cuts. Phase anchors at scroll progress `[0, .2, .5, .75, 1]`:

| Phase | Scroll | Gradient top → mid → bottom | Sun |
|---|---|---|---|
| Dawn | 0% | `sky-300 → gold-100 → coral-100` (cool→warm sunrise) | high, upper-right, `coral-300` |
| Morning | 20% | `sky-200 → sky-100 → sky-50` (pastel transition to day) | high, right |
| Noon | 50% | `sky-100 → sky-200 → sky-400` (pale-to-deep blue) | peak, bright `gold-400` |
| Afternoon | 75% | `gold-200 → coral-100 → sky-300` (warm→cool sunset) | low/setting right, warm `coral-400` |
| Night | 100% | `ink-700 → ink-800 → ink-900` | gone; moon sprite fades in |

- All colors come from the 6 palettes (§1) — no arbitrary hexes introduced.
- The gradient uses **3 stops** (top → mid → bottom) so each phase carries a composition. The two golden-hour phases are directional: **dawn is cool → warm** (blue sky warming to peach toward the bottom) and **afternoon is warm → cool** (gold glowing at the top, cooling to blue toward the bottom); noon is all-blue, night is ink-dark. All daytime stops stay in the pastel 50–300 range (midday horizon may reach `sky-400`) so phases blend softly into each other on scroll — no saturated jumps.
- **Section anchoring:** dawn lives on Hero (home), morning spans About → Skills (transition to day), noon sits on Projects (work), afternoon on Experience, and night on Connect/Footer.
- Sun fades out across the night phase; a pixel moon (round `cloud-100` with a soft shadow-crescent + craters) replaces it. **East/west placement:** the sun stays anchored to the right edge (`right-[8%]`) — the east — while the moon drifts to and settles on the **left (west)** edge by night (`left` ~8%), so it stays clear of the Connect form card (right column). Connect/Footer sit on the dark end and use light text.
- **Sky sprites:** a small flock of pixel birds (dark `ink-500/600`) drifts horizontally across the upper sky during the day and fades out at night. At night a pixel star field (twinkling `cloud-100`/`gold-200` clusters) fades in with the moon. Both are disabled under `prefers-reduced-motion`.
- **Parallax:** cloud rows translateY at 3 speeds (far least, near most, up to ~70px) to deepen the sky.
- **Scroll pacing:** the page uses `scroll-snap-type: y proximity` with `scroll-snap-stop: always` on sections, so scrolling lands and pauses at each section instead of gliding fast. Both snap and smooth-scroll are disabled under `prefers-reduced-motion`.

### 4.3 Spacing scale
```
--space-1: 4px   --space-4: 24px   --space-7: 64px
--space-2: 8px   --space-5: 32px   --space-8: 96px
--space-3: 16px  --space-6: 48px   --space-9: 128px
```

### 4.4 Breakpoints
```
--bp-sm: 480px   (mobile)
--bp-md: 768px   (tablet)
--bp-lg: 1024px  (small desktop)
--bp-xl: 1280px  (desktop, primary design target)
```
- Mobile-first: every section renders single-column at base; layouts widen at breakpoints, never shrink a desktop layout down.
- Hero headline: `text-3xl` below `--bp-sm`, `text-5xl` at `sm`, `text-6xl` at `lg`
- Grids: Skills 1-col → 2-col at `sm` → 4-col at `lg`; Connect 1-col → 2-col at `lg`; About 1-col → 2-col at `md`
- Project cards: scroll-snap carousel, cards `w-[85%]` capped at `max-w-md`, swipeable on touch
- Pixel corner-notches and borders stay at full size at all breakpoints — never scale down the pixel grid, only the layout around it

---

## 5. Accessibility Floor (non-negotiable)

- All text/background combinations meet WCAG AA contrast (4.5:1 body, 3:1 large text) — verify `ink-800` on `cloud-100` and `coral-500` on `cloud-50` specifically before shipping
- Visible keyboard focus state on every interactive element: `outline: 3px solid var(--gold-500); outline-offset: 2px;` — the pixel aesthetic actually helps here, a hard-edged outline fits the visual language
- `prefers-reduced-motion`: disable cloud drift and sun-migration entirely, replace scroll-based sky gradient with a single static `sky-300` background
- Press Start 2P text never used for critical body content — screen readers and low-vision users need Quicksand-rendered equivalents available

---

## 6. What This Is Not (guardrails)

- Not neon/synthwave — no magenta, no purple-black backgrounds, no chromatic-aberration glitch text, no scanline overlays
- Not glassmorphism — no blur, no translucent frosted panels
- Not flat modern SaaS — no smooth rounded-corner cards, no soft blurred shadows, no gradient-fill buttons
- Not a literal 1:1 copy of any reference image — the Life OS mockup and ohhmydesign.com are structural/interaction references only; palette, type, and final component design are original to this document