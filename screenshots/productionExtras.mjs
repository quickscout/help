// Read-only production captures reused from the established walkthroughs.
import cards from './shots/cards.mjs';
import subsurface from './shots/subsurface.mjs';
import { H, MIDLAND, around, SAMPLE_OPERATOR, ready, parkPointer, settledUi, openTables, openTab, rowsSteady } from './lib.mjs';

const button = (p, name) => p.getByRole('button', { name, exact: true }).first();
const card = p => p.locator(`${H.card}:visible`).first();
const mark = (name, n = 1) => ({ at: p => button(p, name), n, side: 'bottom' });
async function settled(p) { await parkPointer(p); await settledUi(p); }
async function record(p) { await ready(p); await card(p).waitFor({ timeout: 90000 }); await settled(p); }
function reuse(source, oldName, name, annotate) {
    const shot = source.find(s => s.name === oldName);
    if (!shot || shot.after || (shot.allowWrites && !String(shot.allowWrites).includes('tops'))) throw new Error(`Not a read-only recipe: ${oldName}`);
    const wrap = step => ({ ...step, name: step.name === oldName ? name : `live-${step.name}`, annotate: annotate ?? step.annotate, run: async p => { const clip = await step.run(p); if (oldName.includes('hover')) await settledUi(p); else await settled(p); return clip; } });
    return shot.steps ? { ...shot, name, steps: shot.steps.map(wrap) } : wrap(shot);
}

export default [
    {
        name: 'live-style-wells', path: '/maps?' + MIDLAND,
        alt: 'The Wells panel has the Laterals choices and Edit labels.',
        async run(page) {
            await ready(page);
            await button(page, 'Layers').click();
            await button(page, 'Wells options').click();
            const labels = button(page, 'Edit labels…');
            await labels.waitFor();
            await settled(page);
            const panel = page.locator('[class*="flyout"]').filter({ has: labels }).first();
            const laterals = await panel.getByText('Laterals', { exact: true }).boundingBox();
            const last = await panel.getByText('Well numbers', { exact: true }).boundingBox();
            return around({ ...await panel.boundingBox(), y: laterals.y, height: last.y + last.height - laterals.y },
                { left: 0, top: 12, right: 0, bottom: 12 });
        },
        annotate: [{ at: p => button(p, 'Edit labels…') }],
    },
    reuse(subsurface, 'open-a-log', 'live-open-a-log'),
    reuse(subsurface, 'maps-logs-tool-menu', 'live-log-tools'),
    reuse(subsurface, 'maps-logs-petrophysics', 'live-log-petrophysics'),
    reuse(subsurface, 'maps-tops-layer', 'live-tops-layer'),
    reuse(cards, 'card-back-link', 'live-card-back-link'),
    reuse(cards, 'row-card', 'live-row-card', [{ at: p => card(p).getByRole('button', { name: 'Blocks on this card' }), n: 1, side: 'top' }]),
    reuse(cards, 'data-export', 'live-export-wells', [mark('Export')]),
    reuse(cards, 'data-export-leases', 'live-export-leases', [mark('Export')]),
    { ...reuse(cards, 'data-selection', 'live-export-selection', [mark('Export CSV')]), alt: 'Three leases selected: 1 exports their CSV; More actions holds the remaining selection actions.' },
    reuse(cards, 'compare-wells', 'live-compare-wells'),
    reuse(cards, 'operators-table', 'live-operators-table', [{ at: p => p.getByRole('tab', { name: /^Operators/ }), n: 1, side: 'bottom' }]),
    reuse(cards, 'operator-card', 'live-operator-card', [{ at: p => card(p).getByRole('button', { name: 'Show wells', exact: true }), n: 1, side: 'bottom' }]),
    reuse(cards, 'fields-table', 'live-fields-table', [{ at: p => p.getByRole('tab', { name: /^Fields/ }), n: 1, side: 'bottom' }]),
    reuse(cards, 'fields-hover', 'live-fields-hover', [{ at: p => p.getByText('PARKS (CONSOLIDATED)', { exact: true }).first(), n: 1, side: 'left' }]),
    reuse(cards, 'field-card', 'live-field-card', [{ at: p => card(p).getByRole('button', { name: 'Show leases', exact: true }), n: 1, side: 'bottom' }]),
    {
        name: 'live-record', auth: true, path: `/maps?${MIDLAND}&operator_no=${SAMPLE_OPERATOR}`, steps: [
            { name: 'live-record-tab', alt: 'An operator’s Record tab: its wells, with Table lists and Map shows controls that belong to this record.', run: async p => { await record(p); await card(p).getByRole('button', { name: 'Show wells', exact: true }).click(); await rowsSteady(p); await card(p).getByRole('button', { name: /^Close/ }).first().click(); await button(p, 'Full screen').click(); await settled(p); return { x: 72, y: 0, width: 1368, height: 500 }; }, annotate: [{ at: '[aria-label="Map shows"]', n: 1, side: 'bottom' }] },
            { name: 'live-record-export', alt: 'Export from an operator’s Record tab: the same formats as Wells, for this record’s rows.', run: async p => { await p.locator(H.exportButton).click(); await settled(p); return { x: 72, y: 0, width: 1368, height: 600 }; }, annotate: [{ at: H.exportButton, n: 1, side: 'left' }] },
        ],
    },
    {
        name: 'live-find-a-record-4', auth: true, path: `/maps?${MIDLAND}`, alt: 'A lease opened from the search panel: its record card, with production and record actions.',
        run: async p => { await ready(p); const q=p.getByRole('combobox', { name: 'Search the map' }); await q.click(); await q.fill('kiker'); const lease=p.locator('[role="group"][aria-label="Leases"] [role="option"]').first(); await lease.waitFor({timeout:120000}); await lease.click(); await card(p).waitFor(); await settled(p); },
        annotate: [{ at: p => card(p).getByRole('button', { name: 'Zoom to', exact: true }) }],
    },
    {
        name: 'live-table-hover', auth: true, path: `/maps?${MIDLAND}`, alt: 'A lease row points to its location on the map; the table and map keep the same selection.',
        run: async p => { await ready(p); await openTables(p); await openTab(p, 'Leases'); await p.getByRole('radiogroup',{name:'Table lists',exact:true}).getByRole('radio',{name:'In view',exact:true}).click(); await rowsSteady(p); await p.locator('[class*="data-table_row__"]').first().hover(); await p.waitForTimeout(8000); await settledUi(p); },
        annotate: [{ at: p => p.locator('#maps-data-panel').getByText("FEE 'BP'", { exact: true }).first(), n: 1, side: 'left' }],
    },
];
