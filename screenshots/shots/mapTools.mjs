// Read-only production examples. Frame the controls people use, without the account or its records.
import { H, MIDLAND, around, box, mapIdle, openTables, noOwnWells, onPage, parkPointer, ready, settledUi, withMap } from '../lib.mjs';

const path = '/maps?' + MIDLAND;
const button = (page, name) => page.getByRole('button', { name, exact: true });
const frame = async (page, target, pad = 12) => {
    await target.waitFor();
    await parkPointer(page);
    await settledUi(page, 'body', 60000);
    const clip = around(await target.boundingBox(), { top: pad, right: pad, bottom: pad, left: pad }, page.viewportSize());
    await noOwnWells(page, clip);
    return clip;
};
const settings = page => page.locator('[class*="settingsCard"]').filter({ has: page.locator('#settings-page') }).last();
const menu = page => page.getByRole('menu').filter({ hasText: 'Copy API number' });
const county = page => page.getByRole('dialog', { name: /its oil and gas over the years/ });
const mini = page => page.getByRole('dialog', { name: 'Mini map', exact: true });
const place = page => page.getByRole('dialog', { name: 'This view', exact: true });
const chart = page => page.getByRole('button', { name: /^Chart: / });

export default [
    {
        name: 'live-map-settings', path, steps: [
            {
                name: 'live-settings',
                alt: 'Appearance in Settings with the color theme, accent, sidebar and well label controls.',
                async run(page) {
                    await ready(page);
                    await page.locator(H.settings).click();
                    return frame(page, settings(page));
                },
                annotate: [{ at: p => p.getByRole('radiogroup', { name: 'Accent color' }) }],
            },
            {
                name: 'live-place-settings',
                alt: 'Place control settings let you choose units and switch between Mini map and Trend.',
                async run(page) {
                    await page.locator('#settings-tab-place').click();
                    return frame(page, settings(page));
                },
                annotate: [{ at: p => p.getByRole('radiogroup', { name: /place control.s picture/i }) }],
            },
            {
                name: 'live-status-options',
                alt: 'Status bar options include County and Legal description under the cursor.',
                async run(page) {
                    await page.locator('#settings-tab-status').click();
                    return frame(page, settings(page));
                },
                annotate: [{ at: p => settings(p).getByText('Legal description', { exact: true }) }],
            },
            {
                name: 'live-label-presets',
                alt: 'The Well production preset in Edit labels, with fields around the well symbol.',
                async run(page) {
                    await page.locator('#settings-tab-appearance').click();
                    await page.getByText('Colour, size and labels', { exact: true }).click();
                    await page.getByRole('button', { name: /^Edit labels/ }).click();
                    const editor = page.getByRole('dialog').filter({ has: button(page, 'Apply to map') }).last();
                    await editor.getByRole('button', { name: /^Well production/ }).click();
                    await editor.getByRole('button', { name: /^Well production/, pressed: true }).waitFor();
                    return frame(page, editor);
                },
                annotate: [{ at: p => button(p, 'Apply to map') }],
            },
        ],
    },
    {
        name: 'live-lease-export-buttons', path: path + '&lease_no=55260&district_name=08&state_id=42', auth: true,
        alt: 'The Production and Wells buttons at the foot of Lease record.',
        async run(page) {
            await ready(page);
            const production = page.getByRole('button', { name: 'Export production', exact: true });
            await production.evaluate(el => el.scrollIntoView({ block: 'center' }));
            await parkPointer(page);
            await settledUi(page, '[data-block="record"]', 60000);
            const row = await production.boundingBox();
            const block = await page.locator('[data-block="record"]').filter({ has: production }).boundingBox();
            return around({ ...row, x: block.x, width: block.width }, { left: 0, top: 6, right: 0, bottom: 6 });
        },
        annotate: [{ at: p => button(p, 'Export production') }],
    },
    {
        name: 'live-mini-map', path,
        alt: 'The larger mini map shows Texas counties. All states lets you switch states.',
        async run(page) {
            await ready(page);
            await button(page, 'Mini map').click();
            await mini(page).getByRole('img').waitFor();
            const clip = await frame(page, mini(page));
            return { ...clip, y: 0, height: clip.y + clip.height };
        },
        annotate: [{ at: p => mini(p).getByText('All states', { exact: true }) }],
    },
    {
        name: 'live-well-menu', path: '/maps?' + box(-102.34, 31.86, -102.20, 31.925),
        alt: 'Right-click a Texas well for View well, Land & owners and Copy API number.',
        async run(page) {
            await ready(page);
            await mapIdle(page);
            const at = await onPage(page, [-102.2549057006836, 31.88892709286806]);
            await page.mouse.click(at.x, at.y, { button: 'right' });
            const stack = page.getByRole('menuitem', { name: /GWENDOLYN #2310D/ });
            await stack.or(menu(page)).first().waitFor();
            if (await stack.isVisible()) await stack.click();
            return frame(page, menu(page), 24);
        },
        annotate: [{ at: p => menu(p).getByText('Copy API number', { exact: true }) }],
    },
    {
        name: 'live-place-history', path, auth: true,
        alt: 'Monthly production in Midland County grouped by when wells started producing. Newer wells are at the top.',
        async run(page) {
            await ready(page);
            await page.locator(H.place).click();
            await place(page).getByLabel('Years the wells came on, newest first').waitFor({ timeout: 90000 });
            const clip = await frame(page, place(page));
            return { ...clip, y: 0, height: clip.height + clip.y };
        },
        annotate: [{ at: p => place(p).getByText('All production in view', { exact: true }) }],
    },
    {
        name: 'live-print-map', path: '/maps?' + box(-102.18, 31.98, -102.14, 32.015), auth: true,
        alt: 'Print map with the sheet preview and Send between Export PDF and Print.',
        async run(page) {
            await ready(page);
            await noOwnWells(page);
            await button(page, 'Print map').click();
            await button(page, 'Send').waitFor();
            await page.getByText('Loading map…', { exact: true }).waitFor({ state: 'hidden', timeout: 120000 });
            await parkPointer(page);
            await settledUi(page, 'body', 60000);
            const header = button(page, 'Close Print map').locator('..');
            return around(await header.locator('..').boundingBox(), { left: 0, top: 0, bottom: 0, right: 0 });
        },
        annotate: [{ at: p => button(p, 'Send') }],
    },
    {
        name: 'live-county-popup', path, auth: true, viewport: { width: 1024, height: 750 },
        alt: 'The county popup shows oil and gas by month, with View county, Zoom to and Add filter.',
        async run(page) {
            await ready(page);
            await withMap(page, map => { map.jumpTo({ center: [-102.05, 31.91], zoom: 8.75 }); });
            await mapIdle(page);
            const at = await onPage(page, [-102.05, 31.91]);
            await page.mouse.click(at.x, at.y);
            await county(page).getByRole('img').waitFor({ timeout: 60000 });
            return frame(page, county(page), 40);
        },
        annotate: [{ at: p => county(p).getByText('Add filter', { exact: true }) }],
    },
    {
        name: 'live-table-options', path, auth: true, steps: [
            {
                name: 'live-column-picker',
                alt: 'View lets you find a column, tick a group or see how many rows have a value.',
                async run(page) {
                    await ready(page);
                    await openTables(page);
                    await page.locator('#maps-data-panel button[data-slot="view"]').click();
                    const view = page.locator('[aria-label="View settings"]').filter({ has: page.getByLabel('Find a column') });
                    return frame(page, view);
                },
                annotate: [{ at: p => p.getByLabel('Find a column') }],
            },
            {
                name: 'live-chart',
                alt: 'The Charts button opens a chart above the Wells rows. Use the menu above the chart to change the question.',
                async run(page) {
                    await page.keyboard.press('Escape');
                    await page.locator('button[data-slot="charts"]').click();
                    await chart(page).waitFor();
                    const panel = page.locator('#maps-data-panel');
                    const clip = await frame(page, panel, 0);
                    const section = await panel.locator('section[aria-label="Analysis"]').boundingBox();
                    return { ...clip, height: Math.min(clip.height, Math.ceil(section.y + section.height - clip.y + 88)) };
                },
                annotate: [{ at: 'button[data-slot="charts"]' }, { at: chart }],
            },
        ],
    },
];
