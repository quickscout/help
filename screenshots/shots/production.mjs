// Production help walkthroughs. No saved workspace is read or written. Select a shot by name:
// SHOTS_MODULE=production EXPECT_COMMIT=<deployed revision> npm run shots -- live-layers
import { devices } from 'playwright';
import chrome from './chrome.mjs';
import subsurface from './subsurface.mjs';
import extras from '../productionExtras.mjs';
import more from '../productionMore.mjs';
import { H, MIDLAND, MIDLAND_BASIN, SAMPLE_API, SAMPLE_WELL, box, ready, mapIdle, onPage, parkPointer, maskPhones, around, openTables, settledUi } from '../lib.mjs';
// These recipes only open public map controls; they require no account or saved data.
const publicChrome = (from, name) => ({ ...chrome.find(s => s.name === from), name, auth: false });
const btn = (p, n) => p.getByRole('button', { name: n, exact: true }).first();
const card = p => p.locator(H.card).first();
async function settle(p) { await parkPointer(p); await settledUi(p); }
async function layers(p) { await ready(p); await btn(p, 'Layers').click(); }
async function layer(p, n) { await p.getByLabel('Filter layers', { exact: true }).fill(n); await p.getByText(n, { exact: true }).last().click(); await mapIdle(p); }
async function cardReady(p) { await card(p).waitFor({ timeout: 90000 }); await p.waitForFunction(() => !document.querySelector('[aria-label="Row detail"] [class*="keleton"]'), null, { timeout: 150000 }); await settle(p); }
async function select(p) { await ready(p); await p.keyboard.press('s'); await p.getByRole('toolbar', { name: 'Select an area' }).waitFor(); }
async function area(p) { await select(p); const a = await onPage(p, [-102.1, 32.03]), b = await onPage(p, [-102.04, 31.98]); await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(b.x, b.y, { steps: 20 }); await p.mouse.up(); await cardReady(p); }
const mark = (name, n, side = 'left') => ({ at: p => btn(p, name), n, side });
export default [
    { ...publicChrome('maps-overview-annotated', 'live-overview'),
        alt: 'The current Maps screen: 1 left rail with Filters; 2 search; 3 place; 4 Layers, Settings and Print; 5 Cross section; 6 Ask; 7 basemap and status; 8 Select, draw and zoom tools; 9 Tables; 10 3D.',
        annotate: [...chrome.find(s => s.name === 'maps-overview-annotated').annotate, { at: H.subsurface, n: 10, side: 'left' }] },
    { ...publicChrome('maps-start-drawer', 'live-start'),
        alt: 'The start drawer lets you choose which states to search, jump to a county and look up a Texas record by number after signing in.',
        run: async p => { await ready(p); await parkPointer(p); const drawer = p.locator('.mantine-Drawer-content').first(); return around(await drawer.boundingBox(), { left: 0, top: 0, right: 36, bottom: 0 }); },
        annotate: [{ at: p => p.getByText('Search looks in', { exact: true }), n: 1, side: 'right' }, { at: p => p.getByPlaceholder('Any Texas county'), n: 2, side: 'right' }] },
    { name: 'live-popup', path: `/maps?${box(-102.34, 31.86, -102.20, 31.925)}`, alt: 'A well popup: 1 identifies the operator; 2 identifies the field; 3 opens the well card. This screenshot shows a signed-out visit.',
        run: async (p) => { await ready(p); const at = await onPage(p, [-102.2549057006836, 31.88892709286806]); await p.mouse.click(at.x, at.y); const pop = p.locator('.qs-wp').first(); await pop.waitFor(); await p.waitForFunction(() => !document.querySelector('.qs-wp .qs-wp-bar'), null, { timeout: 60000 }); await settle(p); return around(await pop.boundingBox(), { left: 60, right: 60, top: 40, bottom: 50 }); },
        annotate: [{ at: '.qs-wp [data-h="operator"]', n: 1, side: 'left' }, { at: '.qs-wp [data-h="field"]', n: 2, side: 'left' }, { at: H.popupViewWell, n: 3, side: 'bottom' }] },
    { name: 'live-layers', path: `/maps?${MIDLAND}`, alt: 'Use Filter layers to find a layer in the Wells section.',
        async run(p) {
            await layers(p);
            await settle(p);
            const next = await p.getByText('Geology', { exact: true }).first().boundingBox();
            return { x: 1010, y: 0, width: 430, height: Math.floor(next.y - 6) };
        },
        annotate: [{ at: H.layers }, { at: p => p.getByLabel('Filter layers') }] },
    { name: 'live-reference-layers', path: `/maps?${MIDLAND}`, alt: 'Reference layers: Surface owners and Seismic coverage, below the other map layers.', run: async (p) => { await layers(p); await p.getByLabel('Surface owners', { exact: true }).scrollIntoViewIfNeeded(); await settle(p); return { x: 1010, y: 0, width: 430, height: 900 }; }, annotate: [{ at: p => p.getByLabel('Surface owners', { exact: true }), n: 1, side: 'left' }, { at: p => p.getByLabel('Seismic coverage', { exact: true }), n: 2, side: 'left' }] },
    { name: 'live-surface-owners', path: `/maps?${MIDLAND_BASIN}`, alt: 'Surface owners: 1 opens its options for owner blocks, smallest size and parcels.', run: async (p) => { await layers(p); await layer(p, 'Surface owners'); await btn(p, 'Surface owners options').click(); await mapIdle(p, 25000); await settle(p); }, annotate: [mark('Surface owners options', 1, 'bottom')] },
    { name: 'live-seismic', path: `/maps?${box(-104, 30, -99, 33)}`, alt: 'Seismic coverage on the production map, with the matching layer enabled in Layers.', run: async (p) => { await layers(p); await layer(p, 'Seismic coverage'); await mapIdle(p, 25000); await settle(p); }, annotate: [{ at: p => p.getByLabel('Seismic coverage', { exact: true }), n: 1, side: 'left' }] },
    { name: 'live-logs-options', path: `/maps?${MIDLAND}`, alt: 'Logs options list what the logs measured. Logged below limits the map to wells with a log reaching the depth you enter.', run: async (p) => { await layers(p); await layer(p, 'Logs'); await btn(p, 'Logs options').click(); const depth=p.getByLabel('Logged below', { exact: true }); await depth.evaluate(el => el.scrollIntoView({block:'center'})); await settle(p); const panel=p.locator('[class*="flyout"]').filter({has:depth}).first(); return around(await panel.boundingBox(), {left:38,top:24,right:48,bottom:24}); }, annotate: [{ at: p => p.getByLabel('Logged below', { exact: true }), n: 1, side: 'right' }] },
    { name: 'live-dashboard', path: '/dashboard', alt: 'Texas activity: statewide figures and the Horizontal or Vertical choice, with an introduction to Your alerts for a signed-out visitor.', run: async (p) => { await p.getByRole('heading', { name: 'Texas activity' }).waitFor(); await p.waitForTimeout(8000); await settle(p); }, annotate: [{ at: p => p.getByRole('radiogroup', { name: 'Statewide well profile' }), n: 1, side: 'bottom' }] },
    { name: 'live-ask', path: '/ask', alt: 'Ask before sign-in: the new-chat examples and the question box; Sign in to ask begins sign-in.', run: async (p) => { await p.getByText('What do you want to know?', { exact: true }).waitFor(); await settle(p); }, annotate: [{ at: p => p.getByRole('textbox', { name: 'Your question' }), n: 1, side: 'top' }] },
    { name: 'live-phone', path: `/maps?${SAMPLE_WELL}`, device: devices['iPhone 13'], viewport: { width: 390, height: 844 }, alt: 'Maps on a phone: the map fills the screen above the search-or-ask box and Layers and Account controls.', run: async (p) => { await p.locator('canvas.mapboxgl-canvas').waitFor(); await p.waitForTimeout(12000); }, annotate: [{ at: p => p.locator('input,textarea').first(), n: 1, side: 'top' }] },
    { name: 'live-selection-tools', path: `/maps?${MIDLAND}`, alt: '1: Select offers Box, Shape, Wells, Survey and Owner blocks; choose a mode before drawing or picking.', run: async (p) => { await select(p); await settle(p); return around(await p.getByRole('group', { name: 'Select by' }).boundingBox(), { left: 25, top: 35, right: 25, bottom: 25 }); }, annotate: [{ at: p => p.getByRole('group', { name: 'Select by' }), n: 1, side: 'top' }] },
    {
        name: 'live-well-card', auth: true, path: `/maps?${SAMPLE_WELL}&api=${SAMPLE_API}`,
        alt: 'Well card with operator, field, API number and record actions.',
        async run(p) {
            await ready(p);
            const bar = p.getByRole('button', { name: 'Close the card', exact: true }).locator('..');
            const head = bar.locator('xpath=following-sibling::*[1]');
            await head.getByRole('button', { name: 'Zoom to', exact: true }).waitFor();
            await settle(p);
            const top = await bar.boundingBox();
            const bottom = await head.boundingBox();
            return around({ ...top, height: bottom.y + bottom.height - top.y }, { top: 0, left: 0, right: 0, bottom: 0 });
        },
        annotate: [{ at: p => btn(p, 'Zoom to') }],
    },
    { name: 'live-area', auth: true, path: `/maps?${MIDLAND}`, steps: [
            { name: 'live-area-card', alt: 'The Selected area card: its narrowing, record actions and production totals beside the selected map area.', run: area, annotate: [{ at: p => card(p).getByRole('button', { name: 'Export', exact: true }), n: 1, side: 'bottom' }] },
            { name: 'live-area-export', alt: 'The selected area Export card: 1 opens the report; the rows below offer data and map files.', run: async (p) => { await card(p).getByRole('button', { name: 'Export', exact: true }).click(); await p.getByRole('dialog', { name: 'Export', exact: true }).last().waitFor(); await settle(p); }, annotate: [mark('Open report', 1, 'bottom')] },
            { name: 'live-area-report', alt: 'The selected area report: the first landscape sheet and the Print or save as PDF control above it.', run: async (p) => { await btn(p, 'Open report').click(); await p.getByRole('button', { name: 'Print or save as PDF', exact: true }).waitFor({ timeout: 180000 }); await p.waitForTimeout(8000); await settle(p); }, annotate: [mark('Print or save as PDF', 1, 'bottom')] },
        ] },
    { name: 'live-area-details', auth: true, path: `/maps?${MIDLAND}`, steps: [
            { name: 'live-area-narrow', alt: 'Narrow the selection: 1 chooses Both, Horizontal or Vertical; the other choices have counts for this area.', run: async p => { await area(p); await card(p).getByRole('button', { name: /^Narrow/ }).first().click(); await p.getByRole('dialog', { name: 'Narrow the selection' }).waitFor(); await p.waitForFunction(() => !/Counting the area’s wells/.test(document.body.innerText), null, { timeout: 120000 }); await settle(p); }, annotate: [{ at: '[role="dialog"][aria-label="Narrow the selection"] [role="radiogroup"][aria-label="Wellbore"]', n: 1, side: 'left' }] },
            { name: 'live-area-tag', alt: '1: The selected area’s tag remains on the map after its card closes. Open returns to the card.', run: async p => { await p.keyboard.press('Escape'); await card(p).getByRole('button', { name: /^Close/ }).first().click(); await p.locator('button[title="Open the selected area’s card"]').waitFor(); await settle(p); }, annotate: [{ at: p => p.locator('button[title="Open the selected area’s card"]').locator('..'), n: 1, side: 'top' }] },
            { name: 'live-area-tab', alt: 'The Selected area tab lists the area’s wells. 1 opens View, where Rows switches to leases and other record types.', run: async p => { await p.locator('button[title="Open the selected area’s card"]').click(); await cardReady(p); await card(p).getByRole('button', { name: 'Table', exact: true }).click(); await card(p).getByRole('button', { name: /^Close/ }).first().click(); await btn(p, 'Full screen').click(); await settle(p); return { x:72, y:0, width:1368, height:520 }; }, annotate: [mark('View settings', 1, 'top')] },
        ] },
    { name: 'live-3d-area', auth: true, path: `/maps?${SAMPLE_WELL}`, alt: 'A formation structure beneath the area, with the 3D controls and Back to map.', run: async (p) => { await ready(p); await btn(p, '3D').click(); await p.getByText('Back to map', { exact: false }).first().waitFor({ timeout: 150000 }); await p.waitForTimeout(20000); await p.waitForFunction(() => !/Reading logs/.test(document.body.innerText), null, { timeout: 120000 }); await settle(p); }, annotate: [{ at: p => p.getByRole('button', { name: /Back to map/ }).first(), n: 1, side: 'right' }] },
    { name: 'live-3d-lease', auth: true, path: `/maps?lease_no=55260&district_name=08&state_id=42&${box(-102.3, 31.8, -102.0, 32.0)}`, alt: 'A lease in 3D: the wells list names each path; Overview, Top, Side and Gun barrel change the view.', run: async (p) => { await ready(p); await cardReady(p); await card(p).getByRole('button', { name: '3D', exact: true }).click(); await btn(p, 'Gun barrel').waitFor({ timeout: 150000 }); await p.waitForTimeout(10000); await settle(p); }, annotate: [{ at: p => btn(p, 'Gun barrel') }] },
    { name: 'live-alert-form', auth: true, path: '/alerts', alt: 'New alert beside its map: 1 chooses what to watch; 2 chooses where or who; 3 chooses delivery. The phone number is an example; nothing has been saved.', run: async (p) => { await p.setViewportSize({width:1440,height:1100}); await btn(p, 'New alert').waitFor({ timeout: 90000 }); await btn(p, 'New alert').click(); await p.waitForTimeout(4000); await maskPhones(p); await settle(p); }, annotate: [{ at: p => p.getByText('What do you want to hear about?', { exact: true }), n: 1, side: 'right' }, { at: p => p.getByText('Where, or who?', { exact: true }), n: 2, side: 'right' }, { at: p => p.getByText('How should we tell you?', { exact: true }), n: 3, side: 'right' }] },
    // Signed-in production walkthroughs; the capture runner blocks saved workspace changes.
    { name: 'live-tables', auth: true, path: `/maps?${MIDLAND}`, steps: [
            { name: 'live-data-panel', alt: 'Data tables: 1 opens more tables; 2 opens the current table’s Filters.', run: async (p) => { await ready(p); await openTables(p); await settle(p); }, annotate: [mark('More tables', 1, 'right'), { at: p => p.locator('#maps-data-panel').getByRole('button', { name: /^Filters/ }).first(), n: 2, side: 'bottom' }] },
            { name: 'live-data-toolbar', alt: 'The table toolbar has Filters, Sort, View, Charts and Export.', run: async (p) => { await settle(p); const pane=await p.locator('#maps-data-panel').boundingBox(); return { x: Math.floor(pane.x), y: 0, width: Math.floor(1440-pane.x), height: 230 }; }, annotate: [{ at: p => btn(p, 'View settings') }] },
            { name: 'live-data-scope', alt: 'Table lists at the foot of the table chooses In view or All for the list.', run: async p => {
                const scope = p.getByRole('radiogroup', {name:'Table lists'}); await scope.waitFor(); await settle(p);
                return around(await scope.boundingBox(), {left:190, top:105, right:275, bottom:22});
            }, annotate: [{ at: p => p.getByRole('radiogroup', {name:'Table lists'}), n:1, side:'top' }] },
        ] },
    { name: 'live-lease', auth: true, path: `/maps?lease_no=55260&district_name=08&state_id=42&${MIDLAND}`, steps: [
            { name: 'live-lease-card', alt: 'A lease card with 3D and Compare offsets marked. Compare offsets compares nearby leases in the same field.', run: async (p) => { await ready(p); await cardReady(p); }, annotate: [{ at: p => card(p).getByRole('button', { name: '3D', exact: true }) }, { at: p => card(p).getByRole('button', { name: 'Compare offsets', exact: true }) }] },
            { name: 'live-totals', alt: 'Expanded Totals: 1 restores the card after reading oil and gas components and annual figures.', run: async (p) => { await btn(p, 'Expand Totals').click(); await settle(p); return {x:30,y:25,width:1380,height:360}; }, annotate: [mark('Restore Totals', 1, 'bottom')] },
            { name: 'live-compare-offsets', alt: 'Months on production compares the lease and its offsets at 3, 6, 9, 12, 18 and 24 months.', run: async (p) => { await btn(p, 'Restore Totals').click(); await card(p).getByRole('button', { name: 'Compare offsets', exact: true }).click(); await p.getByRole('button', { name: /^Months on production/i }).waitFor({ timeout: 120000 }); await card(p).getByRole('button', { name: /^Close/ }).first().click(); await btn(p, 'Full screen').click(); await p.getByRole('button', { name: /^Months on production/i }).scrollIntoViewIfNeeded(); await settle(p); }, annotate: [{ at: p => p.getByRole('button', { name: /^Months on production/i }) }] },
        ] },
    { name: 'live-production-panel', auth: true, path: `/maps?${MIDLAND}`, alt: 'Production in view: 1 locks this area while you pan elsewhere.', run: async (p) => { await ready(p); await p.locator(H.place).click(); await btn(p, 'All production in view').click(); await btn(p, 'Lock to this area').waitFor({ timeout: 90000 }); await p.waitForTimeout(8000); await settle(p); }, annotate: [mark('Lock to this area', 1, 'bottom')] },
    { ...subsurface.find(s => s.name === 'maps-xsection-panel'), name: 'live-cross-section' },
    ...extras,
    ...more,
];
