# AMD Slide Design System

> **How to use this spec:** These are prescriptive rules, not a catalog of everything ever seen. Color carries semantic meaning — use it to communicate, not to decorate. When you encounter a one-off style in a reference deck, check whether it fits an existing rule before adding a new one.

---

## 1. Color Palette

### Corporate Colors
| Name  | Hex       | RGB           | Semantic meaning |
|-------|-----------|---------------|-----------------|
| Black | `#000000` | 0, 0, 0       | Primary background — always |
| White | `#FFFFFF` | 255, 255, 255 | All body text, titles, labels |
| Gold  | `#C1A968` | 193, 169, 104 | AMD-owned, hero metric, primary emphasis |

### Grays — Use Often
| Name         | Hex       | RGB           | Semantic meaning |
|--------------|-----------|---------------|-----------------|
| Dark Gray 1  | `#262626` | 38, 38, 38    | Card/panel bodies, alternating table rows |
| Dark Gray 2  | `#404040` | 64, 64, 64    | Table headers, CPU/scalar domain blocks |
| Medium Gray  | `#595959` | 89, 89, 89    | Secondary/historical data, borders |
| Light Gray 1 | `#A6A6A6` | 166, 166, 166 | Axis labels, captions, de-emphasized text |
| Light Gray 2 | `#D9D9D9` | 217, 217, 217 | Outer diagram containers (light variant only) |

### Product / Domain Colors — Use with Intent
| Name   | Hex       | RGB           | Semantic meaning |
|--------|-----------|---------------|-----------------|
| Orange | `#F26522` | 242, 101, 34  | Radeon / consumer products |
| Red    | `#ED1C24` | 237, 28, 36   | Core AMD brand accent; "Behind" status |
| Teal   | `#00C2DE` | 0, 194, 222   | Enterprise / FPGA / adaptable / AI fabric domain |

### Status / RAG Colors
| Name  | Hex       | When to use |
|-------|-----------|-------------|
| Green | `#70AD47` | Met / on track |
| Gold  | `#C1A968` | Mixed / at risk (reuse AMD Gold) |
| Red   | `#ED1C24` | Behind / off track (reuse AMD Red) |

### Color = Meaning (the rule that governs everything)
- **Gold** → AMD-owned component, primary metric, the thing you want the audience to remember
- **Gray (graded)** → secondary, historical, or supporting — darker = less emphasis
- **Teal** → enterprise / FPGA / adaptable / AI fabric domain
- **Orange** → consumer / Radeon domain
- **Red** → core AMD brand moment, or "Behind" status — never use for data emphasis
- **Color marks intent, not rank.** In a bar chart, color marks the *current period*, not the highest bar.
- **Never add color purely for decoration.** If you can't state what the color means, use white or gray.

---

## 2. Slide Backgrounds

| Context | Background | Notes |
|---|---|---|
| Default | `#000000` pure black | All content slides unless themed |
| Gold-themed | Warm dark tint `~#1C1A14` | Cards tint to `~#2D2518` |
| Teal-themed | Cool dark tint `~#0D1A1E` | Cards tint to `~#162228` |

**Rule:** When a slide is dominated by one product color, the background temperature shifts to match — warm for Gold/Orange, cool for Teal. Do not mix warm and cool on the same slide.

---

## 3. Slide Types & Layout

### 3a. Section Divider
- Full bleed black `#000000`
- AMD wordmark only: **centered horizontally and vertically, large, white** — no tagline, no red line
- Slide number: bottom-left, small gray (optional)
- No title, no content — intentional visual pause
- See: `examples/AMD Logo.png`

### 3b. Title Slide (deck opener)
- Full bleed black; content vertically centered, left-aligned with left padding
- Elements top-to-bottom: eyebrow (gold) → title (white, large) → gold rule → subtitle (light gray)
- Footer: AMD logo + tagline bottom-right
- See: Section 10 for full spec

### 3c. Content Slide (standard)
- Full bleed black
- Title: **top-left, bold white** — no underline, no rule, no subtitle
- Slide number: bottom-left, Light Gray 1
- AMD logo + tagline: bottom-right
- See: `examples/AMD Line Chart Example.png`

### 3d. Split Layout
- Left column (~38%): title + supporting text
- Right column (~62%): diagram, chart, or visualization
- Use when the visual needs maximum horizontal space
- Swap sides (text right, chart left) only when the chart is the evidence and text is annotation
- See: `examples/AMD Block Diagram Example 3.png`, `examples/AMD-Charts-Text-Split-Example-1.png`

---

## 4. Logo Usage

| Slide type | Position | Size | Tagline |
|---|---|---|---|
| Section divider | Centered | Large | None |
| All other slides | Bottom-right | Small | `together we advance_` stacked below logo |

- The tagline is stacked directly beneath the logo, never beside it
- Never center the logo on content slides
- See: `examples/AMD-Logo-with-Moto.png`

---

## 5. Typography

- **Titles**: Bold white, top-left, large (~1.6em in reveal.js). No decorative underline or rule.
- **Body / bullet text**: White, regular weight
- **Captions / sub-labels**: Light Gray 1 `#A6A6A6`, smaller
- **Table column headers**: Bold white on Dark Gray 2 background (standard) — see Section 7
- **Block / card labels**: Bold white, centered within the block
- **Slide numbers**: Light Gray 1, small, bottom-left
- Font family: **Helvetica Neue** or **Inter** (substitutes for AMD's proprietary typeface)

---

## 6. Chart Patterns

### Line Chart
- Chart floats on black — no border, no box
- Horizontal grid lines only, very faint — no verticals
- Axis labels: Light Gray 1 `#A6A6A6`
- **Hero line**: Gold `#C1A968`, filled circle markers
- **Secondary line**: Medium Gray `#595959`, filled circle markers
- Data labels: white, above each point
- Legend: below x-axis, colored dot + white label
- See: `examples/AMD Line Chart Example.png`

### Bar Chart (panel style)
- Each chart in a **Dark Gray 1 `#262626` card** with a **thin colored top accent strip**
- **Historical / context bars**: Medium Gray `#595959`
- **Featured bar(s)**: Product color — marks *current period*, not necessarily highest
- Value labels: white, above each bar; percentage labels: white, inside bar at bottom
- Thin white separator line at bar base; no y-axis, no grid lines
- See: `examples/AMD Bar Chart Examples.png`

### Bar chart color rule
- Gray = context you are *not* emphasizing
- Product color = what you want the audience to focus on
- Multiple bars can be highlighted — follow intent, not height

### Tinted variant
- When all panels share one color, tint the slide background to match
- See: `examples/AMD Gold Tint Bar Charts.png`, `examples/AMD Blue Tint Bar Charts.png`

---

## 7. Table Pattern

### Header variants — choose by content type

| Variant | Header style | Use when |
|---|---|---|
| **Standard** | Dark Gray 2 `#404040` background, bold white text | Categorical headers (names, dates, roles, tasks) |
| **Neutral** | No background, Light Gray 1 text, white bottom border only | Metric/KPI tables where header should be subordinate to data |

- First column header: always left-aligned
- All other column headers: center-aligned

### Rows
- **Alternating rows**: transparent (black) and Dark Gray 1 `#262626`
- Row labels: white, left-aligned
- Data values: white, center-aligned

### Status indicators
- Colored dot only — no text in the cell
  - Green `#70AD47` = Met / on track
  - Gold `#C1A968` = Mixed / at risk
  - Red `#ED1C24` = Behind
- Legend below the table, right-aligned

See: `examples/AMD Table Diagram example.png`, `examples/AMD-Simple-Table-Slide-1.png`

---

## 8. Block / Architecture Diagrams

### Color = Domain
| Color | Domain |
|---|---|
| Dark Gray 2 `#404040` | Scalar / CPU / control plane |
| Teal `#00C2DE` | Adaptable / FPGA / programmable fabric |
| Gold `#C1A968` | AI engines / intelligent processing |
| Dark Gray 1 `#262626` | I/O, peripherals, supporting blocks |
| Black `#000000` | Interconnect bars |
| Light Gray 2 `#D9D9D9` | Outer container on floorplan/physical views only |

### Container variants
- **Dark** (default): blocks float on black slide background
- **Light** (floorplan/technical): diagram sits inside a Light Gray 2 container
- See: `examples/AMD Block Diagram Example.png` (dark), `examples/AMD Block Diagram Example 2.png` (light)

### Layout
- Section headers: plain white/gray text above blocks — no box, no fill
- Connections: thin gray double-headed arrows for bidirectional links
- Callout labels: thin line with filled circle at diagram end, label text at other end
- Black vertical bars as domain dividers
- Sub-blocks: small dark gray rounded rectangles, white text

---

## 9. Agenda Slide

- Title: bold white, top-left — same as all content slides (no color exception)
- Bullet style: filled square `■` or solid dot, white
- Two hierarchy levels: main items (standard size) → sub-items indented with `—`, slightly smaller
- Generous line spacing between main items; sub-items tighter
- No charts or diagrams — text only
- Footer: presentation title + date may appear bottom-left alongside slide number
- See: `examples/AMD-Agenda-Example-1.png`

> Note: One example showed the word "Agenda" in a warm orange-gold. That deck used a dark teal background — the color change was a contrast choice for that specific background, not a standing rule. Default is white.

---

## 10. Title Slide Pattern

Used as the deck opener (distinct from the AMD Section Divider closing slide).

### Elements (top to bottom)
| Element | Style |
|---|---|
| Eyebrow | Gold `#C1A968`, ~0.55em, uppercase, wide letter-spacing — identifies topic/team |
| Title | White, bold, ~2em, line-height 1.15 |
| Gold rule | Short bar, Gold, 3px tall — visual separator |
| Subtitle | Light Gray 1 `#A6A6A6`, ~0.7em — author · team · date |

### Default values (override per deck)
| Field | Default |
|---|---|
| Team | DEAE EAI Team |
| Author | Aravind Bappanadu |
| Date format | Month YYYY (e.g. `May 2026`) |

### HTML
```html
<section>
  <div class="title-slide">
    <div class="eyebrow">Topic Area</div>
    <h1>Presentation Title</h1>
    <div class="title-rule"></div>
    <p class="subtitle">Author Name &nbsp;·&nbsp; Team Name &nbsp;·&nbsp; Month YYYY</p>
  </div>
  <div class="amd-footer"><span class="logo">AMD</span><span class="tagline">together we advance_</span></div>
  <div class="slide-num">1</div>
</section>
```

### CSS
```css
.title-slide {
  display: flex; flex-direction: column; justify-content: center;
  height: 100%; padding: 0 1.5em;
}
.title-slide .eyebrow {
  font-size: 0.55em; color: var(--amd-gold);
  letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 0.6em;
}
.title-slide h1 { font-size: 2em; line-height: 1.15; margin: 0 0 0.5em 0; }
.title-slide .subtitle { font-size: 0.7em; color: var(--amd-lg1); margin: 0; }
.title-rule { width: 3em; height: 3px; background: var(--amd-gold); margin: 0.6em 0 0.8em 0; }
```

---

## 11. Text-Only / Motivation Slide

- Title: bold white, top-left (standard)
- Bullets: white `•` marker, left-aligned
- Fewer points, larger text, generous vertical spacing — let the message breathe
- Use when setting context, stating motivation, or delivering a key message without visual competition
- See: `examples/AMD-Text-Only-Slide-Example-1.png`

---

## 12. Software Stack / Comparison Matrix

For comparing AMD and partner software across ecosystem columns.

### Layout
- Title top-left (standard white)
- Partner logos or names as column headers (no background)
- Below: vertical stack of card blocks per column
- Foundation row: full-width **Gold `#C1A968`** bar spanning all columns — AMD hardware/platform layer only

### Card color encoding
| Color | Meaning |
|---|---|
| Gold `#C1A968` | AMD-branded / AMD-owned component |
| Dark Gray 2 `#404040` | Partner or neutral/third-party component |

- Card text: bold white, centered
- Cards stack tightly within a column (no internal gap); columns separated by consistent gap
- See: `examples/AMD-Multiple-Software-Stack-Example-1.png`

---

## 13. Horizontal Zigzag Timeline

For release schedules and milestone maps.

### Layout
- Title top-left (standard)
- Thin white horizontal rule, full width, vertically centered on slide
- Events alternate above and below the rule
- Each event connected by a thin vertical dotted line to the rule

### Typography
- **Date**: bold white, ~1em
- **Event title**: regular weight white, slightly smaller
- **Bullets**: small white, ~0.65em, below the event title

See: `examples/AMD-Timeline-Example-1.png`

---

## 14. Timeline-as-Table

For roadmap slides where milestones are columns.

### Layout
- Title top-left; inline caveat text (e.g., `*) subject to change`) in white or Light Gray 1 beside title
- **Column = date milestone**: Dark Gray 2 `#404040` header, bold white date
- Content rows: bullet deliverables, white text, small
- Optional footer rows for version/hardware metadata, lighter shading
- See: `examples/AMD-Timeline-Table-Example-1.png`

---

## 15. Dense Catalog / Model Grid

For high-density listings (supported models, product catalogs).

### Layout
- Title top-left; small annotation top-right (current state / release info)
- Vendor/category sections with section label in **Gold text**
- Item cards: dark gray background, white text, compact font
- **Gold card** = current / featured / highlighted
- **Teal card** = roadmap / future (teal = not yet available, consistent with domain encoding)
- Prioritize completeness; accept smaller text
- See: `examples/AMD-Software-Catalog-Example.png`

---

## 16. Classification Watermark

- Very small text, top-left corner, above all slide content
- Color: Light Gray 1 `#A6A6A6` — unobtrusive, not a design element
- Common labels: `[AMD Official Use Only]`, `[AMD Internal Distribution Only]`, `[Public]`
- Apply consistently on every slide in decks that require classification

> Note: Some examples showed this in teal. That is inconsistent with teal's semantic meaning (domain color). Use Light Gray 1 so it is visible but subordinate.

---

## Examples Index

| File | What it shows |
|---|---|
| `AMD Logo.png` | Section divider — centered wordmark only |
| `AMD-Logo-with-Moto.png` | Logo + stacked `together we advance_` tagline |
| `AMD Presentation Color Palette.png` | Official corporate color palette |
| `AMD Line Chart Example.png` | Gold hero line + gray secondary, floating on black |
| `AMD Bar Chart Examples.png` | Panel-style bars — Gold, Orange, Red, Teal variants |
| `AMD Gold Tint Bar Charts.png` | Gold-themed tinted background variant |
| `AMD Blue Tint Bar Charts.png` | Teal-themed tinted background variant |
| `AMD Block Diagram Example.png` | Dark variant block diagram |
| `AMD Block Diagram Example 2.png` | Light variant (floorplan) — Light Gray container + callout lines |
| `AMD Block Diagram Example 3.png` | Split layout — title+text left, diagram right |
| `AMD Table Diagram example.png` | Metric table — neutral header, status dots |
| `AMD-Simple-Table-Slide-1.png` | Standard table — dark header, multi-column |
| `AMD-Simple-Table-Slide-2.png` | Standard table — dark header, two-column task/owner |
| `AMD-Multiple-Software-Stack-Example-1.png` | Software stack comparison matrix |
| `AMD-Timeline-Example-1.png` | Horizontal zigzag timeline |
| `AMD-Timeline-Table-Example-1.png` | Timeline-as-table — date column headers |
| `AMD-Software-Catalog-Example.png` | Dense model catalog — gold=current, teal=roadmap |
| `AMD-Timeline-Example-2.png` | Model catalog + roadmap grid |
| `AMD-Agenda-Example-1.png` | Agenda slide — two-level bullet hierarchy |
| `AMD-Charts-Text-Split-Example-1.png` | Split layout — text left, bar charts right |
| `AMD-Text-Only-Slide-Example-1.png` | Text-only / motivation slide |
| `AMD-Two-Column-Text-Example.png` | Two-column bullet layout — equal columns, no divider |

---

## 17. Two-Column Text Layout

For content slides with enough bullet points to benefit from splitting across two columns.

### Layout
- Title top-left (standard white, bold)
- Two equal-width columns (~50/50), no visual divider between them
- Both columns top-aligned to the same vertical position
- Columns are independent — they do not need to balance in length
- No column headers or labels — this is a layout aid, not a two-topic comparison

### Bullet style
- Bullet marker: small `•` dot in **Light Gray 1 `#A6A6A6`** — intentionally de-emphasized
- Bullet text: white, regular weight
- Use when you have 5+ bullets that would feel cramped in a single column

### When to use vs. alternatives
| Situation | Use |
|---|---|
| 5–10 bullets, no clear left/right grouping | Two-column text |
| Two distinct topics being compared | Split layout with column headers or cards |
| 3–4 bullets with explanation | Single-column text-only slide |

- See: `examples/AMD-Two-Column-Text-Example.png`

---

## Notes & Refinements

> Add observations here as you discover new patterns from additional examples.
