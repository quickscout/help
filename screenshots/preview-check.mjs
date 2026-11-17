// Run against an existing Mintlify preview. Review the PNGs in .auth after this check.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { ROOT } from './lib.mjs';

const base = process.env.PREVIEW_URL ?? 'http://localhost:3333';
const pages = process.argv.slice(2);
if (!pages.length) pages.push('maps/subsurface-3d', 'maps/selection', 'maps/search-results', 'maps/layers', 'tools/ask');
const output = join(ROOT, 'screenshots', '.auth', 'preview');
mkdirSync(output, { recursive: true });
const report = [];
const browser = await chromium.launch();
try {
    for (const colorScheme of ['light', 'dark']) {
        for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
            const context = await browser.newContext({ viewport, colorScheme });
            await context.addInitScript((theme) => localStorage.setItem('theme', theme), colorScheme);
            const page = await context.newPage();
            const errors = [];
            page.on('pageerror', (error) => errors.push(error.message));
            for (const path of pages) {
                errors.length = 0;
                const response = await page.goto(`${base}/${path}`, { waitUntil: 'networkidle' });
                assert.equal(response.status(), 200, path);
                await page.locator('h1').first().waitFor();
                await page.waitForFunction((dark) => document.documentElement.classList.contains('dark') === dark, colorScheme === 'dark');
                // Load lazy images, including those below the first screen.
                for (const img of await page.locator('article img, #content img').all()) {
                    await img.scrollIntoViewIfNeeded();
                    await img.evaluate((el) => el.decode());
                }
                await page.evaluate(() => window.scrollTo(0, 0));
                await page.waitForTimeout(300);
                const dimensions = await page.evaluate(() => ({ width: innerWidth, content: document.documentElement.scrollWidth }));
                assert.ok(dimensions.content <= dimensions.width + 1, `${path} overflows: ${JSON.stringify(dimensions)}`);
                assert.deepEqual(errors, [], `${path} browser errors`);
                const name = `${path.replaceAll('/', '-')}-${viewport.width}-${colorScheme}`;
                await page.screenshot({ path: join(output, `${name}.png`), fullPage: true });
                report.push({ path, viewport, colorScheme, title: await page.locator('h1').first().innerText(), ...dimensions });
                console.log(`✓ ${name}`);
            }
            await context.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(join(output, 'checks.json'), JSON.stringify(report, null, 2));
}
