# AGENTS.md — Portfolio Build Instructions

This file governs any AI coding agent (Claude Code, Codex, Cursor, etc.) working in this repository. Read this in full before making changes. For visual/design rules, this file defers entirely to `DESIGN.md` — do not duplicate or reinterpret design decisions here, follow that file exactly.

The git repo and all project files live at the repo root. Run all commands from the repo root. `CLAUDE.md` is a one-line redirect to this file — keep it in sync if the header changes.

**Current state:** The site was redesigned from the original "Cloudy Sky × Pixel Skeuomorphism" into a **Red/Black/White professional brand identity** (DESIGN.md v2). All landing sections are built — fonts (Space Grotesk + Inter + Space Mono), full palette, Nav, Hero (profile photo + "Norman Bautista" + role line), About (photo GlowCard), Skills, Projects (single-card 3D flip carousel), Experience (GlowCard timeline), Achievements (compact GlowCard strip: Awards & Activities + Certifications), Connect (form wiring to `/api/contact`), Footer, and a static subtle-gradient `SkyLayer` remnant. Pixel fonts, sprites, corner-notches, hard shadows, and game-language copy ("Quest Log", "Field Notes", "Send a Pigeon") have been removed. Responsive pass is done — mobile-first: single-column base, `sm:480 / md:768 / lg:1024 / xl:1280` breakpoints. `content.ts` holds all copy from §6. Remaining per §5: `/projects/[slug]` case-study pages if Norman opts in (open decision). In §3, (✓) marks files that exist today. The Resend package is installed; the route exists but needs `RESEND_API_KEY` in `.env.local` to actually send.

---

## 1. Project Overview

A single-page personal portfolio site for **Norman Enricko B. Bautista**, a 4th-year BSIT student and fullstack developer, built to support active job applications for junior/entry-level fullstack, software developer, and software engineering intern roles.

**Single job of this page:** convince a hiring reviewer, in under two minutes of scrolling, that Norman ships production-ready code fast, adapts across stacks, and has real shipped work to point to — then make it trivially easy to contact him.

**Design direction:** Red/Black/White Brand Identity — clean professional dev portfolio. Full spec in `DESIGN.md` (v2). Do not improvise outside it — see `DESIGN.md` §6 "What This Is Not" for forbidden directions (retro pixel-art/game UI, neon/synthwave, glassmorphism, generic flat SaaS).

---

## 2. Tech Stack (locked — do not substitute without asking)

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), TypeScript — `@/*` path alias maps to `./src/*` |
| Styling | Tailwind CSS v4 — CSS-first config via `@theme` tokens in `src/app/globals.css`; there is NO `tailwind.config.*` file |
| Component primitives | ShadCN (`components.json` style `base-nova`) — backed by `@base-ui/react` (Base UI), NOT Radix; visually overridden per DESIGN.md §3, keep only for accessible behavior |
| Animation | `motion` (formerly Framer Motion) — import from `motion/react`, NOT the deprecated `framer-motion` package |
| Icons | `lucide-react` — standard line icons (Mail, Linkedin, ArrowUpRight, etc.), 16–20px, `currentColor`. No pixel sprites, no `@pxlkit` icon packs, no `shapeRendering="crispEdges"` |
| Fonts | `next/font/google` (✓ wired in `src/app/fonts.ts`, applied in layout) — Space_Grotesk, Inter, Space_Mono (DESIGN.md §2) |
| Email | Resend (`resend` npm package) — Route Handler at `src/app/api/contact/route.ts` (✓ exists), API key in `.env.local` as `RESEND_API_KEY` (never commit; `.gitignore` ignores `.env*`). The package and route are installed/written; `.env.local` does not exist yet — create it with a real key to enable the form |
| Deployment | Vercel |

Do not add GSAP, styled-components, Emotion, or a second animation library. Do not add a CMS — all content is static/hardcoded from this file and `DESIGN.md` for v1.

### Commands (no test framework in this repo)

- `npm run dev` — dev server
- `npm run lint` — ESLint 9 flat config (`eslint.config.mjs`)
- `npm run build` — production build (Next runs TS type checking here)
- `npx tsc --noEmit` — standalone typecheck (no `typecheck` script exists)

---

## 3. File Structure Conventions (target; ✓ = exists now)

```
/src
  /app
    /layout.tsx            (✓) root layout — font variables applied here, SkyLayer mounted
    /page.tsx              (✓) single landing page, imports all sections in order (see §5)
    /globals.css           (✓) Tailwind v4 `@theme` tokens + shadcn defaults; DESIGN.md §1 palette lives here
    /fonts.ts              (✓) next/font declarations
    /api/contact/route.ts  (✓) POST handler, calls Resend (needs RESEND_API_KEY in .env.local to send)
  /components
    /sections/             (✓) one file per page section (Nav, Hero, About, Skills, Projects, Experience, Achievements, Connect, Footer)
    /ui/                   (✓) ShadCN components (button, card, input, label, textarea), overridden per DESIGN.md
    /pixel/                (✓) legacy dir retained for SkyLayer (now a static gradient); Cloud/Sun/Moon/Star/Bird/Avatar sprites deleted, PxlIcon/SocialIcon replaced by lucide-react
    /motion/               (✓) Reveal (scroll entrance)
  /lib
    /utils.ts              (✓) `cn()` helper
    /content.ts            (✓) exported constants for all copy in §6 below (single source of truth, do not hardcode copy inline in components)
DESIGN.md
AGENTS.md
CLAUDE.md                 — one-line redirect to this file
```

Keep copy in `lib/content.ts`, not scattered inline in JSX — makes future edits (new project, updated role) a one-file change. Until `content.ts` is created, treat §6 of this file as the copy source.

---

## 4. Skills

Installed under `.agents/skills/` (see `skills-lock.json`). Skill names are exact — note `ui-ux-pro-max`, not `uiux-promax`.

- `portfolio-cloudy-pixel-design` — **OUTDATED**. It enforces the retired pixel design (v1) and will fight the current Red/Black/White system. Do NOT load it for this repo.
- `frontend-design` (built-in) — general distinctive-design discipline; use this instead.
- Do NOT use `ui-ux-pro-max` on this repo — it's tuned for a different (institutional/corporate) aesthetic and will pull the design in the wrong direction.

---

## 5. Build Order

Steps 1–12 are done under the v2 design system. Remaining work is the open decisions in §9.

1. ✅ `src/app/fonts.ts` + the full DESIGN.md §1 palette as `@theme` tokens in `src/app/globals.css` (all 3 scales, 50–900). Tailwind v4 is CSS-first — do NOT create a `tailwind.config.*` file
2. ✅ Root layout + global CSS variables (colors, spacing scale from DESIGN.md §4.3)
3. ✅ Nav (sticky, hairline-bordered)
4. ✅ Hero — headline, role line, subtle static gradient background
5. ✅ About (photo tile)
6. ✅ Skills / Stack grid
7. ✅ Projects (single-card flip carousel — see DESIGN.md §3.8)
8. ✅ Experience
9. ✅ Achievements (compact GlowCard strip: Awards & Activities + Certifications)
10. ✅ Connect (form + `/api/contact` route)
11. ✅ Footer
12. ✅ Accessibility pass (DESIGN.md §5): contrast check, focus states, `prefers-reduced-motion` fallback
13. ✅ Responsive pass across all breakpoints (DESIGN.md §4.4)
14. ✅ GlowCard spotlight surfaces (About, Experience, Achievements — DESIGN.md §3.6a)

After each section, do a quick self-check against the DESIGN.md §3 non-negotiables checklist before moving to the next.

---

## 6. Content (from CV — source of truth for all copy)

### 6.1 Identity
- **Name:** Norman Enricko B. Bautista
- **Location:** Taytay, Philippines
- **Email:** bautistanorman2005@gmail.com
- **LinkedIn:** linkedin.com/in/norman-enricko-bautista-1769572a8
- **Title/role framing:** 4th-year BS Information Technology student & Fullstack Developer

### 6.2 Hero / Summary
Use as the basis for hero subhead and About copy — rewrite in a more human, less resume-formal register for web copy, but keep the substance:

> Driven 4th-year BS Information Technology student and Fullstack Developer specializing in rapid product development and building secure, scalable software and web applications. Highly adept at analyzing and systemizing product plans into functional MVPs by adapting to modern, pragmatic tech stacks that maximize execution speed and efficiency. Recognized for a solution-oriented mindset, architectural adaptability, and a strong track record of shipping production-ready code.

### 6.3 Technical Skills (for the Skills grid, grouped exactly like this)

**Frontend:** HTML5, CSS3, JavaScript, React.js, Material UI, Tailwind CSS, Next.js, ShadCN
**Backend & Database:** MySQL, Supabase, Express.js, Laravel, PHP
**Tools:** Git/GitHub, VS Code, Docker, GitHub Actions, Copilot, Opencode, Vercel, Render, SEO/GEO
**Soft Skills:** Communication, Teamwork, Adaptability, Continuous Learning, Async Collaboration

### 6.4 Work Experience

**Junior Developer Intern (Fullstack) — FocusLab-Tech Corp.**
Dec 2025 – Jun 2026
Tech stack: React, Angular, Laravel, PHP, MySQL, Docker, GitHub Actions

- QA & Optimization: Debugged and maintained the flagship SaaS application, Enviabl, drastically reducing regression issues to accelerate production release cycles and maximize client-side uptime.
- Web Development: Developed and deployed 3 high-performance commercial landing websites for the company, its flagship product, and agency branch — improving digital footprint and product visibility.
- System Migration: Spearheaded development of the multi-tenant Roles and Permissions module during "Project Zeus," migrating core enterprise architecture from Angular to React.

*Note for the agent:* internship has already ended (per Norman's records) — write this in past tense, not "currently interning."

### 6.5 Projects

**Verifi PH** — Hackathon Project
Role: Sole Backend Developer
- Designed and managed the server-side architecture, built API endpoints, engineered the core AI service logic integrated with Cloudflare AI.

**Ambag** — Hackathon Project
Role: Frontend Developer
- Translated complex Figma designs into responsive code, built custom Tailwind themes, implemented smooth fluid animations using Framer Motion.

**Zen-Berry** — Personal Project
Role: Sole Fullstack Developer
- Orchestrated an agentic coding workflow using AI assistants to rapidly generate core MVP features, system design schemas, and technical documentation (PRD, Stack Architecture).
- Designed the relational database, implemented secure authentication, deployed the live application.
- **Live link:** zen-berry.vercel.app — this is the only project with a live demo link; give it visual priority in the carousel (e.g. a "LIVE" red badge) per DESIGN.md badge component §3.7 conventions.

### 6.6 Achievements & Activities
- Semi-Finalist, BPI Datawave Hackathon 2025 (Aug 2025)
- Top 5, Community Votes — Devkada: Codekada Hackathon (Jun 2026)
- Software Development Team Lead, AWS Learning Club – Alpha
- Volunteer Member, Workflow PH

*Agent note:* these can live as a compact badge row (achievement chips) either inside the Experience section or as a small strip above Connect — don't give them a full dedicated section, they're supporting proof, not a primary section.

### 6.7 Certifications
- DICT-WD001: Principles of Web Development and Introduction to HTML
- DICT-WD002: Designing a Website using HTML and CSS
- DICT-WD003: Basic JavaScript for Web Development
- freeCodeCamp: Responsive Web Design
- freeCodeCamp: JavaScript Data Structures and Algorithms
- DataCamp: Introduction to SQL
- DataCamp: Intermediate SQL
- DataCamp: Docker Containerization and Virtualization

*Agent note:* low priority for a hiring-focused single-page site. Default to leaving these OUT of the main scroll and instead surfacing them as a small expandable/"view all" accordion near Skills, or omit entirely for v1 — confirm with Norman before dedicating a full section to this list, since it competes for attention with the Projects section which is a stronger signal for junior-dev hiring.

### 6.8 Education
- **BS Information Technology** — Rizal Technological University, Philippines — Expected Graduation: July 2027
  Relevant coursework: Fullstack Development, Database Design and Systems, Software Engineering, Project Leads
- **Senior High School, STEM** — Technological Institute of the Philippines — SY 2021–2023
  Relevant coursework: Web Development, Database Systems, UI/UX Design

*Agent note:* keep this brief — one or two lines inside About or a small footer-adjacent line, not a dedicated heavy section. A hiring reviewer scanning a junior-dev portfolio cares more about Projects + Experience than coursework detail.

---

## 7. Section-by-Section Content Mapping

| Section | Primary content |
|---|---|
| Hero | Name, title framing ("Fullstack Developer" + "BSIT '27"), one-line hook drawn from §6.2, circular profile photo, primary CTA → Connect, secondary CTA → Projects |
| About | Expanded §6.2 summary in first-person, conversational register (per DESIGN.md §5 writing rules — active voice, plain verbs); photo tile in a GlowCard |
| Skills | §6.3, grouped exactly as 4 categories, mono tag chips |
| Projects | §6.5, single-card carousel with 3D flip transition, prev/next + dots, Zen-Berry gets the "LIVE" badge treatment |
| Experience | §6.4, clean timeline GlowCard per DESIGN.md §4.1 |
| Achievements | §6.6 + §6.7, compact two-card GlowCard strip — Awards & Activities and Certifications |
| Connect | Contact form (name/email/message) + email/LinkedIn direct links, clean form card per DESIGN.md §4.1 |
| Footer | Education (§6.8) condensed to one line, copyright, small social/contact icon row |

---

## 8. Copywriting Rules (applies to all sections)

Per `@DESIGN.md` §5 (writing-in-design) and general portfolio-copy sense:

- Rewrite CV bullet points into web-native voice — active, first-person where natural, plain verbs. Don't paste resume bullets verbatim into hero/about copy; resume register and web-portfolio register are different audiences (a scanning recruiter vs. an ATS parser).
- Keep Space Mono text (per DESIGN.md §2.3) to short labels only — never put a full CV bullet in that font.
- Every CTA button says exactly what happens: "Send message," not "Submit." "View project," not "Learn more."
- No filler adjectives not already earned by the CV content ("passionate," "rockstar," etc.) — Norman's actual track record (3 deployed commercial sites, hackathon placements, live shipped project) is strong enough to state plainly.

---

## 9. Open Decisions (ask Norman before implementing)

- [ ] Whether to add per-project case-study subpages (`/projects/[slug]`) in v1 or keep everything on the single landing page for now
- [ ] Final CTA destination — resume PDF download link, or contact form only

*Resolved: Certifications (§6.7) and achievements (§6.6) now live in a compact dedicated Achievements section (Awards & Activities + Certifications), added after Experience.*