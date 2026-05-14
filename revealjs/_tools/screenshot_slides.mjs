/**
 * screenshot_slides.mjs
 * Captures slides from a reveal.js presentation as PNGs.
 *
 * Usage (run from the presentation folder):
 *   node ../../_tools/screenshot_slides.mjs [version] [--slides=N,N,...]
 *
 * Examples:
 *   node ../../_tools/screenshot_slides.mjs                        # all slides, ./screenshots/
 *   node ../../_tools/screenshot_slides.mjs v2                     # all slides, ./iterations/v2/screenshots/
 *   node ../../_tools/screenshot_slides.mjs v2 --slides=4,8,12    # only slides 4, 8, 12
 *   node ../../_tools/screenshot_slides.mjs --slides=4,8          # only slides 4, 8, ./screenshots/
 *
 * The script looks for index.html in the current working directory.
 */

import { chromium } from 'playwright';
import path from 'path';
import { existsSync, mkdirSync } from 'fs';

const args = process.argv.slice(2);
const slidesArg = args.find(a => a.startsWith('--slides='));
const versionArg = args.find(a => !a.startsWith('--'));

const version = versionArg || null;
const onlySlides = slidesArg
  ? slidesArg.replace('--slides=', '').split(',').map(Number).filter(Boolean)
  : null;

const cwd = process.cwd();

const htmlPath = path.join(cwd, 'index.html');
const outDir = version
  ? path.join(cwd, 'iterations', version, 'screenshots')
  : path.join(cwd, 'screenshots');

if (!existsSync(htmlPath)) {
  console.error(`ERROR: index.html not found in ${cwd}`);
  console.error('Run this script from inside a presentation folder.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 720 });
await page.goto(fileUrl);

await page.waitForFunction(() => window.Reveal && window.Reveal.isReady(), { timeout: 10000 });
await page.waitForTimeout(1500); // allow mermaid + chart.js to render

const totalSlides = await page.evaluate(() => window.Reveal.getTotalSlides());
const slideIndices = onlySlides
  ? onlySlides.map(n => n - 1).filter(i => i >= 0 && i < totalSlides)
  : Array.from({ length: totalSlides }, (_, i) => i);

console.log(`Presentation: ${htmlPath}`);
console.log(`Output:       ${outDir}`);
console.log(`Slides:       ${slideIndices.map(i => i + 1).join(', ')} (of ${totalSlides})`);

for (const i of slideIndices) {
  await page.evaluate(idx => window.Reveal.slide(idx), i);
  await page.waitForTimeout(1200);
  const filename = `slide_${String(i + 1).padStart(2, '0')}.png`;
  await page.screenshot({ path: path.join(outDir, filename) });
  console.log(`  Saved: ${filename}`);
}

await browser.close();
console.log('Done.');
