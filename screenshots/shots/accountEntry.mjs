// Account help captures. The paid screens only read a public well or the current interface.
import { parkPointer } from '../lib.mjs';

const button = (page, name) => page.getByRole('button', { name, exact: true });

async function clipTo(locator, margin = 0) {
    const box = await locator.boundingBox();
    if (!box) throw new Error('The guide control is not visible.');
    const viewport = locator.page().viewportSize();
    const x = Math.max(0, Math.floor(box.x - margin));
    const y = Math.max(0, Math.floor(box.y - margin));
    return {
        x, y,
        width: Math.min(viewport.width - x, Math.ceil(box.width + margin * 2)),
        height: Math.min(viewport.height - y, Math.ceil(box.height + margin * 2)),
    };
}
export default [
    {
        name: 'live-plan-options',
        path: '/#pricing',
        alt: 'Public pricing shows Independent for one person, Company for up to ten people and Larger teams. The trial and coverage link appear above the choices.',
        annotate: [{ at: page => page.locator('#pricing').getByRole('link', { name: /included in your state/ }) }],
        async run(page) {
            const section = page.locator('#pricing');
            const first = section.getByRole('heading', { name: 'Independent', exact: true });
            await first.waitFor();
            await page.evaluate(() => document.fonts.ready);
            const heading = section.getByRole('heading', { name: /choose a plan/i });
            await heading.evaluate(el => window.scrollBy({top: el.getBoundingClientRect().top - 137, behavior: 'instant'}));
            const left = await first.boundingBox();
            const top = await heading.boundingBox();
            const last = await section.getByRole('link', { name: 'Talk to us', exact: true }).last().boundingBox();
            const x = Math.max(0, Math.floor(left.x - 45));
            const y = Math.max(0, Math.floor(top.y - 51));
            const right = Math.min(1440, Math.ceil(last.x + last.width + 45));
            const bottom = Math.min(900, Math.ceil(last.y + last.height + 30));
            return { x, y, width: right - x, height: bottom - y };
        },
    },
    {
        name: 'live-owner-entry',
        path: '/owners',
        alt: 'Open the Owner Portal begins sign-in for interest owners. The note below says that no paid plan is required.',
        annotate: [{ at: page => page.getByRole('link', { name: 'Open the Owner Portal', exact: true }).first() }],
        async run(page) {
            const button = page.getByRole('link', { name: 'Open the Owner Portal', exact: true }).first();
            const note = page.getByText(/No paid plan required/).first();
            await button.waitFor();
            await page.evaluate(() => document.fonts.ready);
            const controls = await button.locator('..').boundingBox();
            const line = await note.boundingBox();
            const x = Math.max(0, Math.floor(controls.x - 20));
            const y = Math.floor(controls.y - 23);
            return { x, y, width: Math.ceil(Math.max(controls.width, line.width) + 40), height: Math.ceil(line.y + line.height + 20 - y) };
        },
    },
    {
        name: 'live-wellbore-editor', auth: true, path: '/wellbore?api=45131083',
        alt: 'An unsaved schematic from a Texas well record. The drawing places filed casing and perforations beside the Equipment editor. Save and Export sit above it.',
        annotate: [{ at: page => button(page, 'Equipment') }],
        async run(page) {
            const apply = button(page, 'Apply selected sections');
            // The path read can include a reader's own survey and effective depths. Show only public RRC equipment.
            await page.getByRole('checkbox', { name: /Replace equipment with [1-9]/ }).waitFor({ timeout: 60000 });
            const wellName = await page.getByRole('dialog').locator('strong').innerText();
            await page.getByRole('checkbox', { name: 'Replace well details', exact: true }).uncheck();
            await page.locator('[role="dialog"] [role="status"]').waitFor({ state: 'hidden', timeout: 60000 });
            const path = page.getByRole('checkbox', { name: /^Replace path:/ });
            if (await path.count()) await path.uncheck();
            await apply.click({ timeout: 60000 });
            await page.getByRole('textbox', { name: 'Well name', exact: true }).fill(wellName);
            await button(page, 'Equipment').click();
            await page.getByRole('button', { name: 'Drawing settings' }).waitFor();
            await page.evaluate(() => document.fonts.ready);
            await parkPointer(page);
            return clipTo(page.locator('main[data-qs-chrome]'));
        },
    },
    {
        name: 'live-files-index', auth: true, path: '/files',
        alt: 'The Files library’s Show menu offers Everything, Yours, Shared with you and Trash.',
        annotate: [{ at: page => page.getByRole('menuitemradio', { name: 'Shared with you', exact: true }) }],
        async run(page) {
            const search = page.getByRole('searchbox', { name: 'Search files' });
            // The initial form is server-rendered. Counts arrive after the Files library can act on a search.
            await page.getByRole('group', { name: 'Kind', exact: true }).getByRole('button', { name: /[0-9]/ }).first().waitFor({ timeout: 60000 });
            await search.fill('Help demo example');
            await page.getByText('No files match that search.', { exact: true }).waitFor({ timeout: 60000 });
            const show = page.getByRole('button', { name: /^Show: Everything/ });
            await show.click();
            const menu = page.getByRole('menuitemradio', { name: 'Trash', exact: true });
            await menu.waitFor();
            await page.evaluate(() => document.fonts.ready);
            const popup = page.getByRole('menu');
            await page.waitForFunction(() => {
                const el = document.querySelector('[role="menu"]');
                return el && !el.hasAttribute('data-starting-style') && getComputedStyle(el).opacity === '1';
            });
            const triggerBox = await show.boundingBox(), menuBox = await popup.boundingBox();
            const x = Math.max(0, Math.floor(Math.min(triggerBox.x, menuBox.x) - 7));
            const y = Math.max(0, Math.floor(triggerBox.y - 8));
            const end = Math.min(page.viewportSize().width, Math.ceil(Math.max(triggerBox.x + triggerBox.width, menuBox.x + menuBox.width) + 7));
            return { x, y, width: end - x, height: Math.ceil(menuBox.y + menuBox.height + 8 - y) };
        },
    },
    {
        name: 'live-alerts', auth: true, path: '/alerts',
        alt: 'Search your alerts narrows the list under the weekly findings. A search with no matching alert offers Clear search.',
        annotate: [{ at: page => page.getByRole('searchbox', { name: 'Search your alerts' }) }],
        async run(page) {
            const search = page.getByRole('searchbox', { name: 'Search your alerts' });
            await search.fill('Help demo example');
            const empty = page.getByText(/No alert matches/);
            await empty.waitFor({ timeout: 60000 });
            const clear = page.getByRole('button', { name: 'Clear search', exact: true }).last();
            await page.evaluate(() => document.fonts.ready);
            await search.scrollIntoViewIfNeeded();
            const input = await search.locator('..').boundingBox(), foot = await clear.boundingBox();
            const x = Math.floor(input.x - 3), y = Math.floor(input.y - 7);
            return { x, y, width: Math.ceil(input.width + 6), height: Math.ceil(foot.y + foot.height + 10 - y) };
        },
    },
    {
        name: 'live-weekly-findings', auth: true, path: '/alerts',
        alt: 'This week shows the reporting dates and seven day bars at the top of Alerts.',
        annotate: [{ at: page => page.getByRole('heading', { name: 'This week', exact: true }) }],
        async run(page) {
            const week = page.locator('section[aria-labelledby="alerts-this-week"]');
            await week.getByRole('button', { name: /See (all|the last)/ }).waitFor({ timeout: 60000 });
            // Weekly findings always describe the whole account, even when an alert-name search is active.
            // A nonempty private account's recent activity isn't an example for the public guide.
            if (!await week.getByText('Your alerts found nothing new this week.', { exact: true }).count()) {
                throw new Error('This week contains account activity. Capture this overview on a quiet week.');
            }
            await week.scrollIntoViewIfNeeded();
            await page.evaluate(() => document.fonts.ready);
            return clipTo(week);
        },
    },
];
