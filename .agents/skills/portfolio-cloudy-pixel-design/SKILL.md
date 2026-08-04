---
name: portfolio-cloudy-pixel-design
description: Enforces the "Cloudy Sky x Pixel Skeuomorphism" design system for Norman's portfolio site. Use this skill whenever building, editing, or reviewing ANY UI component, page, color, font, spacing, shadow, border, icon, or animation for this portfolio project — even if the request doesn't explicitly mention "design," "style," or "DESIGN.md." Triggers on any component work (hero, nav, project cards, buttons, badges, contact form, skills grid), any color/token question, any font pairing question, and any code review of this repo's frontend. If a proposed choice is not covered by the full spec in references/DESIGN.md, stop and ask rather than improvising a look that could drift toward synthwave/neon, flat modern SaaS, or glassmorphism — the three explicitly forbidden directions.
---

# Portfolio Design System — Cloudy Sky x Pixel Skeuomorphism

Full, authoritative spec lives in `references/DESIGN.md`. Read it in full before writing or reviewing any UI code for this project — do not rely on the summary below alone once you're actually implementing components, since exact hex values, the full 50–900 scales, and the accessibility floor are only in that file.

## Non-negotiables (fast checklist — full detail in references/DESIGN.md)

Before shipping any component, verify all of these:

- [ ] **Borders**: solid 2–4px `ink-900`, never a gradient, never anti-aliased-soft
- [ ] **Corners**: 0px or 4px border-radius only, OR a pixel-notch clip-path — never smooth 8–24px rounding
- [ ] **Shadows**: flat offset only (`4px 4px 0 var(--ink-900)`), zero blur radius, ever
- [ ] **Colors**: only from the 6 defined palettes (sky, cloud, coral, mint, gold, ink) at their defined 50–900 shades — no arbitrary hex values introduced ad hoc
- [ ] **Fonts**: exactly 3 roles — Silkscreen (display/pixel headline), Press Start 2P (micro-badges only, ≤4 words, uppercase), Quicksand (all body/UI copy), plus Space Mono for stat/data values. Never mix Silkscreen + Press Start 2P in the same component.
- [ ] **Icons**: literal pixel-art sprites (`image-rendering: pixelated`), never line icons or modern filled icons
- [ ] **Motion**: cloud-drift layer is the only place for smooth/linear easing; every other UI element uses stepped or ≤120ms near-instant transitions
- [ ] **Progress bars**: blocky/segmented fill, never a smooth gradient bar

## The one signature idea

A parallax cloud layer (3 depths) drifts continuously behind all content, and a pixel-sprite sun migrates across the page as the user scrolls, shifting the background gradient through a full day cycle dawn → morning → noon → afternoon → night (a pixel moon replaces the sun at the dark end, where Connect/Footer use light text). The page also uses scroll-snap `proximity` pacing so scrolling pauses at each section. Don't add competing "big ideas" — everything else stays disciplined and quiet around this one signature.

## When something isn't covered

If you're about to make a design decision not explicitly covered in `references/DESIGN.md` (a new component type, an edge case in responsive behavior, a new icon subject, etc.), stop and ask the user rather than improvising — improvisation is exactly how projects drift toward the three forbidden directions:
- **Neon/synthwave** (magenta, purple-black bg, glitch text, scanlines)
- **Glassmorphism** (blur, translucent frosted panels)
- **Flat modern SaaS** (smooth rounded corners, soft blurred shadows, gradient-fill buttons)

## Accessibility floor (always check, no exceptions)

- WCAG AA contrast on every text/background pair actually used
- Visible focus state: `outline: 3px solid var(--gold-500); outline-offset: 2px;`
- `prefers-reduced-motion`: kill cloud drift + sun migration, fall back to static `sky-300` background
- Press Start 2P never carries essential body content — pair with a Quicksand equivalent for screen readers

## Reference files

- `references/DESIGN.md` — full color scales (50–900, all 6 palettes), typography scale, component specs (buttons/cards/bars), layout section order, scroll-progression spec, breakpoints, spacing scale, and the full accessibility section. Read this before any real implementation work.