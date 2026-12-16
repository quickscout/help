// Production walkthroughs for Filters and search.
// SHOTS_MODULE=mapChanges EXPECT_COMMIT=<deployed revision> npm run shots -- live-filters-tree
import { H, MIDLAND, around, noOwnWells, parkPointer, ready, settledUi, widenPanel } from '../lib.mjs';

const areaPath = '/maps?' + MIDLAND;
const tree = page => page.locator('[data-filter-card]');
const values = page => page.locator('[data-filter-values]');

async function openTree(page) {
    await ready(page);
    if (!(await tree(page).isVisible())) await page.keyboard.press('ControlOrMeta+Shift+k');
    await tree(page).getByLabel('Find a filter').waitFor();
}

async function stable(page, root) {
    await parkPointer(page);
    await settledUi(page, root, 60000);
}

async function fieldResults(page) {
    await ready(page);
    const search = page.locator(H.search);
    await search.fill('pioneer');
    await page.getByRole('group', { name: 'Leases', exact: true }).getByRole('option').first().waitFor({ timeout: 60000 });
    await search.press('Enter');
    await page.getByRole('button', { name: 'All results', exact: true }).waitFor({ timeout: 30000 });
    await parkPointer(page);
    await page.getByText('Marking every match on the map', { exact: true }).waitFor({ state: 'hidden', timeout: 60000 });
    await settledUi(page);
}

const mark = (at, n, side = 'right') => ({ at, n, side });

export default [
    {
        name: 'live-filters-tree', path: areaPath,
        alt: 'Filters opens on the left. Use Find a filter to look up a condition or open a group such as Location.',
        async run(page) {
            await openTree(page);
            await stable(page, '[data-filter-card]');
            return { x: 0, y: 0, width: 506, height: 556 };
        },
        annotate: [mark(H.filters, 1), mark(p => tree(p).getByLabel('Find a filter'), 2)],
    },
    {
        name: 'live-filters-find', path: areaPath,
        alt: 'Typing depth in Find a filter shows Wells and its matching TD (total depth) row.',
        async run(page) {
            await openTree(page);
            await tree(page).getByLabel('Find a filter').fill('depth');
            await tree(page).getByRole('button', { name: /^TD/ }).waitFor();
            await stable(page, '[data-filter-card]');
            return { x: 65, y: 52, width: 454, height: 307 };
        },
        annotate: [mark(p => tree(p).getByRole('button', { name: /^TD/ }), 1)],
    },
    {
        name: 'live-search-preview', path: areaPath,
        alt: 'The map search box previews matching records as you type. Choose a row to open its record.',
        async run(page) {
            await ready(page);
            await page.locator(H.search).fill('pioneer');
            const option = page.getByRole('group', { name: 'Leases', exact: true }).getByRole('option').first();
            await option.waitFor({ timeout: 30000 });
            await parkPointer(page);
            const list = page.getByRole('listbox').first();
            return around(await list.boundingBox(), { left: 18, top: 68, right: 35, bottom: 18 });
        },
        annotate: [mark(p => p.getByRole('group', { name: 'Leases', exact: true }).getByRole('option').first(), 1)],
    },
    {
        name: 'live-search-field-results', auth: true, path: areaPath,
        alt: 'After Enter, results for pioneer stay below the search field. All results opens the full Search tab.',
        async run(page) {
            await fieldResults(page);
            const list = page.getByRole('listbox', { name: 'Search suggestions' });
            const container = list.locator('xpath=ancestor::*[contains(@class,"panel")][1]');
            return around(await container.boundingBox(), { left: 25, top: 54, right: 35, bottom: 20 });
        },
        annotate: [mark(p => p.getByRole('button', { name: 'All results', exact: true }), 1, 'right')],
    },
    {
        name: 'live-search-tab-scope', auth: true, path: areaPath,
        alt: 'Search results for Pioneer, limited to the map area you searched with In view in the footer.',
        async run(page) {
            await fieldResults(page);
            await page.getByRole('button', { name: 'All results', exact: true }).click();
            await widenPanel(page);

            const panel = page.locator('#maps-data-panel');
            const inView = panel.getByRole('radiogroup', { name: 'Search area' }).getByRole('radio', { name: 'In view', exact: true });
            await inView.click();
            await panel.locator('[data-results-where]')
                .filter({ hasText: /[\d,]+ results? in the map area you searched/i })
                .waitFor({ timeout: 120000 });
            await panel.getByText(/PIONEER NATURAL RES/i).first().waitFor();
            await panel.locator('[data-search-footer]').getByText(/(once|until) .*data has loaded/i).waitFor({ state: 'hidden', timeout: 180000 });
            await stable(page, '#maps-data-panel');
            if (!(await inView.isChecked()) || /sign in to (see|search|open)|couldn.t (read|load)/i.test(await panel.innerText())) throw Error('The held Search area is unavailable');
            const clip = around(await panel.boundingBox(), { left: 0, top: 0, right: 0, bottom: 0 });
            await noOwnWells(page, clip);
            return clip;
        },
        annotate: [{ at: p => p.getByRole('radiogroup', { name: 'Search area' }) }],
    },
    {
        name: 'live-filters-search', auth: true, path: areaPath,
        alt: 'Filters keeps the search for pioneer and the chosen Operators result kind together under Search.',
        async run(page) {
            await fieldResults(page);
            await page.keyboard.press('Escape');
            await page.keyboard.press('ControlOrMeta+Shift+k');
            await tree(page).getByRole('button', { name: /^Looks in/ }).click();
            await values(page).getByRole('checkbox', { name: /^Operators/ }).click();
            await values(page).getByRole('button', { name: 'Close Looks in' }).click();
            await stable(page, '[data-filter-card]');
            return { x: 60, y: 45, width: 466, height: 534 };
        },
        annotate: [mark(p => tree(p).getByRole('button', { name: /^Looks in/ }), 1)],
    },
    {
        name: 'live-filters-map-area', path: areaPath,
        alt: 'Location’s Map area panel holds the current map view as a fixed condition. Use the map as it is now picks the area.',
        async run(page) {
            await openTree(page);
            await tree(page).getByRole('button', { name: /^Map area/ }).click();
            await values(page).getByRole('button', { name: 'Use the map as it is now' }).waitFor();
            await stable(page, '[data-filter-values]');
            return { x: 70, y: 70, width: 755, height: 300 };
        },
        annotate: [{ at: p => values(p).getByRole('button', { name: 'Use the map as it is now' }) }],
    },
    {
        name: 'live-filters-paused', path: areaPath,
        alt: 'The Map area condition is Off and still listed. The eye next to it turns the saved choice back on.',
        async run(page) {
            await openTree(page);
            await tree(page).getByRole('button', { name: /^Map area/ }).click();
            await values(page).getByRole('button', { name: 'Use the map as it is now' }).click();
            await values(page).getByRole('button', { name: /^Close / }).click();
            await tree(page).getByRole('button', { name: /^Turn Map area off/i }).click();
            await stable(page, '[data-filter-card]');
            return { x: 40, y: 44, width: 480, height: 850 };
        },
        annotate: [mark(p => tree(p).getByRole('button', { name: /^Turn Map area back on/i }), 1, 'right')],
    },
    {
        name: 'live-filters-depth', auth: true, path: areaPath,
        alt: 'Find a filter searches for depth. The TD range starts at 9,000 feet.',
        async run(page) {
            await openTree(page);
            await tree(page).getByLabel('Find a filter').fill('depth');
            await tree(page).locator('[data-column="wells:td"]').click();
            const bound = values(page).getByLabel('TD, at least');
            await bound.fill('9000');
            await bound.press('Enter');
            await values(page).getByLabel('How TD spreads').waitFor({ timeout: 60000 });
            await stable(page, '[data-filter-values]');
            const card = await tree(page).boundingBox();
            const pane = await values(page).boundingBox();
            const row = await bound.boundingBox();
            const clip = around({ ...card, width: pane.x + pane.width - card.x, height: row.y + row.height - card.y },
                { left: 6, top: 5, right: 6, bottom: 60 });
            await noOwnWells(page, clip);
            return clip;
        },
        annotate: [{ at: p => values(p).getByLabel('TD, at least') }],
    },
];
