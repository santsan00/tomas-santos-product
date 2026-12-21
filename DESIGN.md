# DESIGN.md

The design source of truth for the portfolio: positioning, the system, content rules, and the running critique log. `CLAUDE.md` covers how work gets done; this file covers **what** good looks like.

> Status: template. Fill in `TODO`s over time. Decisions go in §9, open issues in §10.

---

## 1. Positioning

- **One-liner:** TODO (current hero: "Crafting meaningful experiences through design, technology, and a deep understanding of people.")
- **Role / seniority:** TODO (e.g. Senior Product Designer)
- **Focus areas:** TODO (e.g. design systems, B2B SaaS, 0→1)
- **What should someone remember after 30 seconds?** TODO

## 2. Audience and goals

| Audience | What they need | Primary action |
|---|---|---|
| Recruiters | Role, level, location/availability, CV | Contact / download CV |
| Hiring managers / design leads | Depth of thinking, process, impact | Read a case study → contact |
| Peers / community | Point of view, writing, side projects | Follow / connect |
| TODO | | |

**Success metrics:** TODO (e.g. contact clicks, case study read depth, interview conversations started)

## 3. Voice and tone

- TODO: 3 adjectives (e.g. clear, warm, confident)
- Write in the first person, in plain language, with short sentences. Show outcomes, not adjectives.
- Avoid: TODO (e.g. buzzwords, "passionate", unbacked claims)

## 4. Visual principles

TODO: 3–5 principles that settle disagreements. For example:
1. *Content first:* the work is the hero; the UI stays quiet.
2. *Motion with purpose:* animation explains or rewards, never decorates.
3. TODO

**References / mood:** [rachelchen.tech](https://www.rachelchen.tech) (quiet list of work, tagged by type and year), [stanreimgen.space](https://www.stanreimgen.space) (OS-like, playful navigation). TODO: what specifically to take from each.

## 5. Design tokens

Mirrors `app/globals.css` (`@theme`) and the Figma variables. Change both together.

### Color
| Token | Value | Use | Contrast on `bg` |
|---|---|---|---|
| `bg` | `#000000` | Page background | — |
| `fg` | `#FFFFFF` | Primary text | 21:1 ✅ |
| `fg-muted` | white 75% | Secondary text | ~12:1 ✅ |
| `fg-subtle` | white 50% | Tertiary / labels | ~5.3:1 ✅ AA body |
| `fill-strong` | white 25% | Pill buttons | — |
| `fill` | white 10% | Cards, icon tiles | — |
| `dock` | black 25% + blur | Floating dock | — |
| `placeholder` | `#2A2A2A` | Image placeholders | — |

### Typography
- **Primary:** PP Agrandir Regular (licensed, self-hosted in `public/fonts/`), via `--font-sans` only. Brand may change.
- **Scale (size / line-height):** `xs` 12/16 · `sm` 14/20 · `base` 16/24 · `lg` 24/32 · `xl` 32/48. Tracking −0.28px.
- Body text should be at least 16px, with a line length of about 60–75 characters

### Spacing, grid, and layout
- Page gutter 24px (`gutter`), section padding 80px (`section`), grid gap 32px
- Max width 1728px (Figma frame), 2-column grids from `md`
- Breakpoints: Tailwind defaults (sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536)

### Motion
- Hover lifts (−4px) and colour fades; cursor-following image on past roles; halftone reacts to the cursor
- TODO: honour `prefers-reduced-motion` for all of the above

### Radius, borders, and elevation
- Radius `sm` 16 · `md` 28 · `lg` 32 · pills `full`. Dock tiles: shadow 0 2 4 black 10%, backdrop blur 50.

## 6. Components

| Component | File | Status | Notes |
|---|---|---|---|
| Header + timeline | `components/Header.tsx` | Exists | Live Lisbon clock |
| Currently working in | `components/CurrentlyWorking.tsx` | Exists | Placeholders |
| Highlights shortcuts | `components/Highlights.tsx` | Exists | |
| About teaser + halftone | `components/About.tsx`, `HalftonePortrait.tsx` | Exists | |
| Work (current + previous) | `components/Work.tsx` | Exists | Hover image |
| Contact | `components/Contact.tsx` | Exists | LinkedIn URL TODO |
| Dock | `components/Dock.tsx` | Exists | Tiles have no icons yet |
| Project card | — | TODO | Fed from Notion |
| Case study layout | — | TODO | |

Each component should cover these states: default · hover · focus-visible · active · disabled · loading · empty · error (where relevant).

## 7. Content model (Notion → site)

Projects and other content live in **Notion**. TODO: add the database URL(s).

### Project (Notion database properties → site fields)
| Notion property | Type | Site use | Required |
|---|---|---|---|
| Title | title | Card + page H1 | ✅ |
| Slug | text | URL `/work/[slug]` | ✅ |
| Summary | text | Card description, meta description | ✅ |
| Role | select | Case study header | ✅ |
| Company / client | text | | ✅ |
| Year / timeline | date | | ✅ |
| Team | text | | |
| Tags / disciplines | multi-select | Filtering | |
| Cover image | file | Card + OG image | ✅ |
| Outcome / metrics | text | Highlighted in case study | |
| NDA / protected | checkbox | Gated or summarized | |
| Featured / order | checkbox / number | Home ordering | |
| Published | checkbox | Only `true` is shown | ✅ |
| TODO | | | |

**Content sync:** TODO. Choose build-time fetch via the Notion API, a manual export to MDX/JSON, or ISR.

### Case study structure
1. Context: company, product, and your role
2. Problem: why it mattered
3. Process: key decisions and trade-offs (not every artifact)
4. Solution: visuals
5. Outcome: metrics, learnings
6. Next project link

### Other content
- About / bio: TODO (Notion page)
- Experience: TODO
- Writing / notes: TODO (optional)
- CV (PDF): TODO

## 8. Accessibility and quality standards

- Target: **WCAG 2.2 AA**
- Visible focus styles on all interactive elements (not the browser default on black)
- Keyboard-only and screen reader (VoiceOver) pass on every new page
- Alt text written for meaning (what the image shows *about the work*)
- One H1 per page, with no skipped heading levels
- Meet the Core Web Vitals "good" thresholds: LCP < 2.5s, CLS < 0.1, INP < 200ms

### SEO and sharing
- Every page has a unique `<title>` and meta description
- Every page and project has an OG image at 1200×630
- `sitemap.xml`, `robots.txt`, canonical URLs
- Structured data: `Person` on home, `CreativeWork` per project (TODO)

## 9. Decision log

| Date | Decision | Why | Alternatives considered |
|---|---|---|---|
| 2026-12-21 | Next.js 16 + Tailwind 4, static export on Cloudflare Pages; Home rebuilt from Figma `2772:17` | Components map 1:1 to Figma for the two-way loop; free static hosting | Plain HTML, Astro |
| 2026-12-21 | PP Agrandir is back as the typeface, only through `--font-sans` | Tomás added the files; brand may still change | System stack |
| 2026-11-25 | Upgraded to Next 16.4 / React 19.3 (Turbopack, ESLint 9 flat config); Cache Components left off | Stay current; the site is fully static so Cache Components brings nothing yet | Staying on 14.2 |

## 10. Critique log and backlog

Entries are added by the orchestrator during reviews. The **Type** column holds one of: `a11y` · `consistency` · `content` · `perf` · `gap` · `taste` (subjective).

| Date | Type | Where | Issue | Severity | Status |
|---|---|---|---|---|---|
| 2026-11-25 | consistency | `app/globals.css`, `public/fonts/` | Neither brand font loads: `PPAgrandir-Regular.woff2` is missing and the Inter `@import` was ignored (it came after `@tailwind`, then was removed in the Next 16 upgrade). Site renders in system-ui. Fix by self-hosting via `next/font/local`. | High | Resolved: custom fonts removed; system stack in use until a typeface is chosen. Reopened 2026-12-21: PP Agrandir files added locally, waiting on the repo going private |
| 2026-11-25 | consistency | `app/page.tsx` | `fontFamily` hard-coded in inline `style` 9×, bypassing Tailwind tokens. Replace with `font-sans` once fonts load via `next/font`. | Medium | Resolved: inline `fontFamily` removed (35× across 3 files) |

### Known gaps (to explore)
- [ ] Contact / CTA strategy
- [ ] Case study template
- [ ] 404 page
- [ ] Social / OG previews
- [ ] Analytics
- [ ] Light mode (yes/no?)
- [ ] TODO
