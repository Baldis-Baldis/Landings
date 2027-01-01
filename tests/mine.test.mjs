// Own airfields (a landing, a favourite, "want to visit") are always on the map, also from countries that are not
// selected. Runs the real pieces of app.js with stub markers and a fake network.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(join(root, f), 'utf8').replace(/\r\n/g, '\n');
const app = read('app.js'), page = read('index.html');
const cut = (from, to) => {
  const a = app.indexOf(from), b = app.indexOf(to, a);
  assert.ok(a >= 0 && b > a, `slice ${from}`);
  return app.slice(a, b);
};
const CODE = [
  cut('function hasOwnData(a)', 'function refreshTotal()'),
  cut('function clearPeek(){', '// "Show all airfields: <country>"'),
  cut('function dropMarker(code){', '// after the home country changes'),
  cut('// A marker belongs on the map:', '// one file per country:'),
  cut('function matchesFilter(a,mode){', '// The list draws in chunks'),
  cut('function landingsElsewhere(data){', 'function countLabels('),
].join('\n');
const plain = x => JSON.parse(JSON.stringify(x));
const ticks = async () => { for (let i = 0; i < 12; i++) await new Promise(r => setTimeout(r, 0)); };

const FILES = {
  CZ: [{ code: 'LKLB', cc: 'CZ' }, { code: 'LKPR', cc: 'CZ' }],
  FR: [{ code: 'LFPG', cc: 'FR' }, { code: 'LFOE', cc: 'FR' }, { code: 'FR-0009', cc: 'FR', closed: '2027-03-02' }],
  AT: [{ code: 'LOWW', cc: 'AT' }, { code: 'LOWI', cc: 'AT' }],
  SK: [{ code: 'CZ-0052', cc: 'SK' }, { code: 'LZIB', cc: 'SK' }],
};

function world({ visited = {}, flags = {}, custom = {}, selCC = ['CZ'], stored = {}, down = [], files = FILES } = {}) {
  const store = new Map(Object.entries(stored)), timers = [];
  const ctx = {
    visited, flags, custom, selCC, photos: {}, ccData: { CZ: files.CZ }, CCS: Object.keys(files), ccIndex: null,
    markers: {}, peek: null, routeAdd: null, sheetA: null, cluster: null, flat: null, open: null, asked: [], down: new Set(down), renders: 0,
    grouped: new Set(), f: { value: 'all' }, navigator: { onLine: true }, document: { activeElement: null }, t: k => k, status() {},
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) },
    setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; }, clearTimeout: id => { if (timers[id - 1]) timers[id - 1].fn = null; },
    cardSheet: { isOpen: () => false, close() {} }, renderGroupNote() {}, refreshClusters() {}, style() {}, countLabels() { ctx.counted = (ctx.counted || 0) + 1; },
    kind: () => 'icao', clustered: a => !!a.cc, watchPeek() {}, openCard: a => { ctx.open = a.code; }, showOnMap: a => { ctx.shown = a.code; },
  };
  ctx.map = { removeLayer(m) { m._map = null; }, setView() {} };
  ctx.layer = { hasLayer: m => ctx.grouped.has(m), addLayer: m => { ctx.grouped.add(m); }, removeLayer: m => { ctx.grouped.delete(m); } };
  ctx.cluster = ctx.layer;
  ctx.ccLayer = () => ctx.layer;
  ctx.addAll = (g, ms) => ms.forEach(m => g.addLayer(m));
  ctx.removeAll = (g, ms) => ms.forEach(m => g.removeLayer(m));
  ctx.newMarker = a => ({ _code: a.code, _hidden: false, _map: null, addTo(m) { this._map = m; return this; } });
  ctx.addMarker = (a, batch) => {
    const m = ctx.newMarker(a); m._mine = !ctx.selCC.includes(a.cc); ctx.markers[a.code] = m;
    if (batch) batch.push(m); else ctx.layer.addLayer(m);
  };
  ctx.isCardOpen = a => ctx.open === a.code;
  ctx.loadCCIndex = async () => {
    ctx.asked.push('index');
    if (ctx.down.has('index')) throw new Error('down');
    ctx.ccIndex = { exceptions: { 'CZ-0052': 'SK' } };
  };
  ctx.loadCountry = async c => {
    ctx.asked.push(c);
    if (ctx.gate) await ctx.gate;
    if (ctx.down.has(c)) throw new Error('down');
    ctx.ccData[c] = files[c];
  };
  ctx.render = () => { ctx.renders++; vm.runInContext('scheduleMine()', ctx); };
  vm.createContext(ctx);
  vm.runInContext(read('countries.js'), ctx);
  vm.runInContext(`CCS=${JSON.stringify(Object.keys(files))};${CODE}`, ctx);
  const run = code => vm.runInContext(code, ctx);
  return {
    ctx, run, store, timers,
    // one check, as after the 50 ms delay
    check: async () => { run('syncMine()'); await ticks(); run('syncMine()'); await ticks(); },
    onMap: () => Object.keys(ctx.markers).sort(),
    shown: () => plain(run('allData().map(a=>a.code)')),
    elsewhere: () => run('landingsElsewhere(allData())'),
  };
}

test('the country of every airfield comes from its code with the exceptions of index.json', () => {
  const ctx = vm.createContext({});
  vm.runInContext(read('countries.js'), ctx);
  const idx = JSON.parse(read('data/countries/index.json'));
  ctx.ex = idx.exceptions;
  let n = 0;
  for (const c of Object.keys(idx.countries)) {
    for (const a of JSON.parse(read(`data/countries/${c}.json`)).airports) {
      n++;
      assert.equal(vm.runInContext(`countryOfCode(${JSON.stringify(a.code)},ex)`, ctx), c, a.code);
    }
  }
  assert.ok(n > 6000);
});

test('landings, favourites and "want to visit" of other countries are on the map, nothing else of them', async () => {
  const w = world({ visited: { LKLB: {}, LFOE: {} }, flags: { LOWW: { want: true }, 'FR-0009': { fav: true }, LFPG: {} } });
  await w.check();
  assert.deepEqual(w.onMap(), ['FR-0009', 'LFOE', 'LKLB', 'LKPR', 'LOWW'], 'a closed own airfield too, no LFPG, no LOWI');
  assert.deepEqual(w.shown(), ['LKLB', 'LKPR', 'LOWW', 'LFOE', 'FR-0009'], 'own ones last, by country');
  assert.deepEqual(plain(w.ctx.selCC), ['CZ'], 'the selection does not change');
  assert.deepEqual(w.ctx.asked.slice().sort(), ['AT', 'FR', 'index'], 'only the countries with own airfields');
  assert.equal(w.elsewhere(), 0);
  // they live in the same layer as the others, so the grouping setting applies to them
  assert.ok(w.onMap().filter(c => c !== 'LKLB' && c !== 'LKPR').every(c => w.ctx.grouped.has(w.ctx.markers[c])));
});

test('a photo or a review alone does not bring an airfield of another country', async () => {
  const w = world();
  w.ctx.photos.LFPG = { pics: [{}] }; w.run('myReviews={LFPG:{}}');
  await w.check();
  assert.deepEqual(w.ctx.asked, []);
  assert.deepEqual(w.onMap(), ['LKLB', 'LKPR']);
});

test('whoever has airfields only in the selected countries or custom strips downloads nothing', async () => {
  const w = world({ visited: { LKLB: {}, CTEST1: {} }, custom: { CTEST1: { code: 'CTEST1', custom: true } } });
  await w.check();
  assert.deepEqual(w.ctx.asked, []);
});

test('a code with the prefix of a selected country can lie elsewhere: index.json is read first', async () => {
  const w = world({ visited: { 'CZ-0052': {} } });
  await w.check();
  assert.deepEqual(w.ctx.asked, ['index', 'SK']);
  assert.deepEqual(w.onMap(), ['CZ-0052', 'LKLB', 'LKPR']);
});

test('the selected countries load first', async () => {
  const w = world({ visited: { LFOE: {} } });
  w.run('applying=1');
  await w.check();
  assert.deepEqual(w.ctx.asked, []);
  w.run('applying=0');
  await w.check();
  assert.ok(w.onMap().includes('LFOE'));
  assert.match(app, /applying\+\+;\n    const res=await Promise\.allSettled\(need\.map\(loadCountry\)\);\n    applying--;/);
});

test('one failed country does not stop the others, is not asked for again at once, and comes after a retry', async () => {
  const w = world({ visited: { LFOE: {}, LOWW: {} }, down: ['FR'] });
  await w.check();
  assert.ok(w.onMap().includes('LOWW') && !w.onMap().includes('LFOE'));
  assert.equal(w.elsewhere(), 1, 'now it is really missing on the map');
  const asked = w.ctx.asked.length;
  await w.check(); await w.check();
  assert.equal(w.ctx.asked.length, asked, 'no request on every redraw');
  assert.ok(w.timers.some(x => x.fn && x.ms === 30000), 'a retry is planned');
  w.ctx.down.clear();
  w.run('retryMine()');
  await w.check();
  assert.ok(w.onMap().includes('LFOE'));
  assert.equal(w.elsewhere(), 0);
  assert.match(app, /addEventListener\('online',\(\)=>\{ syncNow\(\); retryMine\(\); \}\)/, 'also when the connection is back');
});

test('without index.json nothing is guessed, the landing is reported as missing and a retry works', async () => {
  const w = world({ visited: { LFOE: {} }, down: ['index'] });
  assert.equal(w.elsewhere(), 0, 'not yet: it may still load');
  await w.check();
  assert.deepEqual(w.ctx.asked, ['index']);
  assert.equal(w.elsewhere(), 1);
  assert.ok(w.ctx.counted > 0, 'the header was told');
  assert.equal(w.ctx.renders, 0, 'without redrawing the list');
  w.ctx.down.clear(); w.run('retryMine()');
  await w.check();
  assert.ok(w.onMap().includes('LFOE'));
});

test('another account during the download: only its own airfields appear, its missing country loads too', async () => {
  const w = world({ visited: { LFOE: {} } });
  let go; w.ctx.gate = new Promise(r => { go = r; });
  w.run('syncMine()'); await ticks();
  assert.equal(w.elsewhere(), 0, 'loading is not counted as missing');
  w.ctx.visited = { LOWW: {} };
  w.run('syncMine()');
  go(); await ticks();
  assert.equal(w.onMap().includes('LFOE'), false, 'nothing of the first account');
  assert.ok(w.timers.some(x => x.fn && x.ms === 50), 'another check is planned');
  await w.check();
  assert.deepEqual(w.onMap(), ['LKLB', 'LKPR', 'LOWW']);
});

test('signing out takes the airfields of the account away', async () => {
  const w = world({ visited: { LFOE: {} } });
  await w.check();
  w.ctx.visited = {};
  await w.check();
  assert.deepEqual(w.onMap(), ['LKLB', 'LKPR']);
});

test('the last mark removed: with an open card the marker stays until the card closes, else it goes at once', async () => {
  const w = world({ visited: { LFOE: {}, LOWW: {} } });
  await w.check();
  w.ctx.open = 'LFOE';
  w.ctx.visited = {};
  await w.check();
  assert.deepEqual(w.onMap(), ['LFOE', 'LKLB', 'LKPR']);
  assert.deepEqual(w.shown(), ['LKLB', 'LKPR'], 'the list lets go of it at once');
  assert.equal(w.run("findShown('LFOE').code"), 'LFOE', 'the open card still finds it');
  // marked again: it simply stays
  w.ctx.visited = { LFOE: {} };
  w.ctx.open = null;
  await w.check();
  assert.ok(w.onMap().includes('LFOE'));
  w.ctx.visited = {};
  await w.check();
  assert.deepEqual(w.onMap(), ['LKLB', 'LKPR']);
  assert.equal(w.run("findShown('LFOE')"), null);
  // closing a card on either layout triggers the check; the delay lets swapMarker open its card again first
  assert.match(app, /map\.on\('popupclose',\(\)=>scheduleMine\(\)\);/);
  assert.match(app, /clearPeek\(\); scheduleMine\(\); \} \},/);
  assert.match(app, /mineTimer=setTimeout\(syncMine,50\);/);
  assert.match(app, /m\._mine=old\._mine;/, 'a changed pin keeps the rule');
});

test('a temporary marker that becomes an own airfield turns permanent when its card closes, the filter applies', async () => {
  const w = world();
  await w.run("openElsewhere('FR','LFOE')");
  const temp = w.ctx.markers.LFOE;
  w.ctx.visited.LFOE = {};
  await w.check();
  assert.equal(w.ctx.markers.LFOE, temp, 'the open card is not interrupted');
  w.ctx.f.value = 'want';
  w.run("applyMapFilter(allData(),'want')");
  w.run("applyMapFilter(allData(),'all')");
  assert.equal(w.ctx.grouped.has(temp), false, 'the filter never puts the temporary marker into the clusters');
  w.run('clearPeek()');
  const real = w.ctx.markers.LFOE;
  assert.ok(real && real !== temp && temp._map === null, 'one permanent marker');
  assert.equal(w.ctx.grouped.has(real), false, 'hidden by the filter "want to visit"');
  w.run("applyMapFilter(allData(),'all')");
  assert.equal(w.ctx.grouped.has(real), true);
  // from a search hit it opens its own marker
  await w.run("openElsewhere('FR','LFOE')");
  assert.equal(w.ctx.shown, 'LFOE');
  assert.equal(w.ctx.markers.LFOE, real);
});

test('selecting the country shows all of it, deselecting leaves only own airfields', async () => {
  const w = world({ visited: { LFOE: {} } });
  await w.check();
  w.ctx.selCC = ['CZ', 'FR'];
  await w.check();
  assert.deepEqual(w.onMap(), ['LFOE', 'LFPG', 'LKLB', 'LKPR']);
  assert.equal(new Set(w.shown()).size, w.shown().length, 'nothing twice');
  w.ctx.selCC = ['CZ'];
  w.ctx.open = 'LFPG';
  await w.check();
  assert.deepEqual(w.onMap(), ['LFOE', 'LKLB', 'LKPR'], 'a foreign airfield is not kept by its card');
});

test('the switch: on by default, remembered, works at once, off never downloads', async () => {
  const w = world({ visited: { LFOE: {} } });
  await w.check();
  w.run('setAlwaysMine(false)');
  assert.equal(w.store.get('my-always'), '0');
  assert.deepEqual(w.onMap(), ['LKLB', 'LKPR']);
  assert.equal(w.elsewhere(), 1, '"+1 elsewhere" says what is missing');
  w.run('setAlwaysMine(true)');
  assert.equal(w.store.has('my-always'), false, 'only "off" is stored');
  assert.ok(w.onMap().includes('LFOE'));
  // with an open card the airfield waits for it
  w.ctx.open = 'LFOE';
  w.run('setAlwaysMine(false)');
  assert.ok(w.onMap().includes('LFOE'));
  const off = world({ visited: { LFOE: {} }, stored: { 'my-always': '0' } });
  await off.check();
  assert.deepEqual(off.ctx.asked, []);
  assert.equal(off.elsewhere(), 1);
  assert.match(page, /<label class="ccgroup"><input type="checkbox" class="ccmycb" name="ccmy" checked><span data-i data-t="mineAlways"><\/span><\/label>/);
  assert.match(app, /ccMyCb\.checked=alwaysMine; ccMyCb\.onchange=\(\)=>setAlwaysMine\(ccMyCb\.checked\);/);
  for (const s of ["mineAlways:'Vždy zobrazit moje letiště'", "mineAlways:'Always show my airfields'",
    "mineHead:'Moje letiště v dalších zemích'", "mineHead:'My airfields in other countries'"]) assert.ok(app.includes(s), s);
});

test('the list: one heading before the first own airfield of another country, also across chunks and filters', () => {
  const code = cut('let listRows=[]', 'function listRow(a){').replace(/list\.addEventListener.*\n/, '') + cut('function moreRows(n){', '// search text without accents');
  const drawn = (rows, from, chunk) => {
    const out = [];
    const ctx = vm.createContext({ rows, from, chunk, elseBlock: null, t: k => k, el: (tag, cls, text) => `${tag}.${cls}:${text}`, listRow: a => a,
      document: { createDocumentFragment: () => ({ items: [], appendChild(x) { this.items.push(x); } }) }, list: { appendChild: fr => out.push(...fr.items) } });
    vm.runInContext(`${code}; listRows=rows; mineFrom=from; for(let i=0;i<rows.length;i+=chunk) moreRows(chunk);`, ctx);
    return out;
  };
  const head = 'h4.elhead:mineHead';
  assert.deepEqual(drawn(['A', 'B', 'X'], 2, 10), ['A', 'B', head, 'X']);
  assert.deepEqual(drawn(['A', 'B', 'X', 'Y'], 2, 2), ['A', 'B', head, 'X', 'Y'], 'at the start of a chunk');
  assert.deepEqual(drawn(['X'], 0, 10), [head, 'X'], 'a filter left only own ones');
  assert.deepEqual(drawn(['A'], -1, 10), ['A'], 'no heading without them');
  assert.match(app, /mineFrom=listRows\.findIndex\(a=>a\.cc&&!selCC\.includes\(a\.cc\)\);/, 'custom strips have no country');
});

test('the search does not repeat an own airfield that is in the list, but offers it when its file is missing', () => {
  const code = cut('const SEARCH_MIN=2', 'function loadSearch(){') + cut('function elsewhere(s,mode){', '// closed airfields of the shown countries');
  const hits = over => {
    const ctx = vm.createContext({ selCC: ['CZ'], alwaysMine: true, ccData: { FR: [] }, isMine: a => a.code === 'LFOE', ...over });
    vm.runInContext(`${code}; sIdx=[{code:'LFOE',cc:'FR',f:'evreux'},{code:'LFXX',cc:'FR',f:'evreux 2'}];`, ctx);
    return plain(vm.runInContext("elsewhere('evreux','all').hits.map(r=>r.code)", ctx));
  };
  assert.deepEqual(hits({}), ['LFXX']);
  assert.deepEqual(hits({ ccData: {} }), ['LFOE', 'LFXX'], 'not loaded, so not in the list');
  assert.deepEqual(hits({ alwaysMine: false }), ['LFOE', 'LFXX']);
});

test('only the personal filters zoom out to own airfields of other countries', () => {
  const code = cut('f.onchange=()=>{', 'function matchesFilter(a,mode){');
  const zoom = mode => {
    const ctx = vm.createContext({ f: { value: mode }, render() {}, selCC: ['CZ'], matchesFilter: () => true,
      allData: () => [{ cc: 'CZ', lat: 50, lon: 15 }, { custom: true, lat: 49, lon: 14 }, { cc: 'NO', lat: 69, lon: 18 }] });
    ctx.map = { fitBounds: pts => { ctx.pts = pts; } };
    vm.runInContext(`${code}; f.onchange();`, ctx);
    return ctx.pts && ctx.pts.length;
  };
  for (const m of ['done', 'fav', 'want']) assert.equal(zoom(m), 3, m);
  for (const m of ['icao', 'slz', 'custom', 'todo']) assert.equal(zoom(m), 2, m);
  assert.equal(zoom('all'), undefined);
});

test('both numbers in the header include them, the sentence of "+N" fits every reason', () => {
  assert.match(app, /document\.getElementById\('tot'\)\.textContent=data\.length;/);
  assert.match(app, /přistání u letišť, která teď nejsou na mapě\. Otevřít výběr zemí\./);
  assert.match(app, /at airfields that are not on the map now\. Open the country picker\./);
  assert.match(app, /countLabels\(data\);\n  scheduleMine\(\);/, 'every redraw checks the own airfields');
});

test('offline: the country files and index.json go through the cache of the service worker', () => {
  const sw = read('sw.js');
  assert.ok(sw.includes("'./data/countries/index.json'"), 'there from the first start');
  assert.ok(!/data\/countries\/[A-Z]{2}/.test(sw), 'a country file is kept once it was downloaded');
  assert.match(sw, /caches\.open\(C\)\.then\(c=>c\.put\(e\.request,cl\)\)/);
  assert.match(sw, /\.catch\(\(\)=>caches\.match\(e\.request\)\)/);
});

test('the about page tells about it in both languages', () => {
  const about = read('about.html').replace(/\s+/g, ' ');
  assert.ok(about.includes('Vaše letiště (přistání, oblíbená a Chci navštívit) na mapě vždy, i když jejich země není vybraná; lze vypnout v panelu Země'));
  assert.ok(about.includes('Your airfields (landings, favourites and Want to visit) always on the map, even when their country is not selected; you can switch this off in the Countries panel'));
});
