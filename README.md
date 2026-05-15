# AMD Presentations

AMD-branded presentation tooling for teams. Build polished slides using the AMD design system with AI-assisted authoring, automated screenshot review, and optional PDF export.

> **This is a GitHub template repository.** Click **"Use this template"** (green button at the top of the page) to create your own copy — do not fork or clone directly. Each teammate gets their own independent repo; your decks stay private and are never pushed to the shared template.

---

## Getting started

1. Click **"Use this template"** → **"Create a new repository"** on GitHub
2. Clone your new repo:
   ```bash
   git clone https://github.com/<your-org>/<your-repo>.git
   cd <your-repo>/revealjs
   bash setup.sh
   ```
3. Create your first deck:
   ```bash
   cp -r _template presentations/my-deck
   cd presentations/my-deck
   ```
4. Open `amd-presentations/revealjs` in Claude Code and describe what you want to build.

---

## Which tool?

| Tool | Format | Best for |
|------|--------|----------|
| **[reveal.js](revealjs/)** | HTML | Engineers, technical decks, AI-assisted authoring with Claude |
| **pptx** *(coming soon)* | PowerPoint | Decks that must be editable as .pptx files |

---

## Quick start — reveal.js

### Prerequisites

- [Node.js 18+](https://nodejs.org)
- Python 3 + pip
- [Claude Code CLI](https://claude.ai/code) — `npm install -g @anthropic-ai/claude-code`

### Setup (one time)

```bash
git clone https://github.com/<your-org>/<your-repo>.git
cd <your-repo>/revealjs
bash setup.sh
```

### Create a deck

```bash
cp -r _template presentations/my-deck
cd presentations/my-deck
```

Open the folder in Claude Code and tell it what you want:

```
Build me a 10-slide deck on [topic]. Audience: [who]. Goal: [what you want them to do].
```

Claude reads `CLAUDE.md` automatically — all AMD design rules, component patterns, and authoring workflow are already loaded.

### Screenshot loop

After Claude generates or updates slides, capture them:

```bash
# From inside your deck folder:
node ../../_tools/screenshot_slides.mjs              # all slides
node ../../_tools/screenshot_slides.mjs --slides=3  # one slide
node ../../_tools/screenshot_slides.mjs --slides=3,7,12  # targeted
```

Screenshots land in `screenshots/`. Share them with Claude to review and fix layout issues.

### Export to PDF

```bash
node ../../_tools/export_pdf.mjs
```

---

## How Claude helps

`CLAUDE.md` in `revealjs/` is auto-loaded by Claude Code whenever you open that folder. It contains:

- AMD color tokens and when to use each
- Layout rules (title, footer, section dividers)
- Component specifications (cards, charts, mermaid diagrams, tables, split layouts)
- Content density budgets (font sizes, bullet counts, character limits at 1280×720)
- Known pitfalls and their fixes
- The authoring workflow: write → screenshot → review → fix → repeat

You don't need to explain the design system to Claude. It's already there.

---

## Design system reference

- [`design_system.md`](design_system.md) — Full AMD design specification (colors, typography, layout, logo usage)
- [`amd-colors.md`](amd-colors.md) — Quick color reference card

---

## Hosting your presentations

Reveal.js presentations are static HTML — no build step, no server framework required. Host anywhere:

- **Nginx / Apache** — copy the presentation folder to your web root
- **GitHub Pages** — enable Pages on your fork, set source to the folder
- **Local preview** — open `index.html` directly in Chrome (no server needed for basic review)

---

## Keeping up to date

Pull the latest template improvements, tool fixes, and CLAUDE.md rules:

```bash
git pull origin main
```

Your deck folders are gitignored — `git pull` only updates shared tooling and docs, never your content.
