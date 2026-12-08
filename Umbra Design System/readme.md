# Umbra Design System

**Umbra** is the working name for the brand described in the brief: *dark, modern, minimal AI*. It is a developer-facing AI agent platform with two surfaces — a **marketing site** and a **product console** — and a single visual idea: a near-black canvas, one indigo accent, and hairline structure doing the work that shadows and color usually do.

No company name, logo, product copy, codebase, or Figma file was supplied. This system was authored from the two written design analyses in the brief (a dark near-black product-marketing canvas, and a stark Geist-typeset developer-platform system) and the one-line company description. Everything visual here is original to Umbra: the palette, accent, and wordmark are **not** copies of the two systems the brief analysed — they are the same *strategy* (single accent, surface ladder, hairlines, tight display tracking, mono eyebrows) executed with our own values.

## Sources given
- Company description: "Dark modern minimal AI".
- Two pasted `DESIGN.md`-style analyses (a dark marketing canvas with a lavender-blue accent; a near-white Geist/black-ink developer platform). Both treated as *reference strategy*, not as assets to reproduce.
- No Figma links, no repositories, no codebase paths, no decks, no font binaries, no logo files were provided.

## Index

| Path | What it is |
|---|---|
| `styles.css` | Global CSS entry point — `@import` list only. Consumers link this one file. |
| `tokens/` | `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `radii.css`, `elevation.css`, `motion.css`, `base.css` |
| `components/umbra-components.css` | Class layer the primitives render against (`.u-btn`, `.u-card`, …) |
| `components/` | React primitives, grouped by concern (below) |
| `guidelines/` | 17 foundation specimen cards (Colors, Type, Spacing, Brand) |
| `ui_kits/marketing/` | Marketing site recreation — home, pricing, changelog |
| `ui_kits/console/` | Product console recreation — sign-in, overview, agent thread, traces, settings |
| `thumbnail.html` | Homepage tile |
| `SKILL.md` | Agent-Skills entry point |

### Components
Grouped by concern. Each directory holds `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md`, and one `@dsCard` HTML.

- **actions/** — `Button`, `IconButton`
- **forms/** — `Input`, `Select`, `Checkbox`, `Radio`, `Switch`
- **data/** — `Card`, `Badge`, `Tag`
- **navigation/** — `Tabs`
- **feedback/** — `Dialog`, `Toast`, `Tooltip`
- **media/** — `Icon`, `Avatar`, `CodeBlock`

No source defined a component inventory, so this is the standard set sized to the brief's own component list (buttons in four fills, pricing/feature/testimonial cards, status pills, tabs, inputs, changelog rows).

**Intentional additions**
- `Icon` — a wrapper over Lucide, because no icon assets were supplied and every other component needs glyphs.
- `CodeBlock` — the brief reserves mono type for code inside product panels; this is that surface.
- `Avatar` — required by testimonial cards and the console's dense rows.

## Content fundamentals

The voice is an engineer talking to another engineer: **precise, unhurried, faintly dry**. It states what the product does and what it costs you, and stops.

- **Person.** Second person for the reader ("Ship agents you can actually trust", "Bring your own keys"); first-person plural only for the company's own actions ("What we shipped"). Never "I".
- **Casing.** Sentence case everywhere — headlines, buttons, nav, table headers, toasts. The only uppercase is the mono eyebrow (`PLATFORM`, `SDK`, `CHANGELOG`) and occasional customer wordmarks.
- **Length.** Headlines ≤ 7 words. Sub-copy one sentence, two at most. Card body ≤ 20 words. Buttons 1–3 words, verb-first ("Start building", "Book a walkthrough", "Deploy").
- **Numbers are specific.** "142 cases · last run 6m ago", "p95 380ms", "$24 / seat / mo". Never "blazing fast", never "10x".
- **Claims are falsifiable.** "Regressions block the deploy, not the customer" — a mechanism, not an adjective. Marketing prose is allowed exactly one turn of wit per page.
- **No emoji, ever.** No exclamation marks. Em dashes are used; ampersands avoided in prose.
- **Mono for identifiers.** Run ids, model names, versions, latencies, config keys all render in Geist Mono (`run_8f21ac`, `umbra-core`, `v3.4`) so scannable facts read differently from prose.
- **Empty and error states are literal.** "No runs in the last 24 hours." / "Enter a work address." No apologies, no personality.

## Visual foundations

**Palette.** The canvas is `#08090a` — near-black with a faint cool tint, never `#000`. Above it sit four surface steps (`#0f1011`, `#141516`, `#18191a`, `#1f2022`) used strictly in order: canvas → card → hover/featured → floating → deepest. One chromatic accent, indigo `#6e5cf6`, with `#8f82ff` hover and `#5a49e0` pressed. Text steps down a four-tier ink ladder (`#f7f8f8` → `#d0d6e0` → `#8a8f98` → `#62666d`). Semantics (`#2fa95a`, `#f0a92e`, `#e5484d`) appear only as state — a badge dot, an invalid border — never as a fill or a decoration. There is no second brand color, and there is no light theme.

**Accent discipline.** Indigo appears on: the primary CTA (at most one per section), the focus ring, active icon marks, an inline link on hover, the selected span in a waterfall, and the single hero wash. It is never a card fill, never a section background, never a gradient across a headline.

**Type.** Geist for everything, Geist Mono for eyebrows and code. Display sizes run 80 / 56 / 40 / 28 / 22 at weight 600 (card titles 500) with tracking that scales negatively with size — `-3px` at 80px, `-1.8px` at 56px, `-0.05px` at body, `0` at caption. Eyebrows invert that logic: mono, uppercase, **+0.6px**, which is what marks them as taxonomy rather than prose. Weight is effectively binary: 600 for display, 500 for buttons/labels, 400 for everything else. No italics, no 700+, no light weights.

**Spacing & layout.** 4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96. Cards take 24px interiors (32px for testimonials, 48px for CTA banners); sections are separated by 96px. Content centres in a 1200px container with 24px gutters; the console instead runs a fixed 224px sidebar, a 48px topbar, and a 280–320px right inspector, all separated by 1px hairlines. Controls are 28 / 32 / 40px tall; touch surfaces grow to 44px.

**Backgrounds.** Flat canvas. No photography, no illustration, no repeating pattern, no texture, no grain. The single atmospheric element in the whole system is one low-opacity radial indigo bloom (30% alpha, 40px blur) behind hero and sign-in type. The visual protagonist is the product UI itself — a real console recreation framed in a 16px-radius panel (`Card variant="screenshot"`), which is why `ui_kits/console` doubles as marketing art direction.

**Cards.** `surface-1` fill, 1px `#23252a` border, 12px radius, plus a 1px `rgba(255,255,255,.06)` inset top-edge highlight that gives dark panels their "rendered" feel. Product-capture panels go to 16px; the featured pricing tier lifts to `surface-2` with a stronger hairline. Cards do not carry drop shadows.

**Shadows.** Depth is surface lift + hairline first. Four levels: flat (none) → card (`0 1px 2px`) → floating menus/toasts (`0 2px 4px` + `0 8px 24px -6px`) → modal (`0 12px 48px -12px`). Every alpha is high-black and low-visibility; shadows never tint.

**Borders & radii.** 4px chips, 6px tags, **8px all buttons and inputs** (CTAs are never pill-round), 12px cards, 16px media panels, 24px oversized banners, pill only for badges and tab toggles, full-round for avatars.

**Transparency & blur.** Two sanctioned uses: the sticky top nav (`rgba(8,9,10,.72)` + 12px backdrop blur) and the modal scrim (`rgba(3,4,5,.72)`). Accent tints at 14% / 28% back badges and selections. No frosted cards.

**States.** Hover = one surface step up (`surface-1` → `surface-2`) and, on secondary buttons, hairline → hairline-strong; the primary button hovers *lighter* indigo, not darker. Press returns a step down or to `#5a49e0` — nothing scales or translates on press. Focus is always a 2px `rgba(110,92,246,.5)` ring, never an outline color change alone. Disabled is 45% opacity with `not-allowed`. Text links go from ink to `#8f82ff`; they are not underlined.

**Motion.** Short and mechanical, no bounce, no spring. 80ms tint, 120ms all control state changes, 180ms switch thumb and card hover, 280ms dialog/toast entry (6px rise + fade), 600ms for ambient/streaming shimmer. Easing is `cubic-bezier(.4,0,.2,1)` for state and `cubic-bezier(.16,1,.3,1)` for entrances. Nothing loops except a loading spinner. `prefers-reduced-motion` zeroes every duration.

**Imagery vibe.** Cool, neutral, zero saturation outside the accent. If photography is ever added, it should be desaturated cool-grey — but the system's position is that it needs none.

## Iconography

- **Lucide** (`lucide-static@0.544.0`, 24px grid, 1.5px stroke, no fills) is the icon set — **a substitution**: no icon font, sprite, or SVG assets came with the brief. Flagged below.
- Glyphs are rendered by `Icon` as a CSS `mask` over `currentColor`, so an icon always inherits the ink tier of its context. Never colored except when marking an active nav or feature (`--accent-hover`).
- Sizes: **12px** in dense rows and small buttons, **13–14px** default UI, **16px** in large buttons, **18–20px** as feature marks. Never above 24px — this system has no illustrated icon moments.
- Working vocabulary: `sparkles` (AI), `bot` (agent), `activity` (traces), `flask-conical` (evals), `shield` (guardrails), `gauge` (gateway), `git-branch` (environments), `terminal`, `database`, `rocket` (deploy), `rotate-ccw` (re-run), `chevrons-up-down` (switcher).
- **No emoji**, no unicode symbols standing in for icons, no PNG icons, no hand-drawn SVG. Status is a Badge with a 5px dot, not a glyph.
- The wordmark is set in **Geist 600** with `-1.4px` tracking; **no logo file was supplied and none was drawn**. See `guidelines/brand-mark.html`.

## Substitutions to confirm
1. **Fonts** — no binaries provided. Geist + Geist Mono load from Google Fonts (`tokens/fonts.css`); the compiler therefore reports 0 local `@font-face` rules. Send the real font files and this becomes self-hosted.
2. **Icons** — Lucide via CDN mask URLs, as the nearest match to the brief's thin-stroke technical vocabulary.
3. **Brand identity** — "Umbra", the indigo accent, and all product copy are placeholders invented to make the system demonstrable.
