import { H, MIDLAND, around, mapIdle, onPage, parkPointer, ready, settledUi, withMap } from '../lib.mjs';

// Search for one public layer so only that layer's row and key enter the frame.
function wellLayer(name, layer, alt, mark) {
    return {
        name, auth: true, path: '/maps?' + MIDLAND, alt,
        async run(page) {
            await ready(page);
            await page.locator(H.layers).click();
            await page.getByLabel('Filter layers', { exact: true }).fill(layer);
            const options = page.getByRole('button', { name: layer + ' options', exact: true });
            if (!(await options.isVisible())) await page.getByText(layer, { exact: true }).click();
            await options.click();
            const flyout = page.getByRole('button', { name: 'Close ' + layer + ' options' }).locator('../..');
            await mark(flyout).waitFor();
            await parkPointer(page);
            await mapIdle(page);
            await page.evaluate(() => document.fonts.ready);
            const key = await flyout.boundingBox(), row = await options.locator('../..').boundingBox();
            return around({
                x: key.x, y: Math.min(key.y, row.y),
                width: row.x + row.width - key.x,
                height: Math.max(key.y + key.height, row.y + row.height) - Math.min(key.y, row.y),
            }, { left: 8, top: 4, right: 8, bottom: 6 });
        },
        annotate: [{ at: page => mark(page.getByRole('button', { name: 'Close ' + layer + ' options' }).locator('../..')) }],
    };
}

export default [
    wellLayer('live-spike-key', 'Production spikes',
        'Production spikes options show the marks for oil, gas and both, and the dot sizes for added monthly production.',
        panel => panel.getByText('Both', { exact: true })),
    wellLayer('live-injection-options', 'Injection wells',
        'Injection wells options show the What it does colors, Volume and Same size, and the Names switch.',
        panel => panel.getByRole('button', { name: /^Colour injection wells by/ })),
    wellLayer('live-duc-key', 'DUCs',
        'The DUCs key distinguishes a solid mark for a well filed as uncompleted from a ring where a completion may still be filed.',
        panel => panel.getByText('Not completed, as filed.', { exact: true })),
    wellLayer('live-active-tracts', 'Active tracts',
        'Active tracts is in Wells. Its options let you choose the color of the tracts under producing wells.',
        panel => panel.getByRole('radiogroup', { name: 'Active tracts colour' })),
    {
        name: 'live-injection-record', path: '/maps?' + MIDLAND, auth: true,
        alt: 'A Texas injection well popup shows its last filed month, water and gas volumes, and reported rate and pressure alongside the permit.',
        async run(page) {
            await ready(page);
            await page.locator(H.layers).click();
            await page.getByLabel('Filter layers', { exact: true }).fill('Injection wells');
            const toggle = page.getByLabel('Injection wells', { exact: true });
            if (!await toggle.isChecked()) await page.getByText('Injection wells', { exact: true }).click();
            await page.locator(H.layers).click();
            await mapIdle(page);
            const ll = await withMap(page, map => {
                const features = map.queryRenderedFeatures({ layers: ['uic-wells-points'] });
                const box = map.getContainer().getBoundingClientRect();
                return features.find(f => {
                    const p = map.project(f.geometry.coordinates);
                    return p.x > box.width * .35 && p.x < box.width * .65 && p.y > box.height * .35 && p.y < box.height * .65;
                })?.geometry.coordinates;
            });
            if (!ll) throw Error('No injection well in the middle of the map');
            const point = await onPage(page, ll);
            await page.mouse.click(point.x, point.y);
            const popup = page.locator('.mapboxgl-popup-content').filter({ has: page.getByRole('table', { name: 'What it has injected' }) });
            await popup.getByText(/filed through/i).first().waitFor({ timeout: 45000 });
            await settledUi(page, '.mapboxgl-popup-content', 45000);
            await parkPointer(page);
            return around(await popup.boundingBox(), { left: 4, top: 4, right: 4, bottom: 4 });
        },
        annotate: [{ at: page => page.getByText('Authorized vs reported', { exact: true }) }],
    },
    {
        name: 'live-import-list', path: '/maps?' + MIDLAND, auth: true,
        alt: 'Import accepts files or a pasted list of API numbers. The Import button below the list starts the lookup.',
        async run(page) {
            await ready(page);
            await page.locator('[data-help="nav.import"]').click();
            const box = page.getByRole('textbox', { name: 'API numbers to import' });
            await box.fill('42-329-41234\n42-317-40219');
            await parkPointer(page);
            await settledUi(page, '[aria-label="API numbers to import"]');
            const drop = await page.getByText('Drop files here', { exact: true }).locator('..').boundingBox();
            const paste = await box.locator('..').boundingBox();
            return around({ x: paste.x, y: drop.y, width: paste.width, height: paste.y + paste.height - drop.y },
                { left: 6, top: 6, right: 6, bottom: 5 });
        },
        annotate: [{ at: page => page.getByRole('textbox', { name: 'API numbers to import' }) }],
    },
];
