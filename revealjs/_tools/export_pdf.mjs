/**
 * export_pdf.mjs
 * Exports a reveal.js presentation to PDF by capturing each slide as a
 * screenshot and stitching them into a PDF — bypasses mermaid/chart.js
 * rendering issues with reveal.js print-pdf mode.
 *
 * Usage (run from the presentation folder):
 *   node "../_tools/export_pdf.mjs"               # outputs ./presentation.pdf
 *   node "../_tools/export_pdf.mjs" my-deck.pdf   # custom output filename
 */

import { chromium } from 'playwright';
import path from 'path';
import { existsSync } from 'fs';

const args = process.argv.slice(2);
const cwd = process.cwd();
const htmlPath = path.join(cwd, 'index.html');

if (!existsSync(htmlPath)) {
  console.error(`ERROR: index.html not found in ${cwd}`);
  console.error('Run this script from inside a presentation folder.');
  process.exit(1);
}

const outFile = args[0]
  ? path.resolve(cwd, args[0])
  : path.join(cwd, 'presentation.pdf');

const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');

console.log(`Presentation: ${htmlPath}`);
console.log(`Output:       ${outFile}`);
console.log('Capturing slides...');

const browser = await chromium.launch();

// ── Step 1: capture each slide as a PNG buffer ──────────────────────────────
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 720 });
await page.goto(fileUrl);
await page.waitForFunction(() => window.Reveal && window.Reveal.isReady(), { timeout: 10000 });
await page.waitForTimeout(1500);

const totalSlides = await page.evaluate(() => window.Reveal.getTotalSlides());
const screenshots = [];

for (let i = 0; i < totalSlides; i++) {
  await page.evaluate(idx => window.Reveal.slide(idx), i);
  await page.waitForTimeout(1200);
  const buf = await page.screenshot({ type: 'png' });
  screenshots.push(buf);
  console.log(`  Captured slide ${i + 1} / ${totalSlides}`);
}

// ── Step 2: stitch into a PDF via an image-per-page HTML document ────────────
console.log('Building PDF...');

const imagesHtml = screenshots.map(buf => {
  const b64 = buf.toString('base64');
  return `<div class="slide"><img src="data:image/png;base64,${b64}"></div>`;
}).join('\n');

const pdfPage = await browser.newPage();
await pdfPage.setContent(`<!doctype html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  @page { size: 1280px 720px; margin: 0; }
  body { background: #000; }
  .slide { width: 1280px; height: 720px; overflow: hidden; page-break-after: always; }
  .slide img { width: 1280px; height: 720px; display: block; }
</style>
</head>
<body>${imagesHtml}</body>
</html>`);

await pdfPage.pdf({
  path: outFile,
  width: '1280px',
  height: '720px',
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

await browser.close();
console.log('Done.');
