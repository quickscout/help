import { H, MIDLAND, around, mapIdle, ready, settledUi } from '../lib.mjs';

// Public records and interface help, captured at the deployment checked by the runner.
export default [
    {
        name: 'live-public-operator', path: '/operators/scout-energy-management-llc',
        alt: 'Scout Energy Management’s public profile describes where it operates and links to See every well on the map.',
        async run(page) {
            const section = page.locator('section[aria-labelledby="name"]');
            const link = section.getByRole('link', { name: 'See every well on the map' });
            await link.waitFor();
            await page.evaluate(() => document.fonts.ready);
            await section.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
            const heading = await section.getByRole('heading', { level: 1 }).boundingBox();
            const actions = await link.locator('..').boundingBox();
            return around({
                x: heading.x, y: heading.y, width: heading.width,
                height: actions.y + actions.height - heading.y,
            }, { left: 8, top: 10, right: 8, bottom: 10 });
        },
        annotate: [{ at: page => page.getByRole('link', { name: 'See every well on the map' }) }],
    },
    {
        name: 'live-map-sign-in', path: '/maps?' + MIDLAND,
        alt: 'The Account menu on the Maps rail offers Sign in and Create account.',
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
        alt: 'The place control opens a Sign in link for the records in this view.',
        annotate: [{ at: page => page.getByRole('link', { name: 'Sign in', exact: true }).last() }],
        async run(page) {
            await ready(page);
            await page.locator(H.place).click();
            const card = page.locator('[aria-label="This view"]').filter({ has: page.getByRole('link', { name: 'Sign in' }) }).last();
            await card.getByRole('link', { name: 'Sign in' }).waitFor();
            await card.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
            await mapIdle(page);
            await settledUi(page, '[aria-label="This view"]');
            return around(await card.boundingBox(), { left: 6, top: 6, right: 6, bottom: 6 });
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
