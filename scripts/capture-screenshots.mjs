import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Capture the running app, including its real controls. No scene or UI overrides.
const baseUrl = process.env.TEST_URL ?? 'http://127.0.0.1:5175';
const output = fileURLToPath(new URL('../docs/screenshots/', import.meta.url));
await mkdir(output, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}),
});

async function capture({ view, name, mobile = false, character = false }) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 430, height: 932 } : { width: 1600, height: 1000 },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: 'zh-CN',
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  try {
    const url = new URL(baseUrl);
    url.searchParams.set('view', view);
    await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await page.locator('#app[aria-busy="false"] #scene canvas').waitFor({ timeout: 120_000 });
    await page.locator('#loadingScreen').waitFor({ state: 'detached', timeout: 120_000 });
    await page.evaluate(() => document.fonts.ready);
    if (character) {
      await page.getByRole('button', { name: '控制乐高小人', exact: true }).click();
      await page.locator('#characterHud').waitFor({ state: 'visible' });
      await page.waitForTimeout(800);
      // Use the normal orbit gesture to include the gate behind the player.
      const { width, height } = page.viewportSize();
      await page.mouse.move(width * .48, height * .55);
      await page.mouse.down();
      await page.mouse.move(width * .48, height * .4, { steps: 16 });
      await page.mouse.up();
    }
    // Allow camera easing and a few animation frames to settle before capture.
    await page.waitForTimeout(1800);
    if (errors.length) throw new Error(`${name}: ${errors.join('\n')}`);
    const path = `${output}${name}.jpg`;
    await page.screenshot({ path, type: 'jpeg', quality: 88 });
    console.log(`Captured ${name}.jpg (${mobile ? '430 × 932' : '1600 × 1000'})`);
  } finally {
    await page.close();
  }
}

try {
  for (const shot of [
    { view: 'overview', name: 'overview' },
    { view: 'entrance', name: 'entrance' },
    { view: 'coast', name: 'coast-guard' },
    { view: 'kingdom-castle', name: 'castle' },
    { view: 'entrance', name: 'character', character: true },
    { view: 'entrance', name: 'mobile', mobile: true, character: true },
  ]) await capture(shot);
} finally {
  await browser.close();
}
