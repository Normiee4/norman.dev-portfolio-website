# DESIGN.md — Portfolio Design System
**Style direction:** Red/Black/White Brand Identity — Clean Professional Dev Portfolio
**Status:** Locked. Follow this document exactly. Any deviation must be called out and justified, not silently improvised.

---

## 0. Design Thesis

The subject is a professional fullstack developer with a strong personal brand: **red, black, and white**. The site reads like a well-made developer product — clean, precise, confident — with a single bold red accent that ties it to Norman's identity (his TikTok content brand is red/black/white). It is **not** pixel-art retro, **not** a game UI, **not** neon synthwave, and **not** generic flat SaaS. Every surface is white or near-white, text and structure are near-black, and red is used sparingly and deliberately as the accent that makes the brand memorable.

**One sentence rule:** if an element looks like it belongs in a retro pixel game (offset shadows, chunky borders, corner notches, pixel sprites, retro pixel fonts), cut it. If it looks like a clean, thoughtfully-built developer product — Vercel, Linear, Stripe-grade restraint — keep it.

**Signature element:** a faint, static, fixed white→cool-grey gradient behind the content. It is the only remnant of the site's original "sky" theme, kept so subtle it reads as polished depth rather than decoration. There is no scroll-driven day cycle, no sun/moon, no parallax clouds, no birds or stars.

---

## 1. Color System

Three families, each scaled 50 (lightest) → 900 (darkest).

### 1.1 Brand Red — the accent. CTAs, links, highlights, focus.
```
--red-50:  #FDF2F4
--red-100: #FAE2E5
--red-200: #F5C6CB
--red-300: #ED9BA5
--red-400: #E56A79
--red-500: #E63946   /* base — primary accent */
--red-600: #C92A37
--red-700: #A3222D
--red-800: #7B1A24
--red-900: #4E1017
```

### 1.2 Ink — the primary brand. Text, headings, structure, footer.
```
--ink-50:  #F5F6F7
--ink-100: #E9EBEE
--ink-200: #D4D8DE
--ink-300: #AEB5C0
--ink-400: #878F9D
--ink-500: #636B7A
--ink-600: #474E5B
--ink-700: #333A45
--ink-800: #20252D
--ink-900: #101114   /* base — body text, headings, structural surfaces */
```

### 1.3 Cloud — the white surface family. Backgrounds, cards, elevation.
```
--cloud-50:  #FFFFFF
--cloud-100: #FCFCFD
--cloud-200: #F7F7F9
--cloud-300: #EFEFF2
--cloud-400: #E4E5E9
--cloud-500: #D5D7DC
--cloud-600: #B9BBC3
--cloud-700: #9497A1
--cloud-800: #6B6E79
--cloud-900: #454752
```

### 1.4 Usage Rules (strict)

| Purpose | Token |
|---|---|
| Page background | `cloud-100`; a fixed subtle white→`cloud-200` gradient sits behind content (§4.2) |
| Card surface | `cloud-50` |
| Card border | `cloud-400` 1px hairline, soft (not black, not chunky) |
| Body text | `ink-900` on light surfaces (near-black, not `ink-800` — high contrast) |
| Muted text | `ink-500` / `ink-600` |
| Primary CTA button | fill `ink-900`, text `cloud-50`, hover fill `ink-700` |
| Accent CTA / highlight | fill `red-500`, text `cloud-50`, hover fill `red-600` |
| Link / interactive text | `red-600`, hover `red-700` |
| Eyebrow / micro-label | `red-600`, set in mono |
| LIVE / status badge | fill `red-500`, text `cloud-50` |
| Focus ring | `red-500` outline, 3px, 2px offset |
| Shadow (all elements) | soft, blurred, low-opacity `ink-900` (see §3.3) |

**Never** use pure black (`#000000`) or pure white (`#FFFFFF`) as a fill color — only `ink-900` and `cloud-50` respectively, to keep everything inside the palette family.

---

## 2. Typography

Three roles. All fonts are free/Google Fonts, loaded via `next/font`.

### 2.1 Display / Headline — **Space Grotesk** (500/600/700)
- Use for: hero headline, section titles (`h1`, `h2`, `h3`)
- A modern grotesque with a subtle technical character — the "developer product" voice
- Always set in `ink-900`, occasionally `red-500` for one accent word
- Tight tracking (`tracking-tight`) at display sizes, never uppercase
- Sizes: hero `text-4xl` → `text-6xl` clamp, sections `text-3xl` → `text-4xl`

### 2.2 Body / UI — **Inter** (400/500/600/700)
- Use for: paragraphs, nav links, form labels, project descriptions, buttons
- The readability workhorse — neutral, precise, professional
- Weights: 400 body copy, 500 UI labels, 600 emphasis/buttons

### 2.3 Data / Mono — **Space Mono**
- Use for: eyebrow labels, tech-stack tags, dates, stat numbers, role tags
- The "technical accent" — never used for more than a single line of data
- All-caps for eyebrow/tag labels at 11–13px, mono line-height

### 2.4 Type Scale
```
--text-xs:   12px / 16px   (Space Mono labels, tags)
--text-sm:   14px / 20px   (Inter body-small, mono small)
--text-base: 16px / 26px   (Inter body)
--text-lg:   20px / 28px   (Inter emphasis / small headers)
--text-xl:   28px / 34px   (Space Grotesk h3)
--text-2xl:  40px / 46px   (Space Grotesk h2)
--text-3xl:  64px / 68px   (Space Grotesk h1 — hero only, clamp down to 40px on mobile)
```

### 2.5 Rules
- Headings are Space Grotesk only — never Inter for a heading, never mono for a heading
- Mono is only for data/labels/tags — never paragraphs
- Body copy is always Inter — never mono for anything longer than one line
- Keep headings in sentence case, never uppercase, per §2.1

---

## 3. Professional Component Rules

### 3.1 Borders
- Cards use a **1px hairline `cloud-400` border** — soft and subtle, never black, never chunky
- Interactive elements that need edge definition (buttons) use fill contrast instead of thick borders
- Card radius: **`rounded-2xl`** (18px, `calc(var(--radius) * 1.8)` with `--radius: 0.625rem`). Controls/buttons: `rounded-lg`. No 0px, no pixel-notches, no hard-cut corners

### 3.2 Surfaces
- Cards sit on `cloud-50` with a soft shadow — elevation via depth, not outline
- Section backgrounds alternate subtly between `cloud-100` (base) and `cloud-50` to create rhythm

### 3.3 Shadows
- Soft, blurred, low-opacity only:
```
--shadow-card:    0 1px 2px rgb(16 17 20 / 0.05), 0 10px 30px -12px rgb(16 17 20 / 0.12);
--shadow-card-lg: 0 2px 4px rgb(16 17 20 / 0.06), 0 20px 48px -16px rgb(16 17 20 / 0.18);
```
- No hard-offset shadows, no zero-blur drop shadows, no double-shadow pixel tricks
- Hover: card lifts gently (`-translate-y-1`) with a larger shadow — smooth, not stepped

### 3.4 Icons
- Line icons from `lucide-react` (already a dependency) — Mail, Linkedin, ArrowUpRight, etc.
- No pixel sprites, no `@pxlkit` icon packs, no `shapeRendering="crispEdges"`
- Icons inherit `currentColor`; 16–20px, `strokeWidth={2}` or the lucide default
- Icon color follows text/link color rules (§1.4)

### 3.5 Buttons
```
Primary:   fill ink-900, text cloud-50, hover ink-700, rounded-lg, shadow-card-sm
Accent:    fill red-500, text cloud-50, hover red-600
Secondary: fill cloud-50, 1px border cloud-400, text ink-900, hover border-ink-300
Disabled:  opacity-50, pointer-events-none
```
- Smooth color transitions (~150ms), no hard "press" transform

### 3.6 Cards (standard)
- `cloud-50` fill, 1px `cloud-400` hairline border, `rounded-2xl`, `shadow-card`
- Used by Skills category cards, Connect form, and the Projects card
- Project cards: clean product cards with a mono role tag, Space Grotesk title, Inter summary, tag chips, and a "View project" link with an `ArrowUpRight` icon
- Hover: lift `-translate-y-1` + `shadow-card-lg`, no rotation

### 3.6a Spotlight cards (GlowCard)
- **Signature interactive surface** used by the About, Experience, and Achievements cards — a white card with a **light crimson spotlight** that follows the pointer
- Implementation: `src/components/ui/spotlight-card.tsx`, consumed as `<GlowCard glowColor="crimson" customSize>`
- Look: near-white surface (`hsl(356 45% 97% / 0.9)`), `rounded-2xl`, soft shadow, plus a pointer-tracked crimson radial glow (opacity ~0.22, lightness ~68) and a matching rounded glow ring (`--glow-radius: 18` to match `rounded-2xl`)
- Text inside stays the standard dark-on-light recipe (`ink-900`/`ink-700`); the card body remains white
- Size via `customSize` + `className` (e.g. `h-full` / `w-full`) rather than the fixed `sm/md/lg` presets when embedded in section grids
- Pointer tracking is a light `pointermove` listener with `touchAction: none`; respects `prefers-reduced-motion` by rendering statically

### 3.7 Tag / badge chips
- Tech tags: `cloud-100` fill, `cloud-300` 1px border, Space Mono 11–12px uppercase, `ink-700` text
- Accent badges (LIVE, status): fill `red-500`, text `cloud-50`, Space Mono uppercase

### 3.8 Motion
- One motion language: **smooth and subtle** — staggered `Reveal` scroll entrances (`motion/react`), gentle hover lifts, smooth transitions
- Projects carousel: single-card view with a **3D flip transition** (`rotateY` 90°→0°, `mode="wait"`, ~400ms) driven by arrow buttons and dots; `prefers-reduced-motion` falls back to an instant swap
- No stepped/instant transitions, no hard offset pops, no continuous ambient drift
- Everything respects `prefers-reduced-motion` (Reveal renders static; no infinite animations)

---

## 4. Layout

### 4.1 Page structure (single landing page, section anchors)
```
[Nav — sticky, cloud-50 bg with backdrop blur, hairline bottom border, monogram left / anchor-links right]
[Hero — full viewport height, subtle gradient bg, circular profile photo with red gradient ring, "Norman Bautista" headline with red accent word, mono role line, two CTAs]
[About — two-column: photo tile inside a crimson GlowCard left, Inter bio right]
[Skills / Stack — grid of category cards with mono tag chips]
[Projects — single-card carousel with 3D flip transition (Zen-Berry / Verifi PH / Ambag), arrow buttons + dots, one card per dot]
[Experience — crimson GlowCard timeline: FocusLab-Tech Corp, Fullstack Dev Intern, Dec 2025–Jun 2026]
[Achievements — compact two-card GlowCard strip: Awards & Activities | Certifications]
[Connect — contact form (name/email/message) + direct contact links]
[Footer — black (ink-900), cloud-50 text, small icon links]
```

### 4.2 Background
- Fixed, static, `pointer-events-none`, `-z-10` layer behind all content
- A faint vertical gradient: `white → cloud-200` (subtle depth, no motion, no scroll linkage)
- No sun, moon, clouds, birds, stars, parallax, or day/night cycle — ever
- No `scroll-snap` on sections (it reads as gimmicky); `scroll-smooth` anchor navigation only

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
- Mobile-first: every section renders single-column at base; layouts widen at breakpoints
- Hero headline: `text-4xl` below `--bp-sm`, `text-5xl` at `sm`, `text-6xl` at `lg`
- Grids: Skills 1-col → 2-col at `sm` → 4-col at `lg`; Connect 1-col → 2-col at `lg`; About 1-col → 2-col at `md`; Achievements 1-col → 2-col at `lg`
- Project cards: single focused card with a 3D flip transition (rotateY) driven by arrows + dots — one card per dot, `mode="wait"` flip, `prefers-reduced-motion` falls back to an instant swap

---

## 5. Accessibility Floor (non-negotiable)

- All text/background combinations meet WCAG AA contrast (4.5:1 body, 3:1 large text) — verify `ink-900` on `cloud-50` and `red-600` on `cloud-50` specifically before shipping
- Visible keyboard focus state on every interactive element: `outline: 3px solid var(--red-500); outline-offset: 2px;`
- `prefers-reduced-motion`: no infinite animations; scroll reveals render static
- Mono Space Mono text never used for critical body content — screen readers and low-vision users get Inter-rendered equivalents

---

## 6. What This Is Not (guardrails)

- Not retro pixel-art / game UI — no pixel sprites, pixel fonts (Silkscreen/Press Start 2P), hard offset shadows, corner notches, chunky borders, or crispEdges icons
- Not neon/synthwave — no magenta, no purple-black backgrounds, no glitch text, no scanlines
- Not glassmorphism — no strong blur/translucency beyond a subtle nav backdrop
- Not generic flat SaaS — the red/black/white brand and Space Grotesk + Space Mono accents keep it distinctive
- Not a literal copy of any reference — Vercel/Linear/Stripe are tone references only; palette, type, and components are original to this document
