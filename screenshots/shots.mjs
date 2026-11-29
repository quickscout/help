// Screenshots for the help pages, captured from the running app.
//
//   npm run shots                     current production walkthroughs, against https://quickscout.io
//   npm run shots -- data-panel       only the shots whose name contains "data-panel"
//   BASE_URL=http://localhost:3004 npm run shots
//
// Signed-in shots reuse the session saved by `npm run shots:login` (your own account is fine:
// the saved map workspace is blocked, so shots start clean and never write back to it).
//
// Each shot writes images/<name>.webp. When a page has a `{/* screenshot: <name> … */}` marker,
// the marker is swapped for a <Frame> showing the image. Re-running a shot overwrites the image
// and updates its alt text wherever it is used.
//
// These pictures are published, so a shot shows nothing that is only the account's business:
// the Enterprise shots use one project (PROJECT below) and take the others off the rail,
// the Owner Portal stops above the property rows, and the Filters popover leaves out the
// My Data layer names. Keep to that when adding a shot.
//
// The shots live in shots/*.mjs, one module per group of pages; the shared helpers in lib.mjs.
// `SHOTS_MODULE=search` loads only shots/search.mjs (several people can work on different groups
// at once without one half-edited module stopping the others).

import { chromium } from 'playwright';
import sharp from 'sharp';
import { existsSync, readdirSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { AUTH_FILE, BASE_URL, ROOT, VIEWPORT, authState, blockWrites, clearAnnotations, drawAnnotations, embed } from './lib.mjs';

const only = process.argv.slice(2);

// ─── the shots ───────────────────────────────────────────────────────────────
// name        → images/<name>.webp, and the marker it replaces
// alt         → the image's alt text on the page
// auth        → needs the saved session
// startDrawer → leave Maps' first-load start drawer open (every other Maps shot closes it)
// run         → drives the page; may return a clip `{ x, y, width, height }` in CSS px
// annotate    → what the picture points at (see "annotations" above); an array, or a function of
//               the page that returns one
// steps       → a walkthrough: `{ name, alt, run, annotate }` captured one after another in the same
//               page, so step 3 sees what steps 1 and 2 did. The shot's own name only groups them.
// allowWrites → a path pattern let through the write block, for the one shot that must (an Ask turn)
// after       → tidies up after the captures (a thread the shot made), whether or not they worked

const MODULES = join(ROOT, 'screenshots', 'shots');
const pick = process.env.SHOTS_MODULE;
// Historical and account-writing demonstration recipes remain available by module or shot name.
const productionModules = new Set(['production.mjs', 'mapChanges.mjs', 'publicTools.mjs', 'accountEntry.mjs']);
const SHOTS = [];
for (const file of readdirSync(MODULES).filter((f) => f.endsWith('.mjs')).sort()) {
    if (pick && file !== `${pick}.mjs`) continue;
    if (!pick && !only.length && !productionModules.has(file)) continue;
    SHOTS.push(...(await import(join(MODULES, file))).default);
}
const names = SHOTS.flatMap((s) => [s.name, ...(s.steps ?? []).map((step) => step.name)]);
const twice = names.filter((n, i) => names.indexOf(n) !== i);
if (twice.length) throw new Error(`shot names used twice: ${[...new Set(twice)].join(', ')}`);

// ─── run ─────────────────────────────────────────────────────────────────────

const named = (s) => [s.name, ...(s.steps ?? []).map((step) => step.name)];
const todo = SHOTS.filter((s) => only.length === 0 || only.some((o) => named(s).some((n) => n.includes(o))));
if (!todo.length) throw new Error('No screenshot names matched.');
const haveAuth = existsSync(AUTH_FILE);
if (todo.some((s) => s.auth) && !haveAuth) {
    throw new Error(`No saved session for ${BASE_URL}. Run npm run shots:login before capturing signed-in pages.`);
}

mkdirSync(join(ROOT, 'screenshots', '.auth'), { recursive: true });
const runId = new Date().toISOString().replace(/[:.]/g, '-');
const evidence = { capturedAt: new Date().toISOString(), baseUrl: BASE_URL, build: null, shots: [] };
const health = await fetch(BASE_URL + '/api/health', { signal: AbortSignal.timeout(15_000) });
if (!health.ok) throw new Error('Cannot identify the app build');
evidence.build = await health.json();
if (typeof evidence.build.commit !== 'string') throw new Error('App health did not name a commit');
if (process.env.EXPECT_COMMIT && !evidence.build.commit.startsWith(process.env.EXPECT_COMMIT)) throw new Error(`Expected ${process.env.EXPECT_COMMIT}; found ${evidence.build.commit}`);
console.log(`Capturing ${BASE_URL} at ${evidence.build.commit}`);
const browser = await chromium.launch({
    // Mapbox needs WebGL; headless Chromium only has it through SwiftShader.
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

const failed = [];
const writesSeen = new Set();
for (const shot of todo) {
    const context = await browser.newContext({
        ...(shot.device ?? {}),
        viewport: shot.viewport ?? shot.device?.viewport ?? VIEWPORT,
        deviceScaleFactor: 2,
        colorScheme: 'light',
        storageState: shot.auth ? authState() : undefined,
    });
    // The account's saved map workspace (camera, open panels, tabs) is neither loaded nor
    // written: shots start from a clean map framed by their URL, and the account is untouched.
    await context.route('**/api/v1/core/map-state**', (route) => route.abort());
    if (shot.prepare) await shot.prepare(context);
    await context.route(/sentry\.io|ingest\.sentry/, (route) => route.abort());
    await blockWrites(context, writesSeen, shot.allowWrites ?? null, Boolean(process.env.EXPECT_COMMIT));

    await context.addInitScript((startDrawer) => {
        // Maps opens its start drawer on a session's first load, and every shot is a first load.
        if (!startDrawer) sessionStorage.setItem('map-loaded', 'true');
        // `next dev` puts its dev-tools badge in the corner; it isn't part of the app.
        const hide = () => {
            const style = document.createElement('style');
            // And the left rail's counts (My Data, Owner Portal, …): they are the account's, not the help's.
            style.textContent = 'nextjs-portal { display: none !important; } button[data-help^="nav."] span[aria-hidden] { display: none !important; }';
            document.head.appendChild(style);
        };
        if (document.head) hide();
        else document.addEventListener('DOMContentLoaded', hide);
        // A development Clerk instance prompts over every page ("Organizations feature required");
        // the live one does not. Dismiss that prompt, and no other Clerk modal, with its own button:
        // it makes the rest of the page inert while open, so taking it out of the DOM is not enough.
        new MutationObserver(() => {
            for (const el of document.querySelectorAll('.cl-modalBackdrop')) {
                if (!/feature required/i.test(el.textContent ?? '')) continue;
                [...el.querySelectorAll('button')].find((b) => /remove it myself/i.test(b.textContent ?? ''))?.click();
            }
        }).observe(document, { childList: true, subtree: true });
    }, !!shot.startDrawer);

    const page = await context.newPage();
    let current = shot.name;
    try {
        if (shot.auth) {
            // The saved __session cookie lives about a minute; a client page refreshes it before
            // a server-gated page (the well report) checks it.
            await page.goto(BASE_URL + '/dashboard', { waitUntil: 'domcontentloaded', timeout: 60_000 });
            await page.waitForFunction(() => window.Clerk?.loaded, null, { timeout: 45_000 });
            if (!await page.evaluate(() => Boolean(window.Clerk?.user))) {
                throw new Error('No signed-in reader in this session. Run npm run shots:login for this app.');
            }
        }
        await page.goto(BASE_URL + shot.path, { waitUntil: 'domcontentloaded', timeout: 60_000 });
        if (shot.auth && /\/sign-in/.test(page.url())) {
            throw new Error('redirected to sign-in — the saved session has expired; run npm run shots:login');
        }
        for (const step of shot.steps ?? [shot]) {
            current = step.name;
            const clip = (await step.run(page)) ?? undefined;
            if (step.annotate) {
                const marks = typeof step.annotate === 'function' ? await step.annotate(page) : step.annotate;
                await drawAnnotations(page, marks, clip);
            }
            // WebP, not PNG: a map is a photograph to a compressor, and a PNG of one runs to 5 MB.
            const png = await page.screenshot({ clip });
            await clearAnnotations(page);
            // Mintlify watches images as they change. A reader should only see a complete WebP.
            const imagePath = join(ROOT, 'images', `${step.name}.webp`);
            const stagedPath = join(ROOT, 'images', `.${step.name}-${runId}.tmp`);
            try {
                await sharp(png).webp({ quality: 86 }).toFile(stagedPath);
                renameSync(stagedPath, imagePath);
            } finally {
                rmSync(stagedPath, { force: true });
            }
            evidence.shots.push({ name: step.name, path: shot.path, viewport: page.viewportSize(), clip, alt: step.alt, annotated: !!step.annotate });
            writeFileSync(join(ROOT, 'screenshots', '.auth', `capture-${runId}.json`), JSON.stringify(evidence, null, 2));
            const placed = process.env.SHOTS_EMBED === '0' ? false : embed(step);
            console.log(`✓ ${step.name}${placed ? `  → placed in ${placed}` : ''}`);
        }
    } catch (err) {
        failed.push(current);
        writeFileSync(join(ROOT, 'screenshots', '.auth', `FAILED-${current}.txt`), await page.locator('body').innerText().catch(() => ''));
        await page.screenshot({ path: join(ROOT, 'screenshots', '.auth', `FAILED-${current}.png`) }).catch(() => {});
        console.log(`✗ ${current}: ${err.message.split('\n')[0]}`);
    } finally {
        if (shot.after) await shot.after(page).catch((err) => { failed.push(`${shot.name}: cleanup`); console.log(`  ! tidying after ${shot.name}: ${err.message.split('\n')[0]}`); });
        await context.close();
    }
}

await browser.close();
if (failed.length) {
    console.log(`\n${failed.length} failed. What the page looked like is in screenshots/.auth/FAILED-*.png`);
    process.exit(1);
}
