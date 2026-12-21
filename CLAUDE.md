# Tomás Santos — portfolio site

Next.js (App Router) + Tailwind v4, exported as a static site (`npm run build` → `out/`), hosted on Cloudflare Pages.

## Design ↔ code loop

Figma file: **Website** — `https://www.figma.com/design/6ByJL76V2sXnwg2K1beBBD/Website`
Work through the official Figma MCP connector (no API token, no plugin).

- **Source of truth for the Home page:** page "V1 Layout" › section "V2" › frame **Home** (`2772:17`).
- **Figma → code:** when Tomás changes a frame, read it with `get_design_context` (load the figma-design-to-code skill first), then update the matching component. Each component's doc comment names its Figma node id.
- **Code → Figma:** when code changes the design, write it back to a page named **"Code"** in the Website file as editable frames. Never overwrite Tomás's own pages.
- **Tokens:** `app/globals.css` `@theme` mirrors the Figma variables (color, type, radius, spacing). Keep names identical on both sides; change both in the same pass.
- **Copy:** all text lives in `lib/content.ts`.
- Figma uses **PP Agrandir** (licensed). Put `PPAgrandir-Regular.woff2` in `public/fonts/`; until then a Helvetica/Arial fallback is used.

## Component ↔ Figma map

| Component | Figma node |
|---|---|
| `Header` | Home › about `2772:19` |
| `CurrentlyWorking` | Home › Frame 16 `2775:177` |
| `Highlights` | Home › grid `2775:157` |
| `About` + `HalftonePortrait` | Home › grid `2812:76` / IMG `2812:108` |
| `Work` | Home › grid `2802:145` |
| `Contact` | Home › grid `2809:212` |
| `Dock` | component Menu `2774:34`, Link variants `2774:64` |
