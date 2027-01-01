// Measuring a route (route.js): the maths on known pairs, the speed setting, and the panel, map and hooks with a small
// stub page.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(join(root, f), 'utf8');
const source = read('route.js'), app = read('app.js'), page = read('index.html'), sheetJs = read('sheet.js');
const airfield = (cc, code) => JSON.parse(read(`data/countries/${cc}.json`)).airports.find(a => a.code === code);
const LKLB = { code: 'LKLB', name: 'Liberec', lat: 50.76705, lon: 15.02307 };
const LOWL = { code: 'LOWL', name: 'Linz', lat: 48.23536, lon: 14.18813 };
const LJBO = { code: 'LJBO', name: 'Bovec', lat: 46.32902, lon: 13.55023 };
const M = vm.runInNewContext(source.slice(0, source.indexOf('const SPEEDKEY')) + ';RouteMath');
const near = (a, b, d, msg) => assert.ok(Math.abs(a - b) <= d, `${msg || ''} ${a} ~ ${b}`);

test('distance: one degree is 60 NM, Liberec to Bovec 272.8 NM, the same as by vectors', () => {
  near(M.leg({ lat: 0, lon: 0 }, { lat: 1, lon: 0 }).nm, 60.04, 0.01);
  near(M.leg({ lat: 0, lon: 0 }, { lat: 0, lon: 1 }).km, 111.19, 0.01);
  const d = M.leg(LKLB, LJBO);
  near(d.nm, 272.8, 0.05); near(d.km, 505.2, 0.05); near(d.km / d.nm, 1.852, 1e-9);
  // an independent way: the angle between two vectors
  const v = a => { const p = a.lat * Math.PI / 180, l = a.lon * Math.PI / 180; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; };
  const [a, b] = [v(LKLB), v(LJBO)];
  near(d.km, 6371.0088 * Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), 0.001);
  assert.equal(M.leg(LKLB, LKLB).km, 0);
});

test('the airfields of the example are where the data say', () => {
  for (const [cc, p] of [['CZ', LKLB], ['AT', LOWL], ['SI', LJBO]]) { const a = airfield(cc, p.code); near(a.lat, p.lat, 0.02); near(a.lon, p.lon, 0.02); }
});

test('true course: the four directions, north is 360, Liberec to Bovec 193 and back 12', () => {
  const o = { lat: 0, lon: 0 };
  assert.deepEqual([[1, 0], [0, 1], [-1, 0], [0, -1]].map(([lat, lon]) => M.leg(o, { lat, lon }).course), [360, 90, 180, 270]);
  assert.equal(M.leg(LKLB, LJBO).course, 193);
  assert.equal(M.leg(LJBO, LKLB).course, 12);
});

test('time: distance over speed, in hours and minutes', () => {
  const min = (v, u) => M.plan([LKLB, LJBO], { v, u }).total.min;
  assert.equal(min(100, 'kt'), 164); assert.equal(M.time(164), '2 h 44 min');
  assert.equal(min(200, 'kt'), 82); assert.equal(min(185.2, 'kmh'), 164, 'the same speed in km/h');
  assert.deepEqual([102, 42, 60, 1].map(M.time), ['1 h 42 min', '42 min', '1 h 0 min', '1 min']);
});

test('the total is the sum of the legs as shown', () => {
  const { legs, total } = M.plan([LKLB, LOWL, LJBO], { v: 100, u: 'kt' });
  assert.deepEqual([...legs].map(l => [l.nm, l.min, l.course]), [[155.4, 93, 192], [117.4, 70, 193]]);
  assert.equal(total.nm, 272.8); assert.equal(total.min, 163);
  assert.deepEqual({ ...M.plan([LKLB], { v: 100, u: 'kt' }).total }, { nm: 0, km: 0, min: 0 });
});

test('speed: limits in both units, a comma or a point, anything else is refused', () => {
  for (const [s, u, v] of [['100', 'kt', 100], [' 95,5 ', 'kt', 95.5], ['30', 'kt', 30], ['300', 'kt', 300], ['56', 'kmh', 56], ['556', 'kmh', 556], ['185.2', 'kmh', 185.2]]) assert.equal(M.parseSpeed(s, u), v, s);
  for (const [s, u] of [['29', 'kt'], ['301', 'kt'], ['55', 'kmh'], ['557', 'kmh'], ['', 'kt'], ['abc', 'kt'], ['-100', 'kt'], ['1e2', 'kt'], ['100kt', 'kt'], ['<b>', 'kt']]) assert.equal(M.parseSpeed(s, u), null, s);
  assert.equal(M.convert(100, 'kt', 'kmh'), 185); assert.equal(M.convert(185, 'kmh', 'kt'), 100);
  for (const [v, u, to] of [[30, 'kt', 'kmh'], [300, 'kt', 'kmh'], [56, 'kmh', 'kt'], [556, 'kmh', 'kt']]) assert.notEqual(M.parseSpeed(M.convert(v, u, to), to), null, 'the limits convert to valid values');
});

test('the line follows the great circle, a short leg is straight', () => {
  assert.equal(M.line(LKLB, { lat: 50.9, lon: 15.1 }).length, 2);
  const pts = M.line({ lat: 50, lon: 0 }, { lat: 50, lon: 40 }), mid = pts[Math.floor(pts.length / 2)];
  assert.ok(pts.length > 50 && mid[0] > 51.5, 'it bends to the north');
  assert.deepEqual([...pts[0]], [50, 0]); assert.deepEqual([...pts.at(-1)], [50, 40]);
});

// --- the panel with a stub page ---
function world({ stored = {}, wide = false, brokenStorage = false } = {}) {
  const make = (tag, cls = '') => {
    const on = {}, attrs = {}, e = { tag, className: cls, kids: [], text: '', hidden: false, value: '', disabled: false, attrs,
      append(...c) { this.kids.push(...c); }, replaceChildren(...c) { this.kids = c; },
      addEventListener(k, f) { (on[k] ||= []).push(f); }, fire(k, ev = {}) { (on[k] || []).forEach(f => f(ev)); },
      setAttribute(k, v) { attrs[k] = v; }, getBoundingClientRect: () => ({ left: 60, right: 430, width: 370, bottom: 800, height: 400 }),
      querySelector: s => (e.q ||= {})[s] ||= make('x', s), click() { this.fire('click'); } };
    Object.defineProperty(e, 'textContent', { get: () => (e.text + e.kids.map(k => k.textContent ?? k).join(' ')).replace(/\u00a0/g, ' '), set: v => { e.text = String(v); e.kids = []; } });
    return e;
  };
  const ids = {}, store = new Map(Object.entries(stored)), layers = new Set(), timers = [];
  const thing = (kind, data, opts) => ({ kind, data, opts, addTo(l) { l.kids ? l.kids.push(this) : layers.add(this); return this; } });
  const ctx = {
    console, JSON, Math, lang: 'cs', addMode: false, routeAdd: null, innerHeight: 800, fits: 0, closedPopups: 0,
    document: { getElementById: id => ids[id] ||= make('div', id) }, el: (tag, cls, text) => { const e = make(tag, cls); if (text != null) e.textContent = text; return e; },
    localStorage: brokenStorage ? { getItem() { throw Error('no'); }, setItem() { throw Error('no'); } } : { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    setTimeout: f => timers.push(f), measureHeader() {}, addBtn: { click() { ctx.addMode = false; } },
    sheetMQ: { matches: !wide, addEventListener() {} },
    L: { layerGroup: () => ({ ...thing('group'), kids: [], remove() { layers.delete(this); }, addTo() { layers.add(this); return this; } }),
      polyline: (d, o) => thing('line', d, o), marker: (d, o) => thing('marker', d, o), divIcon: o => o },
  };
  ctx.window = ctx;
  ctx.map = { getContainer: () => make('div'), closePopup() { ctx.closedPopups++; }, fitBounds() { ctx.fits++; } };
  ctx.Sheets = { current: () => (ctx.panel.open ? ctx.panel : null), make: (r, o) => (ctx.panel = { opts: o, open: false, state: 'half', isOpen() { return this.open; }, height: () => 400, fit() { ctx.refits = (ctx.refits || 0) + 1; },
    show() { this.open = true; this.setState('half'); }, close(h, hand) { this.open = false; o.onClose(!!hand); }, setState(s) { this.state = s; o.onState(s); } }) };
  vm.createContext(ctx);
  const T = vm.runInNewContext(`(()=>{const T={cs:{},en:{}};${app.slice(app.indexOf('Object.assign(T.cs,{measure'), app.indexOf("let lang=localStorage"))};return T})()`);
  ctx.t = k => { assert.ok(k in T[ctx.lang], k); return T[ctx.lang][k]; };
  vm.runInContext(source, ctx);
  const panel = ids.routesheet, body = panel.q['.csbody'];
  const speedOf = box => ({ input: box.kids[1], kt: box.kids[2].kids[0], kmh: box.kids[2].kids[1], err: box.kids[3] });
  return { ctx, ids, store, layers, timers, T, panel, body, total: () => panel.q['.csmeta'].textContent, legs: () => body.kids[2].textContent, msg: () => body.kids[1].textContent,
    speed: speedOf(body.kids[0]), menu: speedOf(ids.menuspeed.kids[0]), bar: ids.routebar,
    type(c, v) { c.input.value = v; c.input.fire('input'); c.input.fire('change'); } };
}

test('a route from the card: legs, total, strip above the map; undo and close', () => {
  const w = world();
  w.ctx.Route.start(LKLB);
  assert.equal(w.bar.hidden, false); assert.match(w.bar.q['.rbtext'].textContent, /^Režim měření – klepni na další letiště$/);
  assert.equal(w.ctx.closedPopups, 1, 'the card closes'); assert.match(w.legs(), /Začátek: Liberec/);
  w.ctx.routeAdd(LOWL); w.ctx.routeAdd(LJBO);
  assert.equal(w.total(), 'Celkem: 272,8 NM (505,3 km) · 2 h 43 min');
  assert.match(w.legs(), /Liberec → Linz 155,4 NM \(287,9 km\) · 1 h 33 min · kurz 192°/);
  assert.match(w.body.textContent, /zeměpisný \(bez deklinace\)/); assert.match(w.body.textContent, /Nepoužívat k navigaci/);
  const [group] = w.layers;
  assert.equal(w.layers.size, 1); assert.equal(group.kids.filter(k => k.kind === 'line').length, 2); assert.equal(group.kids.filter(k => k.kind === 'marker').length, 3);
  assert.ok(group.kids.every(k => k.opts.interactive === false), 'taps reach the airfields under the route');
  w.panel.q['.rtundo'].click();
  assert.match(w.total(), /155,4 NM/); assert.equal(w.msg(), 'Odebráno: Bovec');
  w.bar.q.button.click();
  assert.equal(w.ctx.routeAdd, null, 'cards open again'); assert.equal(w.bar.hidden, true); assert.equal(w.layers.size, 0); assert.equal(w.ctx.Route.active(), false);
  w.ctx.Route.start(LJBO);
  assert.ok(!/Liberec/.test(w.legs()), 'the old route is gone');
});

test('the same airfield twice in a row is refused, a round trip works and shares one label', () => {
  const w = world();
  w.ctx.Route.start(LKLB); w.ctx.routeAdd(LKLB);
  assert.match(w.total(), /Celkem: 0,0 NM/); assert.equal(w.msg(), 'Toto letiště už je poslední bod trasy.');
  w.ctx.routeAdd(LOWL); w.ctx.routeAdd(LKLB);
  assert.deepEqual([...w.layers][0].kids.filter(k => k.kind === 'marker').map(k => k.opts.icon.html), ['<span>1·3</span>', '<span>2</span>']);
});

test('the map moves only for a point chosen outside the map', () => {
  const w = world();
  w.ctx.Route.start(LKLB); w.ctx.routeAdd(LOWL); assert.equal(w.ctx.fits, 0);
  w.ctx.routeAdd(LJBO, true); assert.equal(w.ctx.fits, 1);
});

test('a new speed or unit recounts at once and both controls agree; a wrong one is told and not stored', () => {
  const w = world();
  w.ctx.Route.start(LKLB); w.ctx.routeAdd(LJBO);
  assert.match(w.total(), /2 h 44 min/); assert.equal(w.speed.input.value, '100');
  w.type(w.speed, '200');
  assert.match(w.total(), /1 h 22 min/); assert.equal(w.menu.input.value, '200'); assert.equal(w.store.get('cruise-speed'), '{"v":200,"u":"kt"}');
  w.type(w.menu, '100'); assert.match(w.total(), /2 h 44 min/); assert.equal(w.speed.input.value, '100');
  w.speed.kmh.click();
  assert.equal(w.speed.input.value, '185'); assert.equal(w.menu.kmh.attrs['aria-pressed'], 'true'); assert.match(w.total(), /2 h 44 min/);
  for (const bad of ['5', '900', 'abc', '']) {
    w.type(w.speed, bad);
    assert.match(w.speed.err.textContent, /30–300 kt \(56–556 km\/h\)/, bad); assert.equal(w.speed.input.attrs['aria-invalid'], 'true');
    assert.equal(w.store.get('cruise-speed'), '{"v":185,"u":"kmh"}'); assert.match(w.total(), /2 h 44 min/);
  }
  w.type(w.speed, '370'); assert.equal(w.speed.err.textContent, '');
  // it stays for the next visit, the route does not
  const again = world({ stored: Object.fromEntries(w.store) });
  assert.equal(again.menu.input.value, '370'); assert.equal(again.ctx.Route.active(), false);
  assert.deepEqual([...w.store.keys()], ['cruise-speed'], 'nothing else is stored');
});

test('a damaged stored speed or a blocked storage gives 100 kt', () => {
  for (const s of ['{', '{"v":9999,"u":"kt"}', '{"v":100,"u":"mph"}', 'null', '5']) assert.equal(world({ stored: { 'cruise-speed': s } }).menu.input.value, '100', s);
  const w = world({ brokenStorage: true }); w.type(w.menu, '120'); assert.equal(w.menu.input.value, '120');
});

test('the country picker only takes the place of the panel, the route comes back', () => {
  const w = world();
  w.ctx.Route.start(LKLB); w.ctx.routeAdd(LOWL);
  w.ctx.panel.close(false, true);
  assert.equal(w.ctx.Route.active(), true); assert.equal(w.bar.hidden, false);
  w.ctx.Route.resume(); w.timers.forEach(f => f());
  assert.equal(w.ctx.panel.open, true); assert.match(w.total(), /155,4 NM/);
  assert.match(app, /ccBack\.hidden=true; if\(window\.Route\) Route\.resume\(\);/);
});

test('the folded strip fits its text again after every change', () => {
  const w = world();
  w.ctx.Route.start(LKLB); w.panel.q['.rtfold'].click(); assert.equal(w.ctx.panel.state, 'mini');
  w.ctx.routeAdd(LJBO); assert.equal(w.ctx.refits, 1); assert.equal(w.ctx.panel.state, 'mini', 'it stays folded');
  w.panel.q['.rtfold'].click(); assert.equal(w.ctx.panel.state, 'half');
});

test('English texts, and every text is in both languages', () => {
  const w = world();
  w.ctx.Route.open(); assert.match(w.bar.q['.rbtext'].textContent, /první letiště/);
  w.ctx.routeAdd(LKLB); w.ctx.routeAdd(LOWL); w.ctx.lang = 'en'; w.ctx.Route.relabel();
  assert.equal(w.bar.q['.rbtext'].textContent, 'Measuring – tap the next airfield');
  assert.equal(w.total(), 'Total: 155.4 NM (287.9 km) · 1 h 33 min');
  assert.match(w.body.textContent, /no wind, airspace or terrain\. Not for navigation\./);
  assert.deepEqual(Object.keys(w.T.cs).sort(), Object.keys(w.T.en).sort());
});

// --- the hooks in the app ---
test('while measuring every way to an airfield adds a point instead of opening a card', () => {
  const slice = (a, b) => app.slice(app.indexOf(a), app.indexOf(b, app.indexOf(a)));
  const run = (code, call, adding) => {
    const got = [], ctx = { peek: null, map: null, reviewFormFor: null, editCustom: null, clearPeek() {}, useSheet: () => false, markers: { X: { _map: 1 } },
      popupOn: () => got.push('card'), routeAdd: adding ? (a, move) => got.push([a.code, !!move]) : null };
    vm.runInNewContext(`${code};${call}`, ctx); return got;
  };
  const open = slice('function openCard(a,opener){', 'function cardMeta(a)'), show = slice('function showOnMap(a){', '// --- the airfield card');
  assert.deepEqual(run(open, "openCard({code:'X'})", true), [['X', false]]);
  assert.deepEqual(run(open, "openCard({code:'X'})", false), ['card'], 'and a card as usual otherwise');
  assert.deepEqual(run(show, "showOnMap({code:'X'})", true), [['X', true]]);
});

test('a search result from a country that is not selected is added, without a marker or a change of the selection', async () => {
  const fn = app.slice(app.indexOf('async function openElsewhere('), app.indexOf('// "Show all airfields: <country>"'));
  const ctx = { map: {}, CCS: ['CZ', 'SI'], selCC: ['CZ'], ccData: {}, markers: {}, got: [], said: [], t: k => k, status() {}, Route: { say: x => ctx.said.push(x) } };
  ctx.loadCountry = async c => { if (ctx.down) throw Error('offline'); ctx.ccData[c] = [LJBO]; };
  ctx.routeAdd = (a, move) => ctx.got.push([a.code, move]);
  vm.createContext(ctx);
  await vm.runInContext(`${fn};openElsewhere('SI','LJBO')`, ctx);
  assert.deepEqual(ctx.got, [['LJBO', true]]); assert.deepEqual(ctx.selCC, ['CZ']); assert.deepEqual(ctx.markers, {});
  ctx.down = true; await vm.runInContext("openElsewhere('SI','LJBO')", ctx);
  assert.deepEqual(ctx.said, ['loadFail'], 'offline without the file: told in the panel');
});

test('page and app: script, offline cache, ruler, menu, keyboard, account change, about page', () => {
  assert.match(page, /<script src="app\.js"><\/script>\n<script src="route\.js"><\/script>/); assert.match(read('sw.js'), /'\.\/route\.js'/);
  assert.match(page, /<div id="routebar" class="routebar" hidden><span class="rbtext" role="status"><\/span><button type="button"><\/button><\/div>\n<div id="map">/);
  // sheet.js closes with the first .csx of a sheet: the fold button must not be one
  const sheet = page.slice(page.indexOf('<div id="routesheet"'), page.indexOf('<div id="ccback"'));
  assert.deepEqual(sheet.match(/class="csx[^"]*"/g), ['class="csx rtclose"']);
  assert.match(page, /<div id="menuspeed"/); assert.match(app, /\['routebtn','📏',/);
  assert.match(app, /nm\.tabIndex=0; nm\.setAttribute\('role','button'\);/, 'list rows work with the keyboard');
  assert.match(app, /window\.useAccount=user=>\{\n  if\(\(user&&user\.id\)===\(account&&account\.id\)\) return;\n  if\(window\.Route\) Route\.end\(\);/, 'private strips never stay after sign-out');
  assert.ok(!/fetch|backend|innerHTML|history\./.test(source.replace(/^\s*\/\/.*$|\/\/ .*$/gm, '')), 'nothing is sent, no markup, no history');
  assert.match(sheetJs, /if\(opts\.onClose\) opts\.onClose\(!!handover\);/);
  const about = read('about.html'); assert.match(about, /Měření trasy mezi letišti/); assert.match(about, /Measuring a route between airfields/);
});
