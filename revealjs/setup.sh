#!/usr/bin/env bash
set -euo pipefail

echo "=== AMD Presentations (reveal.js) Setup ==="
echo ""

# Node 18+ check
if ! command -v node &>/dev/null; then
  echo "ERROR: Node.js not found. Install from https://nodejs.org (v18+)"
  exit 1
fi

NODE_MAJOR=$(node -e "process.stdout.write(process.version.slice(1).split('.')[0])")
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "ERROR: Node 18+ required (found $(node -v))"
  exit 1
fi
echo "Node $(node -v) ✓"

# Install Playwright and browser
cd _tools
npm install
npx playwright install chromium
cd ..
echo "Playwright installed ✓"

# Python deps (optional — only needed if you use a deploy script)
if command -v pip3 &>/dev/null; then
  pip3 install -r requirements.txt
  echo "Python deps installed ✓"
elif command -v pip &>/dev/null; then
  pip install -r requirements.txt
  echo "Python deps installed ✓"
else
  echo "WARNING: pip not found — Python deps skipped (only needed for custom deploy scripts)"
fi

echo ""
echo "Setup complete. Create your first deck:"
echo ""
echo "  cp -r _template presentations/my-deck"
echo "  cd presentations/my-deck"
echo "  node ../../_tools/screenshot_slides.mjs"
echo ""
echo "Then open Claude Code and start authoring — CLAUDE.md is auto-loaded."
