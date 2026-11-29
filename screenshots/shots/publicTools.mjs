import { H, MIDLAND, around, box, mapIdle, ready, withMap } from '../lib.mjs';

// Public records and interface help, captured at the deployment checked by the runner.
export default [
    {
        name: 'live-map-sign-in', path: '/maps?' + MIDLAND,
        alt: 'The Profile menu on the left rail offers Sign in and Create account.',
        annotate: [{ at: page => page.getByRole('menuitem', { name: 'Create account' }) }],
        async run(page) {
            await ready(page);
            await page.locator(H.navProfile).click();
            const menu = page.getByRole('menu');
            await menu.getByText('Sign in', { exact: true }).waitFor();
            await menu.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
            return around(await menu.boundingBox(), { left: 65, top: 25, right: 40, bottom: 10 });
        },
    },
    {
        name: 'live-place-entry', path: '/maps?' + MIDLAND,
        alt: 'The Midland County place control opens This view. Zoom to county fits the county, and Sign in opens access to the production figures.',
        annotate: [{ at: page => page.getByRole('button', { name: 'Zoom to county' }) }],
        async run(page) {
            await ready(page);
            await page.locator(H.place).click();
            const card = page.getByRole('dialog', { name: 'This view' });
            await card.getByRole('link', { name: 'Sign in' }).waitFor();
            await card.getByRole('button', { name: 'View county' }).waitFor();
            await card.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
            await mapIdle(page);
            return around(await card.boundingBox(), { left: 50, top: 65, right: 50, bottom: 28 });
        },
    },
    {
        name: 'live-state-coverage', path: '/coverage',
        annotate: [{ at: page => page.locator('table thead').getByRole('link', { name: 'New Mexico' }) }],
        alt: 'What you get in each state compares production history, wells and records across eleven states.',
        async run(page) {
            const title = page.locator('#cov-grid');
            await title.scrollIntoViewIfNeeded();
            await title.evaluate(el => window.scrollBy(0, el.getBoundingClientRect().top - 134));
            await page.evaluate(() => document.fonts.ready);
            const table = await page.locator('table').first().boundingBox();
            return { x: Math.floor(table.x), y: 134, width: Math.floor(table.width), height: 742 };
        },
    },
    {
        name: 'live-new-mexico-dashboard', path: '/dashboard?state=nm',
        annotate: [{ at: page => page.getByRole('button', { name: 'New Mexico, change state' }) }],
        alt: 'New Mexico’s state briefing with the state selector and production and filing figures.',
        async run(page) {
            await page.getByRole('button', { name: 'New Mexico, change state' }).waitFor();
            await page.waitForFunction(() => {
                const opening = document.querySelector('[class*="opening"]');
                return opening && /[0-9],[0-9]{3}/.test(opening.innerText) && !opening.querySelector('[aria-busy="true"], [class*="kel"], [class*="shimmer"], [class*="Shimmer"]');
            }, null, { timeout: 45000 });
            await page.evaluate(() => document.fonts.ready);
            return { x: 125, y: 112, width: 1190, height: 633 };
        },
    },
    {
        name: 'live-oklahoma-pooling', path: '/maps?' + box(-97.54, 34.55, -97.36, 34.65),
        alt: 'Pooling near Garvin County, Oklahoma. The layer colors sections by last filing and offers Cash bonus for Oklahoma orders.',
        async run(page) {
            await ready(page);
            await page.locator(H.layers).click();
            await page.getByLabel('Filter layers', { exact: true }).fill('pooling');
            await page.getByText('Pooling', { exact: true }).last().click();
            await page.getByRole('button', { name: 'Pooling options' }).click();
            await page.getByRole('radiogroup', { name: 'What the pooled sections are coloured by' }).waitFor();
            await mapIdle(page);
            const sections = await withMap(page, map => map.queryRenderedFeatures({ layers: ['pooling-fill'] }).length);
            if (!sections) throw new Error('No pooled sections drawn in frame');
            return { x: 380, y: 5, width: 1060, height: 650 };
        },
        annotate: [{ at: page => page.getByRole('radiogroup', { name: 'What the pooled sections are coloured by' }) }],
    },
    {
        name: 'live-cli-help', auth: true, path: '/cli',
        annotate: [{ at: page => page.getByText('Plain words work. These words get you there faster.') }],
        alt: 'The help command in the CLI lists plain-language and SQL commands with examples.',
        async run(page) {
            const prompt = page.getByRole('textbox', { name: 'Command' });
            await prompt.fill('help');
            await prompt.press('Enter');
            const response = page.getByRole('region', { name: 'help', exact: true });
            await response.getByText('Plain words work. These words get you there faster.').waitFor();
            await page.evaluate(() => document.fonts.ready);
            // The welcome above this response identifies the signed-in reader.
            return response.evaluate(el => {
                el.scrollIntoView({ block: 'start', behavior: 'instant' });
                let scroller = el.parentElement;
                while (scroller && !/^(auto|scroll)$/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement;
                if (!scroller) throw new Error('The CLI response has no visible scroll area.');
                const answer = el.getBoundingClientRect(), area = scroller.getBoundingClientRect();
                const x = Math.floor(Math.max(0, answer.left - 8, area.left));
                const y = Math.ceil(Math.max(0, answer.top, area.top));
                const right = Math.ceil(Math.min(innerWidth, answer.right + 8, area.right));
                const bottom = Math.floor(Math.min(innerHeight, answer.bottom, area.bottom));
                if (right <= x || bottom <= y) throw new Error('The CLI help response is outside the viewport.');
                return { x, y, width: right - x, height: bottom - y };
            });
        },
    },
];
