import { chromium } from './node_modules/playwright/index.mjs';
import path from 'path';

const cwd = process.argv[2] || process.cwd();
const fileUrl = 'file:///' + cwd.replace(/\\/g, '/') + '/index.html';
const slideIdx = parseInt(process.argv[3] || '6', 10);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 720 });
await page.goto(fileUrl);
await page.waitForFunction(() => window.Reveal && window.Reveal.isReady(), { timeout: 10000 });
await page.waitForTimeout(2500);
await page.evaluate(idx => window.Reveal.slide(idx), slideIdx);
await page.waitForTimeout(2000);

const info = await page.evaluate(() => {
  const containers = [...document.querySelectorAll('.mermaid')];
  return containers.map(container => {
    const svg = container.querySelector('svg');
    if (!svg) return { error: 'no svg' };
    const vb = svg.viewBox && svg.viewBox.baseVal;
    return {
      vbWidth: vb && vb.width,
      vbHeight: vb && vb.height,
      attrWidth: svg.getAttribute('width'),
      attrHeight: svg.getAttribute('height'),
      styleWidth: svg.style.width,
      styleHeight: svg.style.height,
      containerW: container.clientWidth,
      containerH: container.clientHeight,
    };
  });
});

console.log(JSON.stringify(info, null, 2));
await browser.close();
