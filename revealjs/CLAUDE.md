# AMD Presentations — Claude Instructions

Rules in this file apply to every presentation under `presentations/`. They are inherited automatically by all sub-folders.

## Authoritative Reference
`design_system.md` in this folder is the full AMD design system spec. Read it before making layout or color decisions.

---

## Color Tokens (CSS variables)

| Token | Hex | Semantic Use |
|-------|-----|-------------|
| `--amd-black` | `#000000` | Slide background (always) |
| `--amd-white` | `#ffffff` | Body text, headings |
| `--amd-gold` | `#C1A968` | Hero metric, primary chart line, Corporate Gold accent |
| `--amd-orange` | `#F26522` | Consumer product accent |
| `--amd-red` | `#ED1C24` | Brand accent only — not for data |
| `--amd-teal` | `#00C2DE` | Enterprise / FPGA / Adaptable domain |
| `--amd-dg1` | `#262626` | Alternating table rows, card backgrounds |
| `--amd-dg2` | `#404040` | CPU / Scalar domain in diagrams |
| `--amd-mg` | `#595959` | Secondary chart line, borders |
| `--amd-lg1` | `#A6A6A6` | Captions, axis labels, slide numbers |
| `--amd-lg2` | `#D9D9D9` | Light table shading |
| `--amd-green` | `#70AD47` | Status: Met / on-track |

---

## Layout Rules

- **Title:** top-left, `h2` (1.6em), white, bold, no transform
- **Footer:** a global JS overlay (`#global-footer`, `#global-slidenum`) positioned via `positionGlobalFooter()` — wired in the template. **Never** add `.amd-footer` or `.slide-num` divs inside `<section>` elements; they will be clipped by `.reveal .slides { overflow: hidden }` on short slides.
- **Always** add `padding-bottom: 2.8em` to sections (already in base CSS) so content never slides under the footer
- **Section dividers:** centered AMD wordmark only — no footer, no slide number. `positionGlobalFooter()` auto-hides on slides containing `.divider-logo` or `.act-divider`.

---

## Slide Components

All components are in `index.html` as commented blocks. Copy the block, fill in data, uncomment.

### Charts
- **Line chart:** gold = hero metric, `--amd-mg` gray = secondary. Use `buildLineChart()` helper. y-axis `max: 95`, `stepSize: 20`. Container height: `430px` (explicit px, not %).
- **Bar chart panels:** one panel per product line; accent header color matches product. Use `buildBarChart()` helper. Value labels above bars, percentages inside.
- **Stat numbers (large typographic):** start at `2.2–2.4em`, never above `2.6em`. Values larger than that clip on the slide edge.

### Mermaid Diagrams

**Defaults — apply to every diagram without exception:**
- `fontSize: '28px'` in `themeVariables` (flowcharts) or `sequence: { fontSize: 28 }` (sequence diagrams) — minimum readable size confirmed at 1280×720
- `flowchart: { padding: 50 }` in every flowchart init config — wider node padding prevents text clipping regardless of Chrome vs. headless font metric differences
- Add class `mermaid-fullslide` to every `.mermaid` div — overrides the global `max-height` cap and centers the SVG via flexbox

**Critical rules:**
- Do NOT call `mermaid.run()` globally. Use `renderMermaidOnSlide(currentSlide)` on `slidechanged` — wired in the template script.
- Node labels: plain text only. `**bold**` markdown syntax breaks mermaid parsing silently.
- Architecture diagrams: use `%%{init: {'theme': 'dark', 'themeVariables': {...}}}%%` with the token values from `index.html`.
- Gantt: use `%%{init: {'theme': 'dark', 'gantt': {'rightPadding': 80}}}%%` to prevent milestone label clipping.
- Domain color encoding: Teal = FPGA/Adaptable, Gold = AI/Intelligent, Gray (`--amd-dg2`) = CPU/Scalar, Light Gray (`--amd-lg1`) = I/O/Peripherals

**Node label length budget (at 28px font):**
- Rectangle node: ~20 characters
- Diamond (decision) node: ~15 characters
- Stadium/rounded node: ~25 characters
- Write labels short first. If meaning is lost, move explanation to a caption or legend outside the diagram.

**Split-layout slides with diagrams:**
- Override `.split-right` to `height: 500px; overflow: visible` — the default 360px clips tall diagrams.
- `.split-right` defaults to `align-items: center; justify-content: center` (already in template CSS) — diagrams are vertically and horizontally centered. Do not override alignment unless intentionally top-anchoring.

### Data Tables
- Use `.amd-table` class. Alternating rows via `tr:nth-child(even)` (already in CSS).
- Status dots: `.status-dot .dot-green` (Met), `.dot-gold` (Mixed), `.dot-red` (Behind)
- Always include `.table-legend` below the table

### Cards
- `.amd-card` has `max-height: 420px; overflow: hidden` — budget 4 bullets with descriptions per card body at 0.47em/1.4. More content requires shorter text or smaller font.
- `.amd-card-header` has `min-height: 3em; display: flex; align-items: center; justify-content: center` (already in template CSS) — all card headers in a grid are the same height regardless of whether the label is one or two lines. No per-card override needed.

---

## Content Density Budgets

Hard limits at 1280×720. Exceeding them causes overflow that is only caught at screenshot time.

| Layout | Budget |
|--------|--------|
| Split-left column (0.6em / 1.6) | 5 medium bullets |
| Full-width bullet list (0.65em / 1.6) | 6–7 bullets |
| Card body (0.47em / 1.4) | 4 bullets with descriptions |
| Two-column text (0.58em / 1.8) | 5 bullets per column; ~40 chars per bullet max |
| Stat-num font-size | 2.2–2.4em (never above 2.6em) |

**Two-column bullet wrapping:** At 0.6em each column is ~50% slide width — bullets longer than ~40 characters will wrap mid-phrase. Use 0.58em and keep bullets short. If a phrase must be longer, split it across two bullets.

---

## Known Pitfalls

| Pitfall | Fix |
|---------|-----|
| Footer invisible on short slides | Use global JS overlay — never per-section divs (`.reveal .slides` clips overflow) |
| Footer on section dividers | `positionGlobalFooter()` auto-hides on `.divider-logo` / `.act-divider` — no action needed |
| Mermaid renders blank | Use `renderMermaidOnSlide()`, not global `mermaid.run()` |
| Mermaid node text clipped in Chrome | Add `flowchart: { padding: 50 }` to init config; use `.mermaid-fullslide` class |
| Mermaid diagram too small | Use `.mermaid-fullslide` class; override `.split-right` to `height: 500px; overflow: visible` |
| Mermaid node label too wide | Budget ~20 chars for rectangles, ~15 for diamonds at 28px; shorten first, explain in caption |
| Mermaid syntax error (silent) | Remove `**bold**` from node labels |
| Mermaid SVG height overrides CSS | `.mermaid-fullslide svg { max-height: none !important }` already in template CSS |
| Content overflow not caught until review | Screenshot every slide immediately after writing it — not in a batch at the end |
| Bar chart panel 4 hidden by footer | `.panels` has `z-index: 1` (already in CSS) |
| `height: %` unreliable in headless | Use explicit `px` heights for chart containers |
| Gantt section labels missing | Switch theme to `dark`, not `neutral` |
| Gantt milestone label clipped | Add `'gantt': {'rightPadding': 80}` to init |
| Title wraps 2 lines | Reduce to `font-size: 1.2–1.3em` inline on the section; shorten title text |
| Card headers uneven height in panel grid | Template CSS already sets `min-height: 3em; display:flex; align-items:center` on `.amd-card-header` — no override needed |
| Two-column bullets wrap mid-phrase | Use 0.58em (not 0.6em); keep bullets ≤ 40 chars; shorten text before reducing font |
| Mermaid diagram top-anchored in split | Template `.split-right` defaults to `align-items:center; justify-content:center` — do not add `align-items:flex-start` |

---

## Authoring Workflow

**Screenshot each slide as you write it** — do not batch all screenshots at the end. Overflow caught on slide N costs one fix; overflow caught after all slides are built costs N fixes because content has already been written to fill the wrong space.

```bash
# From inside the presentation folder:
node "../_tools/screenshot_slides.mjs" --slides=N        # single slide
node "../_tools/screenshot_slides.mjs" --slides=3,7,12   # targeted
node "../_tools/screenshot_slides.mjs"                   # all slides
```

**`issues-fixes.md` is mandatory and must be written before deployment.** Every presentation folder must contain this file. It is the audit trail for every review pass — without it there is no record of what was found and why it was changed.

---

## Iteration Loop

When asked to review or improve a presentation, follow the loop:
1. Snapshot `index.html` → `iterations/vN/index.html`
2. Run `node "../_tools/screenshot_slides.mjs" vN` from the presentation folder
3. Read screenshots + HTML, identify issues
4. **Write issues to `issues-fixes.md`** under an `## vN — <date>` header before touching any code
5. Apply fixes to `index.html`
6. **Write fixes to `issues-fixes.md`** — record what was changed and why
7. Re-screenshot affected slides and confirm resolution
8. Repeat (max 5 iterations)

**Do not deploy without a complete `issues-fixes.md`.** If no issues are found in a pass, record that explicitly ("No issues found") so the audit trail is unbroken.

For targeted single-slide fixes, capture only the affected slides using `--slides=N,N,...`.

---

## Landing Page & Deployment

Presentations are hosted at **http://10.216.182.80:8080/** (nginx on the AMD VM, port 8080).

**To publish a new or updated presentation:**
1. Add an entry to `site/presentations.json` (newest first)
2. Run `python3 site/deploy.sh` from anywhere in the workspace

**`site/presentations.json` entry schema:**
```json
{
  "title": "Deck Title",
  "date": "YYYY-MM-DD",
  "description": "One or two sentences.",
  "path": "presentations/<folder-name>/",
  "pdf": "presentations/<folder-name>/presentation.pdf"
}
```
The `pdf` field is optional.

**deploy.sh** uses Python `paramiko` (no sshpass needed). It stages files in the VM home dir, then `sudo cp`s to `/var/www/html/`. Only `index.html` and `*.pdf` are deployed per deck — screenshots and iteration history stay local.
