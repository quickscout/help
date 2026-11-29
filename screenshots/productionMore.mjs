// Production controls opened without saving records, uploads, alerts or pages.
import { MIDLAND, ready, parkPointer, settledUi, mapIdle } from './lib.mjs';

const btn = (p, name) => p.getByRole('button', { name, exact:true }).first();
async function settle(p) { await parkPointer(p); await settledUi(p); }
async function layers(p) { await ready(p); await btn(p, 'Layers').click(); }
const mark = (name,n=1,side='bottom') => ({at:p=>btn(p,name),n,side});

export default [
    { name:'live-production-units', auth:true, path:`/maps?${MIDLAND}`, alt:'Production units on the map: 1 switches the layer on; estimated producing units are colored across the survey tracts.', run:async p=>{ await layers(p); await p.getByLabel('Filter layers').fill('Production units'); const toggle=p.getByLabel('Production units',{exact:true}); if(!await toggle.isChecked()) await toggle.check({force:true}); await mapIdle(p,20000); await settle(p); }, annotate:[{at:p=>p.getByLabel('Production units',{exact:true}),n:1,side:'left'}] },
    { name:'live-owners-search', auth:true, path:'/owners', alt:'The Owner Portal’s Search tab: 1 chooses Search; 2 searches for producing mineral properties.', run:async p=>{ await p.getByRole('tab',{name:/Search/}).waitFor({timeout:60000}); await p.getByRole('tab',{name:/Search/}).click(); await p.getByText('Search for Your Producing Mineral Properties').waitFor(); await settle(p); }, annotate:[{at:p=>p.getByRole('tab',{name:/Search/}),n:1,side:'bottom'},{at:p=>p.getByText('Search for Your Producing Mineral Properties'),n:2,side:'left'}] },
    { name:'live-owners-portal', auth:true, path:'/owners', alt:'The Owner Portal’s tabs: 1 opens your Properties; Search finds producing mineral properties to add.', run:async p=>{ const tab=p.getByRole('tab',{name:/Properties/}); await tab.waitFor({timeout:60000}); await settle(p); const b=await tab.boundingBox(); return {x:0,y:0,width:1440,height:Math.ceil(b.y+b.height+35)}; }, annotate:[{at:p=>p.getByRole('tab',{name:/Properties/}),n:1,side:'bottom'}] },
];
