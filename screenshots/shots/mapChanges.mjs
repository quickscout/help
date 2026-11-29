// Production walkthroughs for the unified Filters card and the shared land box.
// SHOTS_MODULE=mapChanges EXPECT_COMMIT=<deployed revision> npm run shots -- live-filters-tree
import { H, MIDLAND, around, mapIdle, noOwnWells, onPage, parkPointer, ready, settledUi, widenPanel, withMap } from '../lib.mjs';

const areaPath = '/maps?' + MIDLAND;
const tree = page => page.locator('[data-filter-card]');
const values = page => page.locator('[data-filter-values]');

async function openTree(page) {
    await ready(page);
    if (!(await tree(page).isVisible())) await page.locator(H.filters).click();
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
}

async function openLeaf(page, branch, key) {
    const button = tree(page).locator('button[aria-controls="filters-root-' + branch + '"]');
    if ((await button.getAttribute('aria-expanded')) !== 'true') await button.click();
    await tree(page).locator('button[data-column="' + branch + ':' + key + '"]').click();
    await values(page).waitFor();
}

async function closeValues(page) {
    await values(page).getByRole('button', { name: /^Close / }).click();
}

// The three frames use the same tab, filters and camera. Counts change when records change.
async function comparisonReady(page, paused = false) {
    await page.waitForFunction(isPaused => {
        const card = document.querySelector('[data-filter-card]');
        const words = card?.querySelector('p[aria-label]')?.textContent ?? '';
        const count = card?.querySelector('[aria-live="polite"] b')?.textContent ?? '';
        return /midland/i.test(words) && /pioneer/i.test(words)
            && (isPaused ? /set aside/i.test(card.textContent) : /9,000/.test(words))
            && Number(count.replace(/,/g, '')) > 0;
    }, paused, { timeout: 120000 });
    await stable(page, '[data-filter-card]');
    await mapIdle(page);
    const sameCamera = await withMap(page, map => {
        const center = map.getCenter();
        return Math.abs(center.lng + 102.1) < 0.00001 && Math.abs(center.lat - 31.95) < 0.00001
            && Math.abs(map.getZoom() - 10.5) < 0.0001;
    });
    if (!sameCamera) throw Error('The camera moved during the filter comparison');
    await noOwnWells(page);
}

async function setMidlandConditions(page) {
    await openTree(page);
    await withMap(page, map => { map.jumpTo({ center: [-102.10, 31.95], zoom: 10.5, bearing: 0, pitch: 0 }); });
    const clear = tree(page).getByRole('button', { name: 'Clear', exact: true }).first();
    if (await clear.isEnabled()) await clear.click();
    await openLeaf(page, 'location', 'county');
    await values(page).getByRole('radio', { name: 'All states' }).click();
    await values(page).getByLabel('Search the county values').fill('Midland');
    await values(page).getByRole('checkbox', { name: /^Midland(?:\s|$)/i }).first().click();
    await closeValues(page);

    await openLeaf(page, 'wells', 'td');
    const bound = values(page).getByLabel('TD, at least');
    await bound.fill('9000');
    await bound.press('Enter');
    await closeValues(page);

    await openLeaf(page, 'operators', '@name');
    await values(page).getByRole('searchbox').fill('Pioneer');
    await values(page).getByRole('checkbox', { name: /^PIONEER NATURAL RES\. USA, INC\./i }).first().click();
    await closeValues(page);
    await tree(page).getByRole('radio', { name: 'Only matches', exact: true }).click();
    await comparisonReady(page);
}

const mark = (at, n, side = 'right') => ({ at, n, side });

export default [
    {
        name: 'live-utah-operator', auth: true, path: '/maps?box2d=BOX(-110.21%2040.14%2C-109.75%2040.38)',
        alt: 'The filter shows KODA GNB, LLC wells in Utah. The footer names both conditions and offers Save filter.',
        async run(page) {
            await openTree(page);
            await openLeaf(page, 'location', 'state');
            await values(page).getByRole('radio', { name: 'All states' }).click();
            const more = values(page).getByRole('button', { name: /^Show all/ });
            if (await more.isVisible()) await more.click();
            await values(page).getByRole('checkbox', { name: /^Utah\b/i }).click();
            await closeValues(page);
            await openLeaf(page, 'operators', '@name');
            await values(page).getByRole('searchbox').fill('KODA');
            await values(page).getByRole('checkbox', { name: /^KODA GNB, LLC\b/i }).first().click();
            await closeValues(page);
            await page.waitForFunction(() => {
                const card = document.querySelector('[data-filter-card]');
                const words = card?.querySelector('p[aria-label]')?.textContent ?? '';
                const count = card?.querySelector('[aria-live="polite"] b')?.textContent ?? '';
                return /Utah/i.test(words) && /KODA/i.test(words) && Number(count.replace(/,/g, '')) > 0;
            }, null, { timeout: 60000 });
            await noOwnWells(page);
            await stable(page, '[data-filter-card]');
            const zoom = tree(page).getByRole('button', { name: 'Zoom to', exact: true });
            if (await zoom.isVisible()) await zoom.click();
            await tree(page).locator('button[aria-controls="filters-root-location"]').click();
            await stable(page, '[data-filter-card]');
            await mapIdle(page);
            return around(await tree(page).boundingBox(), { left: 5, top: 3, right: 680, bottom: 4 });
        },
        annotate: [mark(p => tree(p).getByRole('button', { name: 'Save filter', exact: true }), 1, 'left')],
    },
    {
        name: 'live-midland-filter-comparison', auth: true, path: areaPath, viewport: { width: 1920, height: 1100 },
        steps: [
            {
                name: 'live-midland-only-matches',
                alt: 'Only matches shows Pioneer Natural Resources wells at least 9,000 feet deep in Midland County.',
                run: setMidlandConditions,
                annotate: [mark(p => tree(p).getByRole('radio', { name: 'Only matches', exact: true }), 1, 'bottom')],
            },
            {
                name: 'live-midland-highlight',
                alt: 'Highlight marks the same matching wells while showing the surrounding wells at the same map scale.',
                async run(page) {
                    await tree(page).getByRole('radio', { name: 'Highlight', exact: true }).click();
                    await tree(page).getByText('The rest is dimmed', { exact: true }).waitFor();
                    await comparisonReady(page);
                },
                annotate: [mark(p => tree(p).getByRole('radio', { name: 'Highlight', exact: true }), 2, 'bottom')],
            },
            {
                name: 'live-midland-depth-paused',
                alt: 'With TD turned off, the map marks this operator’s wells throughout the same county, including wells below the previous cutoff in total depth.',
                async run(page) {
                    await tree(page).getByRole('button', { name: /^Turn TD off/ }).click();
                    await tree(page).getByRole('button', { name: /^Turn TD back on/ }).waitFor();
                    await comparisonReady(page, true);
                },
                annotate: [mark(p => tree(p).getByRole('button', { name: /^Turn TD back on/ }), 3)],
            },
        ],
    },
    {
        name: 'live-filters-tree', path: areaPath,
        alt: 'Filters on the left rail opens one card. Map shows, Find a filter, and the Location branch appear above Wells, Leases, Operators, Fields and Saved filters.',
        async run(page) {
            await openTree(page);
            await stable(page, '[data-filter-card]');
            return { x: 0, y: 36, width: 535, height: 862 };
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
        name: 'live-search-field-results', path: areaPath,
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
        alt: 'The Search tab lists Pioneer results in Midland County, Texas and the map area you searched. In view is selected in its Search area footer.',
        async run(page) {
            await openTree(page);
            await openLeaf(page, 'location', 'county');
            await values(page).getByRole('radio', { name: 'All states' }).click();
            await values(page).getByLabel('Search the county values').fill('Midland');
            await values(page).getByRole('checkbox', { name: /^Midland(?:\s|$)/i }).first().click();
            await closeValues(page);
            await page.locator(H.filters).click();
            await fieldResults(page);
            await page.getByRole('button', { name: 'All results', exact: true }).click();
            await widenPanel(page);

            const panel = page.locator('#maps-data-panel');
            const inView = panel.getByRole('radiogroup', { name: 'Search area' }).getByRole('radio', { name: 'In view', exact: true });
            await inView.click();
            await panel.locator('[data-results-where]')
                .filter({ hasText: /[\d,]+ results? in the map area you searched/i })
                .filter({ hasText: /MIDLAND County, Texas/i })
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
        name: 'live-filters-search', path: areaPath,
        alt: 'Filters keeps the search for pioneer and the chosen Operators result kind together under Search.',
        async run(page) {
            await fieldResults(page);
            await page.keyboard.press('Escape');
            await page.locator(H.filters).click();
            await tree(page).getByRole('button', { name: /^Looks in/ }).click();
            await values(page).getByRole('checkbox', { name: /^Operators/ }).click();
            await values(page).getByRole('button', { name: 'Close Looks in' }).click();
            await stable(page, '[data-filter-card]');
            return { x: 60, y: 45, width: 466, height: 534 };
        },
        annotate: [mark(p => tree(p).getByRole('button', { name: /^Looks in/ }), 1)],
    },
    {
        name: 'live-filters-acreage', auth: true, path: areaPath,
        alt: 'Picking a Texas operator in Filters adds the operator to the tree and shades its acreage on the map.',
        async run(page) {
            await openTree(page);
            await tree(page).getByRole('button', { name: 'Operators', exact: true }).click();
            await tree(page).locator('[data-column="operators:@name"]').click();
            const tick = values(page).getByRole('checkbox').first();
            await tick.waitFor({ timeout: 90000 });
            await tick.click();
            await closeValues(page);
            await stable(page, '[data-filter-card]');
            await noOwnWells(page);
        },
        annotate: [mark(p => tree(p).getByRole('button', { name: /^Turn Operators off/ }), 1)],
    },
    {
        name: 'live-filters-map-area', path: areaPath,
        alt: 'Location’s Map area panel holds the current map view as a fixed condition. Use the map as it is now picks the area.',
        async run(page) {
            await openTree(page);
            await tree(page).getByRole('button', { name: /^Map area/ }).click();
            await values(page).getByRole('button', { name: 'Use the map as it is now' }).waitFor();
            await stable(page, '[data-filter-values]');
            return { x: 60, y: 42, width: 855, height: 382 };
        },
        annotate: [mark(p => values(p).getByRole('button', { name: 'Use the map as it is now' }), 1, 'bottom')],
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
        alt: 'Finding depth opens the Wells TD panel. Its histogram and At least and At most boxes set the range in feet.',
        async run(page) {
            await setMidlandConditions(page);
            await tree(page).getByLabel('Find a filter').fill('depth');
            await tree(page).getByRole('button', { name: /^TD/ }).click();
            await values(page).getByLabel('How TD spreads').waitFor({ timeout: 90000 });
            await stable(page, '[data-filter-values]');
            await comparisonReady(page);
            return { x: 74, y: 66, width: 738, height: 320 };
        },
        annotate: [mark(p => values(p).getByLabel('TD, at least'), 1, 'bottom')],
    },
    {
        name: 'live-filters-highlight', path: areaPath,
        alt: 'Highlight is selected with the search for pioneer and a held map area. Public search matches are purple. The signed-out footer asks the reader to sign in to filter the map by area.',
        async run(page) {
            await fieldResults(page);
            await page.keyboard.press('Escape');
            await page.locator(H.filters).click();
            await tree(page).getByRole('button', { name: /^Map area/ }).click();
            await values(page).getByRole('button', { name: 'Use the map as it is now' }).click();
            await values(page).getByRole('button', { name: /^Close / }).click();
            await tree(page).getByRole('radio', { name: 'Highlight', exact: true }).click();
            await stable(page, '[data-filter-card]');
        },
        annotate: [mark(p => tree(p).getByRole('radio', { name: 'Highlight', exact: true }), 1)],
    },
    {
        name: 'live-acreage-controls', path: areaPath,
        alt: 'Layers lists Operator acreage and Field acreage. Each row has its own switch and Options button.',
        async run(page) {
            await ready(page);
            await page.locator(H.layers).click();
            await page.getByLabel('Filter layers').fill('acreage');
            const field = page.getByRole('button', { name: 'Field acreage options', exact: true });
            await field.waitFor();
            await parkPointer(page);
            const card = page.locator('[class*="layerCard"]').filter({has:field}).first();
            return around(await card.boundingBox(), { left: 34, top: 12, right: 30, bottom: 24 });
        },
        annotate: [mark(p => p.getByLabel('Operator acreage', {exact:true}), 1, 'left')],
    },
    {
        name: 'live-tract-box', auth: true, path: areaPath,
        alt: 'The Midland County tract lists its survey, acreage, wells, leases and permits. The Surface owner row reports whether an appraisal-district parcel was found.',
        async run(page) {
            await ready(page);
            const point = await onPage(page, [-102.049, 32.014]);
            await page.mouse.click(point.x, point.y, { button: 'right' });
            const pop = page.getByRole('dialog', { name: 'The land at this spot' });
            const land = page.getByRole('button', { name: 'Land & owners' });
            await land.or(pop).first().waitFor({ timeout: 30000 });
            if (await land.isVisible()) await land.click();
            const record = pop.getByRole('button', { name: /^(View tract|View land record)$/ });
            await record.waitFor({ timeout: 30000 });
            await stable(page, '[aria-label="The land at this spot"]');
            if (!(await record.isEnabled()) || !(await pop.getByText('Leases', { exact: true }).isVisible())) {
                throw Error('Tract details did not resolve');
            }
            const dialog = await pop.boundingBox();
            const actions = await record.locator('..').boundingBox();
            // Stop after the tract actions. A right-click on a well adds its own separate row below.
            return around({ ...dialog, height: actions.y + actions.height - dialog.y }, { left: 6, top: 6, right: 6, bottom: 0 });
        },
        annotate: [{ at: p => p.getByRole('dialog', { name: 'The land at this spot' }).getByRole('button', { name: /^(View tract|View land record)$/ }) }],
    },
    {
        name: 'live-place-curves', auth: true, path: areaPath,
        alt: 'How wells here produce shows the middle well and the band containing eight in ten wells. Well type and time on production set the comparison.',
        async run(page) {
            await ready(page);
            await page.locator(H.place).click();
            const curve = page.getByRole('region', { name: 'How wells here produce' });
            await curve.getByText('8 in 10 wells fall in the band').waitFor({ timeout: 120000 });
            await stable(page, '[aria-label="How wells here produce"]');
            return around(await curve.boundingBox(), { left: 4, top: 0, right: 4, bottom: 0 });
        },
        annotate: [{ at: p => p.getByRole('radiogroup', { name: 'How long on production' }) }],
    },
];
