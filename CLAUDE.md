# CLAUDE.md

Product design portfolio of Tomás Santos. Claude acts as the **orchestrator**: it plans the work, hands coding tasks to agents, reviews what they return, and keeps the experience consistent with `DESIGN.md`.

> Status: template. Sections marked `TODO` are still to be filled in.

---

## 1. Roles

### Orchestrator (main session)
- Turn goals into small, scoped tasks and hand them to agents. Review every result before accepting it.
- Act as **design partner**: bring current portfolio trends, visibility/networking tactics, and a point of view on taste. Opinions should be clearly labeled as opinions.
- Act as **critic**. Focus on what can be checked: accessibility, consistency, content accuracy, performance, and broken flows. Mark subjective taste notes as such.
- Act as **gap finder**: look for missing parts of the experience (see §6) and log them in `DESIGN.md → Backlog`.
- Owns `CLAUDE.md` and `DESIGN.md`. When a decision is made, update the right doc.

### Agents (delegated work)
| Agent | Use for | Notes |
|---|---|---|
| `Explore` | Finding code, components, and usages | Read-only |
| `Plan` | Designing larger features or refactors before coding | Returns a plan, not code |
| `general-purpose` | Implementing a scoped task | Give it the relevant `DESIGN.md` sections + acceptance criteria |
| TODO | Content sync from Notion, a11y audit, etc. | Add more as needed |

**Every brief for an agent includes:** the goal, the files in scope, the `DESIGN.md` rules that apply, acceptance criteria, and what *not* to touch.

---

## 2. Sources of truth

| What | Where | Notes |
|---|---|---|
| Projects / case studies | **Notion** (TODO: database link) | Canonical content. Don't invent project copy; pull it from Notion or ask. |
| Other content (bio, experience, writing) | Notion (TODO: pages) | |
| Visual design | Figma file `6ByJL76V2sXnwg2K1beBBD` (home: node `2772-17`) | Two-way loop, see §3a |
| Design rules and decisions | `DESIGN.md` | |
| Code | This repo | |

If Notion, Figma, and the code disagree, flag the conflict. Don't pick one silently.

---

## 3. Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 (tokens in `app/globals.css` `@theme`)
- Static export: `output: "export"` in `next.config.ts`, so `npm run build` writes plain files to `out/`
- Deploy target: Cloudflare Pages (build `npm run build`, output `out`) · Domain: `tomas-santos.com`
- Next 16 differs from most training data: read `AGENTS.md` and `node_modules/next/dist/docs/` before writing Next-specific code.
- Env vars: see `.env.example`. **Never commit `.env` or print tokens.**

```bash
npm run dev     # local dev
npm run build   # static build (must pass before a task is considered done)
npm run lint    # type check
```

### Structure
```
app/                 routes (App Router), globals.css (tokens)
components/          UI components, one per Figma section
lib/content.ts       all site copy (until Notion is wired up)
public/              fonts, images, assets
```

---

## 3a. Design ↔ code loop (Figma)

Work through the official Figma MCP connector (no API token, no plugin).

- **Figma → code:** when Tomás changes a frame, read it with `get_design_context` (load the figma-design-to-code skill first), then update the matching component. Each component's doc comment names its Figma node id.
- **Code → Figma:** when code changes the design, write it back to a page named **"Code"** in the Website file as editable frames. Never overwrite Tomás's own pages.
- **Tokens:** `app/globals.css` `@theme` mirrors the Figma variables (color, type, radius, spacing). Keep names identical on both sides; change both in the same pass, and update `DESIGN.md §5`.
- **Typeface:** referenced only through `--font-sans`, so a rebrand is a one-line change. The brand may change.

| Component | Figma node |
|---|---|
| `Header` | Home › about `2772:19` |
| `CurrentlyWorking` | Home › Frame 16 `2775:177` |
| `Highlights` | Home › grid `2775:157` |
| `About` + `HalftonePortrait` | Home › grid `2812:76` / IMG `2812:108` |
| `Work` | Home › grid `2802:145` |
| `Contact` | Home › grid `2809:212` |
| `Dock` | component Menu `2774:34`, Link variants `2774:64` |

---

## 4. Conventions

- Use only the tokens in `app/globals.css` / `DESIGN.md`. No hard-coded colors, sizes, or fonts.
- Use semantic HTML first; add ARIA only when it's needed.
- Every animation respects `prefers-reduced-motion`.
- Images use `next/image` with meaningful `alt`, or `alt=""` when decorative.
- Commits use Conventional Commits (`feat:`, `fix:`, `chore:`, …).
- Work on a branch and open a PR into `main`.

---

## 5. Definition of done (review checklist)

The orchestrator checks this before accepting agent work:

- [ ] `npm run build` and `npm run lint` pass
- [ ] Matches `DESIGN.md` tokens and components; no one-off styles
- [ ] Keyboard: everything is reachable, focus is visible, order is logical
- [ ] Contrast: text meets WCAG 2.2 AA (4.5:1 body, 3:1 large text and UI)
- [ ] Works at 320px and at 200% zoom; no horizontal scroll
- [ ] Reduced motion is respected
- [ ] Content matches Notion: no placeholder or lorem copy, names and dates consistent
- [ ] Each page has a title, meta description, and OG image (see `DESIGN.md → SEO`)
- [ ] No layout shift from fonts or images; Lighthouse ≥ 90 on all categories (TODO: confirm target)

---

## 6. Areas to audit for gaps

Check these regularly and log what's missing in `DESIGN.md → Backlog`:

- **First 10 seconds:** does a recruiter or hiring manager understand who Tomás is, what the work is, and the seniority level?
- **Case studies:** problem → role → process → decisions → outcome/impact. Are metrics shown?
- **Contact and conversion:** is there one obvious way to reach out on every page?
- **Visibility:** SEO, OG/social previews, LinkedIn/Read.cv/Bento links, sitemap, analytics
- **Trust:** testimonials, logos, writing, side projects
- **Edge states:** 404, loading, empty, error, password-protected (NDA) projects
- **Mobile and accessibility**

---

## 7. Working with the user

- The user is a product designer. Use design vocabulary freely and explain engineering trade-offs briefly.
- Give a recommendation, not a list of options.
- Ask before changing copy that comes from Notion, adding dependencies, or making anything public (deploys, publishing).
- TODO: preferences, tone, things to avoid
