// Guards the page against injected code: escaping of imported text and the Content-Security-Policy.
// Reads the files, no browser.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = readFileSync(join(root, 'index.html'), 'utf8');
const html = readFileSync(join(root, 'app.js'), 'utf8');
const esc =vm.runInNewContext(`(${html.match(/function esc\(s\)\{.*\}/)[0]})`);

test('esc neutralises every character that can leave a text or attribute context', () => {
  assert.equal(esc(`<a href="x" title='y'>&`), '&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;');
});

test('esc survives values that are not text', () => {
  assert.equal(esc(undefined), '');
  assert.equal(esc(null), '');
  assert.equal(esc(0), '0');
  assert.equal(esc(1200), '1200');
  assert.equal(esc({}), '[object Object]');
});

test('dates and country codes reach HTML escaped', () => {
  assert.ok(!/\$\{v\.date\b(?!!==)/.test(html), 'raw v.date in a template');
  assert.ok(!/\$\{a\.cc\}/.test(html), 'raw a.cc in a template');
  assert.ok(!/\?t\('dateFmt'\)\(/.test(html), 'unescaped dateFmt output');
});

test('the CSP allows no inline or foreign code', () => {
  const csp = page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  const rule = name => csp.split('; ').find(r => r.startsWith(`${name} `));
  assert.equal(rule('default-src'), "default-src 'none'");
  assert.equal(rule('script-src'), "script-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com");
  assert.ok(rule('connect-src').split(' ').includes('https://cloudflareinsights.com'), 'the beacon reports here');
  assert.equal(rule('base-uri'), "base-uri 'none'");
  assert.ok(!/unsafe-eval/.test(csp));
  assert.ok(page.indexOf('Content-Security-Policy') < page.indexOf('<link'), 'CSP must come before any resource');
});

test('the page has no inline scripts, handlers or foreign resources', () => {
  const tags = [...page.matchAll(/<script\b[^>]*>/g)].map(m => m[0]);
  assert.ok(tags.length >= 7);
  for (const tag of tags) assert.match(tag, /^<script src="[\w./-]+">$/);
  assert.ok(![...page.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].some(m => m[1].trim()), 'inline script');
  assert.ok(!/<[^>]+\son[a-z]+=/.test(page), 'inline handler');
  assert.ok(!/(src|href)="https?:/.test(page), 'foreign resource');
});

test('every local file the page loads exists', () => {
  const files = [...page.matchAll(/(?:src|href)="([\w./-]+)"/g)].map(m => m[1]);
  assert.ok(files.includes('app.js'));
  for (const file of files) assert.ok(existsSync(join(root, file)), file);
  const fonts = readFileSync(join(root, 'vendor/fonts/fonts.css'), 'utf8');
  assert.equal((fonts.match(/@font-face/g) || []).length, (fonts.match(/unicode-range/g) || []).length);
  for (const [, file] of fonts.matchAll(/url\(([\w.-]+)\)/g)) assert.ok(existsSync(join(root, 'vendor/fonts', file)), file);
});

test('the Czech list lives in its country file, not in the app', () => {
  assert.ok(!/const DATA\b/.test(html));
  const cz = JSON.parse(readFileSync(join(root, 'data/countries/CZ.json'), 'utf8'));
  assert.equal(cz.airports.length, 165);
  for (const a of cz.airports) { assert.equal(a.cc, 'CZ'); assert.match(a.code, /^LK[A-Z0-9]{2,4}$/); }
  assert.match(cz.source, /VFR/);
});

test('a guest downloads nothing and the GitHub sync is gone', () => {
  assert.match(html, /if\(!account\)\{ setSync\('',syncLabel\(\)\); return; \}/);
  for (const gone of ['api.github.com', 'ghToken', 'ghUpload', 'data/landings.json', 'id="gh"']) {
    assert.ok(!html.includes(gone) && !page.includes(gone), gone);
  }
  const csp = page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  assert.ok(!/github/.test(csp), 'no GitHub host in the CSP');
});

test('a token left by the old GitHub sync is removed on start', () => {
  const removed = [];
  const line = html.match(/try\{ localStorage\.removeItem\('gh-token'\); \}catch\(e\)\{\}/);
  assert.ok(line, 'the removal is in app.js');
  vm.runInNewContext(line[0], { localStorage: { removeItem: k => removed.push(k) } });
  assert.deepEqual(removed, ['gh-token']);
  assert.ok(html.indexOf(line[0]) < html.indexOf('applyLang();\n'), 'before the app starts');
});

// Checked in headless Edge: without this, Leaflet takes a click on a swapped button for a map click
// and closes the card, so the report form never shows.
test('clicks in the shared section never reach the map', () => {
  assert.match(html, /const sec=window\.community\.section\([\s\S]{0,900}?sec\.addEventListener\('click',e=>e\.stopPropagation\(\)\)/);
});

test('every form field has a name', () => {
  const fields = [...`${page}\n${html}`.matchAll(/<(input|select|textarea)\b[^>]*>/g)].map(m => m[0]);
  assert.ok(fields.length >= 10);
  for (const f of fields) assert.match(f, /\s(name|id)="/, f);
  const community = readFileSync(join(root, 'community.js'), 'utf8');
  assert.equal((community.match(/el\('(input|select|textarea)'/g) || []).length, (community.match(/\.name = '/g) || []).length);
});


test('the about page has no code, both languages and the mail link', () => {
  const doc = readFileSync(join(root, 'about.html'), 'utf8');
  assert.ok(!/<script\b/.test(doc), 'no scripts');
  assert.match(doc, /http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">/);
  assert.ok(!/(src|href)="https?:/.test(doc), 'nothing from other hosts');
  assert.match(doc, /<div id="cs" lang="cs">/);
  assert.match(doc, /<div id="en" lang="en">/);
  assert.match(doc, /<a href="#cs">Česky<\/a> · <a href="#en">English<\/a>/);
  assert.equal((doc.match(/<a href="mailto:support@mylandings\.net">support@mylandings\.net<\/a>/g) || []).length, 2);
  assert.ok(!/appver|landings-v\d/.test(doc), 'the version is only in the app menu');
  assert.match(doc, /© 2026 MyLandings/);
  assert.match(doc, /href="privacy\.html"/);
  assert.match(doc, /href="terms\.html"/);
  assert.match(doc.match(/<title>([^<]*)<\/title>/)[1], /MyLandings/);
  // linked from the "My account" panel and from the footer next to privacy and terms
  const footer = page.match(/<footer>([\s\S]*?)<\/footer>/)[1];
  assert.match(footer, /<a href="about\.html"[^>]*>O aplikaci<\/a> · <a href="privacy\.html"/);
  assert.match(page.match(/<div id="menu"[\s\S]*?<\/header>/)[0], /<a href="about\.html"/);
  assert.match(readFileSync(join(root, 'sw.js'), 'utf8'), /'\.\/about\.html'/);
});

test('the legal pages exist, carry no code and are linked from the app', () => {
  for (const file of ['privacy.html', 'terms.html']) {
    const doc = readFileSync(join(root, file), 'utf8');
    assert.ok(!/<script\b/.test(doc), `${file}: no scripts`);
    assert.match(doc, /http-equiv="Content-Security-Policy" content="default-src 'none';/);
    assert.ok(!/(src|href)="http:/.test(doc));
    assert.match(doc, /id="en"/, `${file}: English part`);
    assert.match(doc, /Verze \d{4}-\d{2}-\d{2}, účinná od/);
    assert.match(page, new RegExp(`href="${file}"`), `${file} linked from the app`);
  }
  const auth = readFileSync(join(root, 'auth.js'), 'utf8');
  assert.match(auth, /TERMS_VERSION = '2026-11-02'/, 'the app asks for the version the pages show');
});

test('local servers get the Turnstile test key, the site gets the real one', () => {
  const config = readFileSync(join(root, 'config.js'), 'utf8');
  const keyOn = hostname => {
    const ctx = { location: { hostname } };
    ctx.window = ctx;
    vm.runInNewContext(config, ctx);
    return ctx.MYLANDINGS_CONFIG.turnstileSiteKey;
  };
  for (const host of ['localhost', '127.0.0.1', '[::1]']) assert.equal(keyOn(host), '1x00000000000000000000AA', host);
  for (const host of ['mylandings.net', 'www.mylandings.net', 'localhost.example.com']) {
    assert.match(keyOn(host), /^0x4/, host);
  }
});

test('the analytics beacon loads on mylandings.net only and never on the admin page', () => {
  const source = readFileSync(join(root, 'analytics.js'), 'utf8');
  const loaded = (hostname, keys = [], search = '') => {
    const added = [];
    const ctx = {
      URLSearchParams,
      localStorage: Object.fromEntries(keys.map(k => [k, '{}'])),
      location: { hostname, search },
      document: {
        createElement: tag => ({ tag, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } }),
        head: { append: node => added.push(node) },
      },
    };
    ctx.window = ctx;
    vm.runInNewContext(source, ctx);
    return added;
  };
  const [beacon] = loaded('mylandings.net');
  assert.equal(beacon.src, 'https://static.cloudflareinsights.com/beacon.min.js');
  assert.deepEqual(JSON.parse(beacon.attrs['data-cf-beacon']), { token: 'e4c16690ec62451891e27a22d445c8d4' });
  for (const host of ['localhost', '127.0.0.1', 'www.mylandings.net', 'mylandings.net.evil.test']) {
    assert.equal(loaded(host).length, 0, host);
  }
  // guests only: a session or a sign-in return keeps the foreign script out of the page
  assert.equal(loaded('mylandings.net', ['sb-bgxzlirvbuxjjawqkkyw-auth-token']).length, 0, 'signed in');
  assert.equal(loaded('mylandings.net', ['sb-bgxzlirvbuxjjawqkkyw-auth-token-code-verifier']).length, 0, 'sign-in started');
  assert.equal(loaded('mylandings.net', [], '?code=one-time').length, 0, 'return with a code');
  assert.equal(loaded('mylandings.net', ['lang', 'visited-cz-airfields']).length, 1, 'guest data is fine');
  assert.match(page, /<script src="analytics\.js"><\/script>/);
  const admin = readFileSync(join(root, 'admin.html'), 'utf8');
  assert.ok(!/analytics|cloudflareinsights/.test(admin), 'admin page has no analytics');
  const privacy = readFileSync(join(root, 'privacy.html'), 'utf8');
  assert.equal((privacy.match(/Cloudflare Web Analytics/g) || []).length >= 2, true, 'named in Czech and English');
});

test('the brand and the legal links are in the plain HTML, for Google OAuth review', () => {
  assert.match(page.match(/<title>([^<]*)<\/title>/)[1], /MyLandings/);
  const footer = page.match(/<footer>([\s\S]*?)<\/footer>/)[1];
  assert.match(footer, /<a href="privacy\.html"[^>]*>[^<]+<\/a>/, 'privacy link outside the menu, with text');
  assert.match(footer, /<a href="terms\.html"[^>]*>[^<]+<\/a>/, 'terms link outside the menu, with text');
  assert.match(page, /© 2026 MyLandings/);
  for (const file of ['privacy.html', 'terms.html']) {
    const doc = readFileSync(join(root, file), 'utf8');
    assert.match(doc.match(/<title>([^<]*)<\/title>/)[1], /MyLandings/, `${file} title`);
    assert.match(doc.match(/<h1>([^<]*)<\/h1>/)[1], /MyLandings/, `${file} heading`);
  }
});

test('the terms say who owns the app and what licence users give for their content', () => {
  const terms = readFileSync(join(root, 'terms.html'), 'utf8');
  assert.match(terms, /patří\s+provozovateli/);
  assert.match(terms, /nevýhradní licenci/);
  assert.match(terms, /Licence skončí smazáním obsahu nebo účtu/);
  assert.match(terms, /belong to the\s+operator/);
  assert.match(terms, /non-exclusive licence/);
  assert.match(terms, /The licence ends when you delete the content or the account/);
});

// --- country picker ---
const countriesSrc = readFileSync(join(root, 'countries.js'), 'utf8');
const C = vm.runInNewContext(countriesSrc + ';({COUNTRIES,COUNTRY_REGIONS,COUNTRY_NEIGHBOURS,countryOfCode,guessHome})');

test('country data come only from whitelisted codes', () => {
  assert.match(html, /const CCS=Object\.keys\(COUNTRIES\)\.filter\(c=>COUNTRIES\[c\]\.live\)/);
  assert.match(html, /if\(!CCS\.includes\(c\)\) return Promise\.reject\(new Error\('unknown country'\)\);\s*if\(!ccLoading\[c\]\) ccLoading\[c\]=fetch\('data\/countries\/'\+c\+'\.json'\)/);
  assert.deepEqual(html.match(/fetch\('data\/[^)]*\)/g), ["fetch('data/countries/'+c+'.json')", "fetch('data/countries/index.json')", "fetch('data/countries/search.json')"], 'country file, index and search index are the only data URLs');
  // a stored selection keeps only whitelisted codes, in whitelist order, with CZ first
  assert.match(html, /storedSel=CCS\.filter\(c=>x\.includes\(c\)\)/);
  assert.match(html, /const h=localStorage\.getItem\(HOMEKEY\); if\(CCS\.includes\(h\)\) home=h;/);
  for (const c of Object.keys(C.COUNTRIES)) assert.match(c, /^[A-Z]{2}$/);
  for (const c of Object.values(C.COUNTRIES)) assert.ok(C.COUNTRY_REGIONS.includes(c.r));
});

test('the country panel never writes markup from names, search text or data', () => {
  const start = html.indexOf('// --- country picker'), end = html.indexOf('function style(a)');
  const picker = html.slice(start, end);
  assert.ok(start > 0 && end > start);
  assert.ok(!/innerHTML|insertAdjacentHTML|outerHTML/.test(picker), 'textContent only');
  assert.match(picker, /ccQ\.oninput=renderCCList/);
});

test('the country of a code comes from its prefix or the index, never from odd input', () => {
  assert.equal(C.countryOfCode('LZIB'), 'SK');
  assert.equal(C.countryOfCode('EDDM'), 'DE');
  assert.equal(C.countryOfCode('ETSI'), 'DE');
  assert.equal(C.countryOfCode('AT-0009'), 'AT');
  assert.equal(C.countryOfCode('CZ-0052', { 'CZ-0052': 'SK' }), 'SK');
  assert.equal(C.countryOfCode('ETT1'), 'DE', 'national code on an ICAO prefix');
  assert.equal(C.countryOfCode('LKCDUB'), 'CZ');
  assert.equal(C.countryOfCode('XX-0001'), '', 'not a known country');
  assert.equal(C.countryOfCode('LZIB', { LZIB: 'ZZ' }), 'SK', 'an exception must name a known country');
  assert.equal(C.countryOfCode('__proto__', {}), '');
  assert.equal(C.countryOfCode(undefined), '');
});

test('the page loads the country list before the app and the worker keeps it offline', () => {
  assert.ok(page.indexOf('<script src="countries.js">') > 0 && page.indexOf('<script src="countries.js">') < page.indexOf('<script src="app.js">'));
  assert.match(readFileSync(join(root, 'sw.js'), 'utf8'), /'\.\/countries\.js'/);
  assert.ok(!/airports-eu\.json|airport-info\.json/.test(html), 'the old combined files are no longer used');
});

test('every country has its land neighbours, both ways, and only from the list', () => {
  assert.deepEqual(Object.keys(C.COUNTRY_NEIGHBOURS).sort(), Object.keys(C.COUNTRIES).sort());
  for (const [c, list] of Object.entries(C.COUNTRY_NEIGHBOURS)) for (const n of list) {
    assert.ok(C.COUNTRIES[n], c + ' -> ' + n);
    assert.ok(C.COUNTRY_NEIGHBOURS[n].includes(c), n + ' should list ' + c);
  }
  assert.deepEqual([...C.COUNTRY_NEIGHBOURS.CZ].sort(), ['AT', 'DE', 'PL', 'SK']);
  // Gibraltar borders Spain, the islands have no land neighbours
  assert.deepEqual([...C.COUNTRY_NEIGHBOURS.GI], ['ES']);
  assert.ok(C.COUNTRY_NEIGHBOURS.ES.includes('GI'));
  for (const c of ['JE', 'GG', 'IM', 'FO']) assert.deepEqual([...C.COUNTRY_NEIGHBOURS[c]], [], c);
});

test('the home country comes from the browser language, never a guess for plain English', () => {
  const live = ['CZ', 'SK', 'AT', 'DE', 'PL'];
  assert.equal(C.guessHome(['cs-CZ', 'cs'], live), 'CZ');
  assert.equal(C.guessHome(['de-DE', 'de'], live), 'DE');
  assert.equal(C.guessHome(['de-AT'], live), 'AT');
  assert.equal(C.guessHome(['de-CH'], live), '', 'a Swiss German is not sent to Germany');
  assert.equal(C.guessHome(['en-US', 'en'], live), '');
  assert.equal(C.guessHome(['en-GB'], live), '', 'GB has no data yet');
  assert.equal(C.guessHome(['fr-FR', 'sk'], live), 'SK', 'the first usable language wins');
  assert.equal(C.guessHome(undefined, live), '');
  assert.equal(C.guessHome([42, null, ''], live), '');
});

test('the home country: own choice, stored selection, landings, language, else Czechia shown with a hint', () => {
  const start = html.indexOf('let home='), end = html.indexOf('let selCC=');
  const order = html.slice(start, end);
  const at = (x) => { const i = order.indexOf(x); assert.ok(i >= 0, x); return i; };
  assert.ok(at('localStorage.getItem(HOMEKEY)') < at('x[0]'));
  assert.ok(at('x[0]') < at('topLandedCountry()'));
  assert.ok(at('topLandedCountry()') < at('guessHome('));
  assert.ok(at('guessHome(') < at('homeKnown=false'));
  // a selection saved while the home country was only assumed does not count as a choice
  assert.match(order, /if\(!home&&!assumed&&CCS\.includes\(x\[0\]\)\) home=x\[0\];/);
  assert.match(html, /if\(!homeKnown\) localStorage\.setItem\(ASSUMEDKEY,'1'\);/);
  assert.match(html, /localStorage\.setItem\(HOMEKEY,c\); localStorage\.removeItem\(ASSUMEDKEY\);/);
  // only a real choice is stored
  assert.equal((html.match(/localStorage\.setItem\(HOMEKEY/g) || []).length, 1);
  assert.match(html, /function setHome\(c\)\{\s*if\(!CCS\.includes\(c\)\) return;/);
  assert.match(html, /homeHint\.hidden=homeKnown\|\|closed;/);
  assert.ok(!/geolocation|locateMe/.test(order), 'the home country never comes from the location');
  assert.equal((html.match(/navigator\.geolocation/g) || []).length, 2, 'only the My location button reads it');
});

test('the last selected country cannot be switched off', () => {
  assert.match(html, /i\.disabled=i\.checked&&selCC\.length===1;/);
  assert.match(html, /if\(!selCC\.length\) selCC=\[c\];/);
  assert.match(html, /none\.onclick=\(\)=>\{ selCC=\[home\];/);
});

// --- airfield card as a sheet on narrow screens ---
test('every card opening goes through openCard, the popup toggle is taken off', () => {
  assert.equal((html.match(/\.openPopup\(\)/g) || []).length, 1, 'only popupOn opens a popup');
  assert.equal((html.match(/\.bindPopup\(/g) || []).length, 1);
  assert.match(html, /m\.bindPopup\([^\n]*\);\s*m\.off\('click',m\._openPopup,m\);/);
  assert.match(html, /m\.on\('click',\(\)=>openCard\(a\)\);/);
  assert.ok(!/refreshMarkerPopup/.test(html));
  assert.match(html, /bubblingMouseEvents:false/, 'a tap on a marker must not reach the map and close the sheet');
});

// the shared bottom sheet (sheet.js) used by the card and the country picker
const sheetJs = readFileSync(join(root, 'sheet.js'), 'utf8');
test('the sheet uses the layout breakpoint, the back gesture, Esc and returns the focus', () => {
  assert.match(sheetJs, /window\.matchMedia\('\(max-width: 899px\)'\)/);
  assert.match(page, /@media \(min-width:900px\)/, 'the same breakpoint as the stacked layout');
  assert.match(sheetJs, /if\(!pushed\)\{ try\{ history\.pushState\(\{sheet:1\},''\); pushed=true; \}/);
  assert.match(sheetJs, /window\.addEventListener\('popstate',\(\)=>\{ if\(popOwn>0\)\{ popOwn--; return; \} if\(top\)\{ const l=top; top=null; l\.onBack\(\); return; \} if\(current\)\{ pushed=false; current\.close\(true\); \} \}\);/, 'the photo layer first, then the sheet');
  assert.match(sheetJs, /if\(pushed&&!fromHistory\)\{ pushed=false; popOwn\+\+; history\.back\(\); \}/, 'closing by hand takes the history entry back, and its late popstate is ignored');
  assert.match(sheetJs, /e\.key==='Escape'&&current&&!lightboxOpen\(\)/);
  assert.match(sheetJs, /if\(title\) title\.focus\(\{preventScroll:true\}\);/);
  assert.match(sheetJs, /back\.focus\(\{preventScroll:true\}\)/);
  assert.ok(!/popstate|pushState|history\.back/.test(html), 'history handling lives only in sheet.js');
  assert.match(page, /<script src="sheet\.js"><\/script>\n<script src="viewer\.js"><\/script>\n<script src="app\.js">/);
  assert.match(readFileSync(join(root, 'sw.js'), 'utf8'), /'\.\/sheet\.js'/);
});

test('one sheet at a time: opening one hands the history entry over, nothing piles up', () => {
  assert.match(sheetJs, /if\(current&&current!==s\) current\.close\(false,true\);/);
  assert.match(sheetJs, /if\(!handover&&!current\)\{/, 'a hand-over neither goes back nor pushes');
  assert.equal((sheetJs.match(/history\.pushState/g) || []).length, 2, 'one entry for the sheets, one for the photo layer');
  // the card and the country picker both use it, no copied sheet code in app.js
  assert.match(html, /const cardSheet=Sheets\.make\(sheet,/);
  assert.match(html, /const ccPanel=Sheets\.make\(ccSheet,\{window:true,/);
  assert.ok(!/setPointerCapture|sheetHeights|visualViewport/.test(html));
});

test('the country sheet: title, search and quick picks under the header, Done at the bottom, keyboard room', () => {
  assert.match(page, /<div id="ccsheet" class="sheet ccsheet" hidden role="dialog" aria-labelledby="cctitle"><div class="csgrip"[^>]*><span><\/span><\/div><div class="cshead"><div class="cstext"><h2 id="cctitle" tabindex="-1" data-i data-t="ccTitle"><\/h2>/);
  assert.match(page, /<div class="cctop">[^]*?<input type="search" class="ccq"[^>]*><div class="ccpicks"><\/div><\/div><div class="csbody"><div class="cclist"><\/div><\/div><div class="ccfoot">/);
  assert.match(page, /\.ccfoot\{[^}]*env\(safe-area-inset-bottom\)/);
  assert.match(html, /ccTitle:'Zobrazené země'/);
  assert.match(html, /ccTitle:'Countries'/);
  assert.match(html, /ccQ\.addEventListener\('focus',\(\)=>ccPanel\.expand\(\)\);/, 'typing takes the full height');
  assert.match(sheetJs, /window\.visualViewport\.addEventListener\('resize'/, 'the sheet follows the visible area above the keyboard');
  assert.match(sheetJs, /bottom:Math\.max\(0,Math\.round\(ih-vv\.height-vv\.offsetTop\)\)/);
  // desktop: a window styled like the card popup
  assert.match(page, /\.ccsheet\.win\{[^}]*border-radius:12px;box-shadow:0 3px 14px rgba\(0,0,0,\.4\)/);
  assert.match(page, /\.ccsheet\.win \.csgrip\{display:none\}/);
});

test('the map credit follows the language, © OpenStreetMap stays the same', () => {
  const credit = l => vm.runInNewContext(`(${html.match(new RegExp(`${l}:\\{title:.*?credit:(w=>'[^']*'\\+w\\+'[^']*')`))[1]})`)('03 SEP 26');
  assert.equal(credit('cs'), 'seznam letišť: VFR příručka ŘLP ČR (WEF 03 SEP 26) · údaje: OurAirports');
  assert.equal(credit('en'), 'airfield list: ANS CR VFR Manual (WEF 03 SEP 26) · data: OurAirports');
  assert.ok(!/MAP_CREDIT/.test(html), 'no fixed Czech credit');
  // © OpenStreetMap links to the copyright page in a new tab without access back to the app
  assert.match(html, /const OSM_COPYRIGHT='https:\/\/www\.openstreetmap\.org\/copyright';/);
  assert.match(html, /a\.href=OSM_COPYRIGHT; a\.target='_blank'; a\.rel='noopener noreferrer'; a\.textContent='© OpenStreetMap';/);
  // the tile layer carries no credit of its own, the control gets the current one and swaps it on a switch;
  // the translated part goes into its HTML escaped
  assert.match(html, /\{maxZoom:18\}\)\.addTo\(map\);\n  setCredit\(\);/);
  assert.match(html, /const rest=' · '\+t\('credit'\)\(vfrDate\('wef'\)\);/);
  assert.match(html, /if\(shownCredit\) map\.attributionControl\.removeAttribution\(shownCredit\);\n    shownCredit=osmLink\(\)\.outerHTML\+esc\(rest\); map\.attributionControl\.addAttribution\(shownCredit\);/);
  const applyLang = html.match(/function applyLang\(\)\{[\s\S]*?\n\}/)[0];
  assert.match(applyLang, /setCredit\(\);/);
  // labels of the photo viewer follow the language too
  assert.match(applyLang, /\.lbprev'\)\.setAttribute\('aria-label',t\('photoPrev'\)\)/);
  assert.match(applyLang, /\.lbnext'\)\.setAttribute\('aria-label',t\('photoNext'\)\)/);
  assert.match(applyLang, /\.lbclose'\)\.setAttribute\('aria-label',t\('ccClose'\)\)/);
  assert.ok(!/ŘLP ČR VFR Manual/.test(html), 'English texts name the ANS CR');
});

test('the sheet markup: dialog, title, close button, map credit, safe area, hidden controls', () => {
  assert.match(page, /<div id="cardsheet" class="sheet cardsheet" hidden role="dialog" aria-labelledby="cstitle">/);
  assert.match(page, /<h2 id="cstitle" tabindex="-1"><\/h2>/);
  assert.match(page, /<button type="button" class="csx"/);
  assert.match(page, /\.csattr\{[^}]*env\(safe-area-inset-bottom\)/);
  assert.match(page, /body\.cardopen \.ccbar,body\.cardopen \.homehint,body\.cardopen \.leaflet-control-attribution\{visibility:hidden\}/);
  assert.match(html, /document\.querySelector\('#cardsheet \.csattr'\)\.replaceChildren\('Leaflet \| ',osmLink\(\),rest\);/, 'the map credit stays visible in the sheet');
  // texts in the sheet header go in as text
  assert.match(html, /sheet\.querySelector\('#cstitle'\)\.textContent=a\.name;/);
  assert.match(html, /sheet\.querySelector\('\.csmeta'\)\.textContent=cardMeta\(a\);/);
});

test('phones: outside the map the page only scrolls, the viewport meta stays open, fields of 16 px, the map keeps its gestures', () => {
  const vp = page.match(/<meta name="viewport" content="([^"]+)">/)[1];
  assert.ok(!/maximum-scale|user-scalable/.test(vp), 'no viewport lock, the Magnifier and zoom settings must keep working: ' + vp);
  assert.match(page, /html,body,header,\.side,#list,footer,\.sheet,\.csbody,button,a,label,summary,input,select,textarea\{touch-action:pan-x pan-y\}/);
  assert.match(page, /@media \(max-width:899px\)\{input:not\(\[type=checkbox\]\):not\(\[type=radio\]\):not\(\[type=file\]\),select,textarea\{font-size:16px!important\}\}/);
  // the map container is not listed: Leaflet sets its own touch-action for pinch and double-tap zoom
  const rule = page.match(/([^}\n]*)\{touch-action:pan-x pan-y\}/)[1];
  assert.ok(!/#map|leaflet/.test(rule));
  assert.match(readFileSync(join(root, 'vendor/leaflet/leaflet.css'), 'utf8'), /touch-action: none/);
  // the sheet's grip and header keep touch-action:none for dragging
  assert.match(page, /\.csgrip\{[^}]*touch-action:none/);
  assert.match(page, /\.cshead\{[^}]*touch-action:none/);
});

test('nothing is laid out wider than the screen on purpose', () => {
  // wide rows scroll inside their own box instead of widening the page
  assert.match(page, /\.legend\{[^}]*overflow-x:auto/);
  assert.match(page, /\.sheet\{[^}]*left:0;right:0;[^}]*overflow:hidden/);
  assert.match(page, /\.ccsheet\.win\{[^}]*width:min\(380px,calc\(100vw - 32px\)\)/);
  assert.ok(!/[{;]\s*(min-)?width:\s*(1\d{3}|[4-9]\d\d)px/.test(page.match(/<style>([\s\S]*?)<\/style>/)[1]), 'no fixed width beyond a phone');
});

// --- phase 2: quick picks, whole regions, neighbours of new countries ---
test('only "Clear all" stays a quick pick; regions have select all and clear', () => {
  assert.ok(!/COUNTRY_PICKS|ccPicks:/.test(html + countriesSrc), 'no quick picks besides Clear all');
  assert.ok(!/alps|adriatic|Alpy|Jadran|Adriatic/.test(html + countriesSrc), 'the misleading picks are gone');
  assert.match(html, /ra\.onclick=e=>\{ e\.preventDefault\(\); e\.stopPropagation\(\); selectRegion\(all\); \};/);
  assert.match(html, /rn\.onclick=e=>\{ e\.preventDefault\(\); e\.stopPropagation\(\); clearRegion\(all\); \};/);
  assert.match(html, /ccGroup\(r,t\('ccRegions'\)\[r\],cs,CCS\.filter\(c=>COUNTRIES\[c\]\.r===r\),mine\)/, 'only countries with data');
  assert.match(html, /function nearCountries\(\)\{ return \(COUNTRY_NEIGHBOURS\[home\]\|\|\[\]\)\.filter\(c=>CCS\.includes\(c\)\); \}/);
  assert.match(html, /function clearRegion\(list\)\{[^\n]*if\(!selCC\.length\) selCC=\[home\];/, 'one country always stays');
});

test('selecting a region asks first above 1 MB of new downloads', () => {
  const code = html.slice(html.indexOf('const BIG_DOWNLOAD'), html.indexOf('// clearing a region'));
  const run = (index, loaded, answer) => {
    const asked = []; let added = null;
    const ctx = { ccData: Object.fromEntries(loaded.map(c => [c, []])), ccIndex: { countries: index }, lang: 'cs', t: k => (k === 'ccBig' ? (n, mb) => `${n}|${mb}` : k),
      confirm: q => { asked.push(q); return answer; }, addCountries: l => { added = l; }, loadCCIndex: async () => {} };
    vm.createContext(ctx); vm.runInContext(code, ctx);
    return vm.runInContext('selectRegion(["A","B","C"])', ctx).then(() => ({ asked, added }));
  };
  return Promise.all([
    run({ A: { n: 500, bytes: 600000 }, B: { n: 400, bytes: 500000 }, C: { n: 1, bytes: 1000 } }, [], false)
      .then(r => { assert.equal(r.asked.length, 1); assert.match(r.asked[0], /^901\|1\.0$/); assert.equal(r.added, null, 'declined'); }),
    run({ A: { n: 500, bytes: 600000 }, B: { n: 400, bytes: 500000 }, C: { n: 1, bytes: 1000 } }, ['A'], false)
      .then(r => { assert.equal(r.asked.length, 0, 'what is loaded already does not count'); assert.deepEqual([...r.added], ['A', 'B', 'C']); }),
  ]);
});

test('no region is over 1 MB with today\'s data, and every new country offers its neighbours with data', () => {
  const idx = JSON.parse(readFileSync(join(root, 'data/countries/index.json'), 'utf8'));
  for (const r of C.COUNTRY_REGIONS) {
    const bytes = Object.keys(idx.countries).filter(c => C.COUNTRIES[c].r === r).reduce((s, c) => s + idx.countries[c].bytes, 0);
    assert.ok(bytes < 1024 * 1024, r + ': ' + bytes);
  }
  const live = Object.keys(C.COUNTRIES).filter(c => C.COUNTRIES[c].live);
  const offer = c => [...C.COUNTRY_NEIGHBOURS[c].filter(x => live.includes(x))];
  assert.deepEqual(offer('FR'), ['BE', 'LU', 'DE', 'CH', 'IT', 'ES'], 'MC and AD have no data');
  assert.deepEqual(offer('IT'), ['FR', 'CH', 'AT', 'SI', 'SM']);
  assert.deepEqual(offer('ME'), ['HR', 'BA', 'RS', 'XK', 'AL']);
  for (const c of live) for (const x of offer(c)) assert.ok(live.includes(x));
  // the offer in the panel uses the same filter
  assert.match(html, /const nb=\(COUNTRY_NEIGHBOURS\[c\]\|\|\[\]\)\.filter\(x=>CCS\.includes\(x\)&&!selCC\.includes\(x\)\);/);
});

test('the about page counts the other countries with data', () => {
  const doc = readFileSync(join(root, 'about.html'), 'utf8');
  const others = Object.keys(C.COUNTRIES).filter(c => C.COUNTRIES[c].live && c !== 'CZ').length;
  assert.match(doc, new RegExp(`Letiště ve ${others} dalších evropských zemích a územích`));
  assert.match(doc, new RegExp(`Airfields in ${others} more European countries and territories`));
});

test('the list draws in chunks of 200 and keeps its length after a change', () => {
  assert.match(html, /const LIST_CHUNK=200;/);
  assert.match(html, /list\.addEventListener\('scroll',\(\)=>\{ if\(listShown<listRows\.length&&list\.scrollTop\+list\.clientHeight>list\.scrollHeight-600\) moreRows\(LIST_CHUNK\); \},\{passive:true\}\);/);
  assert.match(html, /keep=key===listKey\?Math\.max\(LIST_CHUNK,listShown\):LIST_CHUNK;/);
  assert.match(html, /moreRows\(keep\);/);
  // the count still covers all data, not only the drawn rows
  assert.match(html, /document\.getElementById\('cnt'\)\.textContent=data\.filter\(a=>visited\[a\.code\]\)\.length;/);
});

test('the header count says what it counts: "15 z 166 na mapě", "15 / 166" on phones, "+N jinde" only when there are some', () => {
  assert.match(page, /<span id="cntsum" role="img"><span id="cnt">0<\/span><small><span class="ofw" data-i data-t="of"><\/span><span class="ofs">\/<\/span> <span id="tot">0<\/span><span class="onmap"> <span data-i data-t="onMap"><\/span><\/span><\/small><\/span><button type="button" id="cntelse" class="cntelse" hidden><\/button>/);
  assert.match(page, /@media \(max-width:760px\)\{header \.count \.ofw,header \.count \.onmap,header \.count \.cword\{display:none\}header \.count \.ofs\{display:inline\}/, 'on phones "15 / 166" and "+1"');
  assert.match(page, /header \.count \.cntelse\[hidden\]\{display:none\}/);
  assert.match(html, /more\.replaceChildren\(el\('span','cnum','\+'\+k\),el\('span','cword',word\)\);/);
  assert.match(page, /\.lang\{display:flex;flex:0 0 auto;/, 'never squeezed, both languages stay visible');
  const T = vm.runInNewContext(`(${html.slice(html.indexOf('{', html.indexOf('const T=')), html.indexOf('\n};', html.indexOf('const T=')) + 2)})`);
  assert.equal(T.cs.onMap, 'na mapě'); assert.equal(T.en.onMap, 'on the map');
  assert.equal(T.cs.countTitle(15, 166), '15 přistání z 166 letišť na mapě');
  assert.equal(T.en.countTitle(1, 166), '1 landing of 166 airfields on the map');
  assert.equal(T.cs.elsewhere(1), '+1 jinde'); assert.equal(T.en.elsewhere(2), '+2 elsewhere');
  assert.equal(T.cs.ccLandings(14), '14 přistání'); assert.equal(T.en.ccLandings(1), '1 landing');
  // title and aria-label carry the sentence; the button opens the country picker
  const labels = html.slice(html.indexOf('function countLabels('), html.indexOf('function render(){'));
  assert.match(labels, /sum\.title=t\('countTitle'\)\(n,data\.length\); sum\.setAttribute\('aria-label',sum\.title\);/);
  assert.match(labels, /more\.hidden=!k;/);
  assert.match(html, /ccBtn\.onclick=openCC; ccChips\.onclick=openCC;\r?\n.*\r?\ndocument\.getElementById\('cntelse'\)\.onclick=\(\)=>openCC\(\);/);
  // which landings count as elsewhere: not shown, not custom, and not in a selected country still loading
  const fn = html.slice(html.indexOf('function landingsElsewhere('), html.indexOf('function countLabels('));
  const run = (visited, custom, selCC, ccData, pending = []) => vm.runInNewContext(`${fn}; landingsElsewhere(data)`, {
    minePending: c => pending.includes(c), visited, custom, selCC, ccData, ccIndex: null, data: [{ code: 'LKLB' }, { code: 'C1' }],
    countryOfCode: c => (c.startsWith('LK') ? 'CZ' : c.startsWith('LF') ? 'FR' : c.startsWith('ED') ? 'DE' : ''),
  });
  assert.equal(run({ LKLB: {}, C1: {} }, { C1: {} }, ['CZ'], { CZ: [] }), 0, '14 CZ + 1 custom: nothing elsewhere');
  assert.equal(run({ LKLB: {}, LFOE: {} }, {}, ['CZ'], { CZ: [] }), 1, 'a French landing that is not on the map');
  assert.equal(run({ LKLB: {}, LFOE: {} }, {}, ['CZ'], { CZ: [] }, ['LFOE']), 0, 'its file is still loading');
  assert.equal(run({ LKLB: {}, EDXX: {} }, {}, ['CZ', 'DE'], { CZ: [] }), 0, 'Germany selected but still loading');
  assert.equal(run({ LKLB: {}, ZZZZ: {} }, {}, ['CZ'], { CZ: [] }), 1, 'a code of no known country');
});

test('the country panel says "14 přistání" at the tick', () => {
  assert.match(html, /const m=el\('span','ccmine','✓ '\+mine\[c\]\); m\.title=t\('ccLandings'\)\(mine\[c\]\); m\.setAttribute\('aria-label',m\.title\); m\.setAttribute\('role','img'\);/);
});

test('the home country clusters like every other country, custom strips stay single', () => {
  assert.match(html, /function clustered\(a\)\{ return !!a\.cc; \}/);
  assert.ok(!/HOME_FLAT_MAX/.test(html));
  assert.match(html, /disableClusteringAtZoom:10/, 'one split-up zoom for all');
  // the bubble still takes the colour of own airfields inside
  assert.match(html, /ks\.includes\('gold'\)\?' fav':ks\.includes\('green'\)\?' has':ks\.includes\('want'\)\?' want':''/);
});

// --- search in all countries ---
const searchCode = html.slice(html.indexOf('const foldFields='), html.indexOf('function render(){'));
const foldLine = html.match(/const fold=.*/)[0];
// a tiny stand-in for elements: enough to see what text goes where
const fakeEl = (tag, cls, text) => ({ tag, cls, text: text == null ? '' : String(text), kids: [], attrs: {},
  append(...x) { this.kids.push(...x); }, setAttribute(k, v) { this.attrs[k] = v; } });
const allText = n => typeof n === 'string' ? n : n.text + n.kids.map(allText).join('');
function searchWorld(fetchImpl, selected = ['CZ']) {
  const ctx = vm.createContext({ alwaysMine: true, ccData: {}, isMine: () => false, CCS: ['CZ', 'FR', 'DE', 'GB'], selCC: selected, renders: 0, fetch: fetchImpl, el: fakeEl, t: k => k,
    openElsewhere: (cc, code) => { ctx.opened = cc + ':' + code; } });
  ctx.render = () => { ctx.renders++; };
  vm.runInContext(foldLine + '\n' + searchCode, ctx);
  return ctx;
}
const INDEX = { v: 1, c: {
  CZ: [['LKPR', 'Praha Ruzyně', 'Praha']],
  FR: [['LFPG', 'Paris Charles de Gaulle', 'Roissy'], ['LFOE', 'Évreux-Fauville', 'Évreux'], ...Array.from({ length: 60 }, (_, i) => [`FR-${String(i).padStart(4, '0')}`, `Aérodrome ${i}`, 'Ville'])],
  DE: [['EDDF', 'Frankfurt am Main', 'Frankfurt'], ['XFPG', 'Lfpg Lookalike', '']],
  ZZ: [['ZZZZ', 'Not a country', '']],
} };
const okFetch = async () => ({ ok: true, json: async () => INDEX });
const ticks = () => new Promise(r => setTimeout(r, 0));

test('the search index downloads only on the first search, never at start', () => {
  assert.equal(html.match(/loadSearch\(\)/g).length, 2, 'its definition and the search box only');
  assert.match(html, /q\.oninput=\(\)=>\{ clearPeek\(\); if\(q\.value\.trim\(\)\) loadSearch\(\); render\(\); \};/);
  assert.match(html, /sLoading=fetch\('data\/countries\/search\.json'\)/);
  // the service worker caches it like the other country files: same origin, no exception for it
  assert.ok(!/search\.json/.test(readFileSync(join(root, 'sw.js'), 'utf8')));
});

test('search finds airfields of other countries without accents, by code, name and town, up to 50', async () => {
  const w = searchWorld(okFetch);
  assert.equal(vm.runInContext("elsewhere('evreux','all')", w), null, 'nothing before the index is there');
  vm.runInContext('loadSearch()', w); await ticks(); await ticks();
  assert.ok(w.renders >= 1, 'the list is drawn again when the index arrives');
  // values cross from the vm context through JSON, so arrays compare with arrays of this realm
  const find = (s, mode = 'all') => JSON.parse(JSON.stringify(vm.runInContext(`elsewhere(${JSON.stringify(s)},${JSON.stringify(mode)})`, w)));
  assert.deepEqual(find('evreux').hits.map(r => r.code), ['LFOE'], 'Évreux without accents, by town and name');
  assert.deepEqual(find('frankfurt').hits.map(r => r.cc), ['DE']);
  assert.deepEqual(find('lfpg').hits.map(r => r.code), ['LFPG', 'XFPG'], 'an exact code comes first');
  assert.deepEqual(find('praha').hits, [], 'the shown countries are not repeated');
  assert.deepEqual(find('not a country').hits, [], 'only whitelisted countries');
  assert.equal(find('a'), null, 'two letters at least');
  assert.equal(find('paris', 'fav'), null, 'other countries only with the filter All');
  const many = find('aerodrome');
  assert.equal(many.hits.length, 50);
  assert.equal(many.more, true);
  // the list itself searches the same way
  assert.equal(vm.runInContext("searchText({name:'České Budějovice',code:'LKCS',town:'Planá'})", w).includes('ceske budejovice'), true);
  assert.match(html, /if\(s&&!searchText\(a\)\.includes\(s\)\) return false;/);
  assert.match(html, /const s=fold\(q\.value\.trim\(\)\), mode=f\.value;/);
});

test('search results from other countries are built from text only, with a note above 50 and offline', async () => {
  assert.ok(!/innerHTML|insertAdjacentHTML|outerHTML/.test(searchCode), 'textContent only');
  const w = searchWorld(okFetch);
  vm.runInContext('loadSearch()', w); await ticks(); await ticks();
  const box = vm.runInContext("elsewhereBlock(elsewhere('<img src=x onerror=alert(1)>','all'))", w);
  assert.equal(box, null, 'no hits, no block');
  const b = vm.runInContext("elsewhereBlock(elsewhere('aerodrome','all'))", w);
  assert.equal(b.kids[0].text, 'otherCountries');
  assert.equal(b.kids.filter(k => k.cls === 'row elrow').length, 50);
  assert.equal(b.kids.at(-1).text, 'searchMore');
  const row = b.kids[1];
  assert.match(allText(row), /^⌖Aérodrome 0FRFR-0000 Ville$/);
  row.onclick(); assert.equal(w.opened, 'FR:FR-0000');
  row.onkeydown({ key: 'Enter', preventDefault() {} });
  // without the index and without a network: only the shown countries, with a note; the next search tries again
  const off = searchWorld(async () => { throw new Error('offline'); });
  vm.runInContext('loadSearch()', off); await ticks(); await ticks();
  const note = vm.runInContext("elsewhereBlock(elsewhere('paris','all'))", off);
  assert.equal(note.kids[0].text, 'searchOffline');
  off.fetch = okFetch;
  vm.runInContext('loadSearch()', off); await ticks(); await ticks();
  assert.deepEqual([...vm.runInContext("elsewhere('paris','all')", off).hits.map(r => r.code)], ['LFPG']);
});

// --- the temporary marker of an airfield from a country that is not shown ---
const peekCode = html.slice(html.indexOf('// --- an airfield of a country that is not shown'), html.indexOf('function showOnMap(a){'));
function peekWorld(selected = ['CZ']) {
  const A = { code: 'LFPG', name: 'Paris', lat: 49, lon: 2.5, cc: 'FR' }, B = { code: 'LFOE', name: 'Évreux', lat: 49, lon: 1.2, cc: 'FR' };
  const marker = a => { const h = {}; return { _code: a.code, _map: null, on(e, f) { h[e] = f; }, fire(e) { if (h[e]) h[e](); }, addTo(m) { this._map = m; return this; } }; };
  const ctx = vm.createContext({ markers: {}, sheetA: null, ccData: { FR: [A, B] }, CCS: ['CZ', 'FR'], selCC: selected, ccOffer: '', views: 0,
    cardSheet: { isOpen: () => false, close() {} }, allData: () => [], loadCountry: async () => {}, newMarker: marker, style() {},
    status() {}, t: k => k, document: { activeElement: null }, routeAdd: null });
  // removing a marker closes its card, as in Leaflet
  ctx.map = { removeLayer(m) { m._map = null; m.fire('popupclose'); }, setView() { ctx.views++; } };
  ctx.openCard = a => { ctx.opened = a.code; };
  ctx.showOnMap = a => { ctx.shown = a.code; };
  ctx.applyCountries = async () => { ctx.applied = [...ctx.selCC]; };
  ctx.own = {};
  ctx.hasOwnData = a => !!ctx.own[a.code];
  ctx.wantMarker = a => ctx.selCC.includes(a.cc) && (!a.closed || ctx.hasOwnData(a));
  ctx.f = { value: 'all' }; ctx.applyMapFilter = () => {};
  ctx.addMarker = a => { ctx.markers[a.code] = marker(a); ctx.added = a.code; };
  ctx.marker = marker;
  vm.runInContext('let peek=null;\n' + peekCode, ctx);
  return { ctx, A, B };
}

test('an airfield from another country shows as one temporary marker with its card, the selection stays', async () => {
  const { ctx } = peekWorld();
  await vm.runInContext("openElsewhere('FR','LFPG')", ctx);
  const m = ctx.markers.LFPG;
  assert.ok(m && m._map === ctx.map, 'one marker on the map');
  assert.deepEqual(Object.keys(ctx.markers), ['LFPG'], 'no other airfield of that country');
  assert.equal(ctx.opened, 'LFPG');
  assert.equal(ctx.views, 1, 'the map moves to it');
  assert.deepEqual([...ctx.selCC], ['CZ'], 'the selection of countries does not change');
  assert.equal(ctx.applied, undefined);
  assert.equal(vm.runInContext("findShown('LFPG').name", ctx), 'Paris', 'the card can find it');
  // closing the card takes it away
  m.fire('popupclose');
  assert.deepEqual(Object.keys(ctx.markers), []);
  assert.equal(m._map, null);
  // another one replaces it, a new search removes it
  await vm.runInContext("openElsewhere('FR','LFPG')", ctx);
  await vm.runInContext("openElsewhere('FR','LFOE')", ctx);
  assert.deepEqual(Object.keys(ctx.markers), ['LFOE']);
  vm.runInContext('clearPeek()', ctx);
  assert.deepEqual(Object.keys(ctx.markers), []);
  // the new search calls clearPeek, opening another card and removing the country's markers do too
  assert.match(html, /function openCard\(a,opener\)\{\n  if\(peek&&peek\.a\.code!==a\.code\) clearPeek\(\);/);
  assert.match(html, /onHidden:\(\)=>\{ if\(!cardSheet\.isOpen\(\)\)\{ sheetBody\.textContent=''; sheetA=null; reviewFormFor=null; editCustom=null; clearPeek\(\); scheduleMine\(\); \} \}/);
  assert.match(html, /function dropMarker\(code\)\{\n  if\(peek&&peek\.a\.code===code\)\{ clearPeek\(\); return; \}/);
});

test('"Show all airfields" in the card adds the country; an airfield of a shown country opens as usual', async () => {
  const { ctx, A } = peekWorld();
  await vm.runInContext("openElsewhere('FR','LFPG')", ctx);
  ctx.A = A;
  await vm.runInContext('showAllOf(A)', ctx);
  assert.deepEqual([...ctx.selCC], ['CZ', 'FR']);
  assert.deepEqual(ctx.applied, ['CZ', 'FR']);
  assert.deepEqual(Object.keys(ctx.markers), [], 'the temporary marker gives way to the country\'s own');
  assert.equal(ctx.shown, 'LFPG', 'and the card opens on it');
  const shown = peekWorld(['CZ', 'FR']);
  shown.ctx.markers.LFOE = shown.ctx.marker(shown.B);
  await vm.runInContext("openElsewhere('FR','LFOE')", shown.ctx);
  assert.equal(shown.ctx.shown, 'LFOE', 'a shown airfield with its marker opens as usual');
  assert.deepEqual(Object.keys(shown.ctx.markers), ['LFOE'], 'no temporary marker');
  // the link: only for a country that is not shown, text only, the click stays in the card
  assert.match(html, /if\(!isCustom&&CCS\.includes\(a\.cc\)&&!selCC\.includes\(a\.cc\)\)\{\n    const all=document\.createElement\('button'\); all\.type='button'; all\.className='showall'; all\.textContent=t\('showAll'\)\(ccName\(a\.cc\)\);\n    all\.onclick=e=>\{ e\.stopPropagation\(\); showAllOf\(a\); \};/);
  assert.match(html, /showAll:c=>'Zobrazit všechna letiště: '\+c/);
  assert.match(html, /showAll:c=>'Show all airfields: '\+c/);
  // its marker changes with landed, favourite and want to visit like any other, and its country is in Mine & selected
  assert.match(html, /if\(peek&&peek\.m===old\)\{ peek\.m=m; peek\.swap=true;/);
  assert.match(html, /return CCS\.filter\(c=>c===home\|\|selCC\.includes\(c\)\|\|mine\[c\]\|\|fl\.has\(c\)\);/);
});

// --- the account button and the "My account" panel ---
test('the account button sits in the header for everyone, the old "⋯" menu is gone', () => {
  const header = page.match(/<header>([\s\S]*?)<\/header>/)[1];
  assert.match(header, /<button id="acctbtn" class="acctbtn guest" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu">/);
  assert.match(header, /<div id="menu" role="dialog" aria-labelledby="acctwho">/, 'the panel lives in the header');
  for (const id of ['auth', 'acctsync', 'acctexport', 'exp', 'imp', 'fb', 'adminbtn', 'appver', 'acctout']) assert.match(header, new RegExp(`id="${id}"`), id);
  assert.ok(!/morebtn/.test(page + html), 'one place for the account, no second menu');
  const footer = page.match(/<footer>([\s\S]*?)<\/footer>/)[1];
  assert.ok(!/id="menu"/.test(footer));
  // always on top: above the panels and the country backdrop, below the photo viewer; panels stop under it
  const z = sel => Number(page.match(new RegExp(`${sel}\\{[^}]*z-index:(\\d+)`))[1]);
  assert.ok(z('header') > z('\\.sheet') && z('header') > z('\\.ccback') && z('header') < z('#lightbox'));
  assert.match(page, /\.sheet\{--cstop:var\(--hh,56px\);/);
  // a finger-sized target, a label for screen readers
  assert.match(page, /\.acctbtn\{[^}]*min-width:44px;min-height:44px;/);
  assert.match(page, /\.acctbtn\.guest\{width:48px;height:46px;/);
});

test('the panel opens and closes like a dialog: tap outside, Esc first, focus back on the button', () => {
  assert.match(html, /function setMenu\(on,back\)\{\n  menu\.classList\.toggle\('on',on\); acctBtn\.setAttribute\('aria-expanded',String\(on\)\);/);
  assert.match(html, /const first=menu\.querySelector\('button:not\(\[hidden\]\),a'\); if\(first\) first\.focus\(\);/);
  assert.match(html, /\} else if\(back\) acctBtn\.focus\(\);/);
  assert.match(html, /document\.addEventListener\('keydown',e=>\{ if\(e\.key==='Escape'&&menu\.classList\.contains\('on'\)\)\{ e\.preventDefault\(\); e\.stopPropagation\(\); setMenu\(false,true\); \} \},true\);/);
  assert.match(html, /if\(menu\.classList\.contains\('on'\)&&!menu\.contains\(e\.target\)&&!acctBtn\.contains\(e\.target\)\) setMenu\(false\);/);
  assert.match(html, /acctGuest:'Your data are on this device only\./);
  assert.match(html, /export:'Back up to a file \(export\)'/);
  assert.match(html, /import:'Restore from a file \(import\)'/);
});

// --- closed airfields and ICAO codes from the registry ---
test('a closed airfield is shown only to whoever has own data on it; the card says since when', () => {
  const code = html.slice(html.indexOf('function hasOwnData(a)'), html.indexOf('function refreshTotal()'));
  const ctx = vm.createContext({ visited: {}, flags: {}, photos: {}, custom: {}, selCC: ['SK'],
    ccData: { SK: [{ code: 'SK-0001' }, { code: 'SK-0002', closed: '2027-03-02' }, { code: 'SK-0003', closed: '2027-03-02' }, { code: 'SK-0004', closed: true }] },
    t: k => ({ closedNote: d => 'Zrušeno, už není ve zdroji' + (d ? ' (od ' + d + ')' : '') }[k]) });
  vm.runInContext(code, ctx);
  const shown = () => JSON.parse(JSON.stringify(vm.runInContext('allData().map(a=>a.code)', ctx)));
  assert.deepEqual(shown(), ['SK-0001'], 'closed without own data stay out of the map and the list');
  ctx.visited['SK-0002'] = { date: '2026-05-01' };
  ctx.flags['SK-0003'] = { want: true };
  ctx.photos['SK-0004'] = { pics: [{ url: 'x' }] };
  assert.deepEqual(shown(), ['SK-0001', 'SK-0002', 'SK-0003', 'SK-0004'], 'a landing, a flag or a photo keeps them');
  assert.equal(vm.runInContext("closedNote({closed:'2027-03-02'})", ctx), 'Zrušeno, už není ve zdroji (od 3/2027)');
  assert.equal(vm.runInContext('closedNote({closed:true})', ctx), 'Zrušeno, už není ve zdroji', 'closed by hand in CZ.json');
  assert.match(html, /closedNote:d=>'Closed, no longer in the source'\+\(d\?' \(since '\+d\+'\)':''\)/);
  assert.match(html, /if\(!isCustom&&a\.closed\) html\+=`<div class="closednote">\$\{esc\(closedNote\(a\)\)\}<\/div>`;/);
  // the markers follow the same rule, the temporary one is left alone
  assert.match(html, /function wantMarker\(a\)\{ return selCC\.includes\(a\.cc\)\?\(!a\.closed\|\|hasOwnData\(a\)\):alwaysMine&&isMine\(a\); \}/);
  assert.match(html, /if\(peek&&peek\.a\.code===a\.code\) return;/);
});

test('the card shows the ICAO code when it differs from ours, and the search finds it', () => {
  assert.match(html, /<div class="m">\$\{esc\(a\.code\)\}\$\{a\.icao\?' · ICAO: '\+esc\(a\.icao\):''\}/);
  assert.match(html, /return \[a\.code,a\.icao\?'ICAO: '\+a\.icao:'',a\.town/);
  const w = searchWorld(async () => ({ ok: true, json: async () => ({ v: 1, c: { FR: [['FR-X4026', 'Los Pozuelos', 'Ciudad Real', 'LEXX'], ['FR-0001', 'Gone', 'Town', '', 1]] } }) }));
  vm.runInContext('loadSearch()', w);
  return ticks().then(ticks).then(() => {
    const hits = JSON.parse(JSON.stringify(vm.runInContext("elsewhere('lexx','all')", w))).hits;
    assert.deepEqual(hits.map(h => h.code), ['FR-X4026'], 'by the ICAO code from the registry');
    assert.equal(vm.runInContext("searchText({name:'A',code:'SK-0001',town:'',icao:'LZAB'})", w).includes('lzab'), true);
    const gone = JSON.parse(JSON.stringify(vm.runInContext("elsewhere('gone','all')", w))).hits[0];
    assert.equal(gone.closed, true, 'a closed one is found too');
  });
});

test('a search finds closed airfields of the shown countries with a label, and opens them on a temporary marker', async () => {
  assert.match(searchCode, /function closedHits\(s,mode\)\{/);
  assert.match(searchCode, /filter\(a=>a\.closed&&!hasOwnData\(a\)&&searchText\(a\)\.includes\(s\)\)/);
  assert.match(searchCode, /if\(r\.closed\) meta\.append\(' ',el\('span','closedtag',t\('closedTag'\)\)\);/);
  assert.match(html, /\$\{a\.closed\?' <span class="closedtag">'\+esc\(t\('closedTag'\)\)\+'<\/span>':''\}/, 'and in the list for whoever has data');
  // a closed airfield of a shown country has no marker: it opens like one from another country
  const { ctx } = peekWorld(['CZ', 'FR']);
  await vm.runInContext("openElsewhere('FR','LFPG')", ctx);
  assert.ok(ctx.markers.LFPG && ctx.markers.LFPG._map === ctx.map, 'a temporary marker');
  assert.equal(ctx.opened, 'LFPG');
  // a landing on it meanwhile: when the card closes, the real marker takes over
  ctx.own.LFPG = true;
  ctx.markers.LFPG.fire('popupclose');
  assert.equal(ctx.added, 'LFPG');
});

test('grouping can be switched off in the country panel and is remembered', () => {
  assert.match(page, /<div class="cctop"><label class="ccgroup"><input type="checkbox" class="ccgroupcb" name="ccgroup" checked><span data-i data-t="ccGroup"><\/span><\/label><p class="ccmany" data-i data-t="ccMany" hidden><\/p>/);
  assert.match(html, /ccGroup:'Seskupovat letiště',ccMany:'Mnoho letišť – mapa může být pomalejší'/);
  assert.match(html, /ccGroup:'Group airfields',ccMany:'Many airfields – the map may be slower'/);
  // only "off" is stored, every storage access is guarded
  assert.match(html, /let grouping=true; try\{ grouping=localStorage\.getItem\(GROUPKEY\)!=='1'; \}catch\(e\)\{\}/);
  assert.match(html, /try\{ if\(on\) localStorage\.removeItem\(GROUPKEY\); else localStorage\.setItem\(GROUPKEY,'1'\); \}catch\(e\)\{\}/);
  assert.match(html, /MANY_FLAT=1500/);
  // every place that held the clusters goes through the layer of the current mode
  assert.match(html, /function ccLayer\(\)\{ return grouping\?clusterLayer\(\):flatLayer\(\); \}/);
  assert.equal(html.match(/clusterLayer\(\)/g).length, 2, 'clusterLayer only in its definition and ccLayer');
  assert.match(html, /function refreshClusters\(\)\{ if\(grouping&&/);
  // an open desktop card is opened again after the switch, never rebuilt with update()
  assert.match(html, /if\(open\._map\) popupOn\(open,a\);/);
  const doc = readFileSync(join(root, 'about.html'), 'utf8');
  assert.match(doc, /které lze v panelu Země vypnout/);
  assert.match(doc, /which you can switch off in the Countries panel/);
});

test('the photo button is in the app style, the input inside stays usable, no counter until the limit', () => {
  assert.match(html, /<label class="addphoto">\$\{t\('photoAdd'\)\}<input type="file" name="cphoto" accept="image\/\*" multiple class="cphoto"><\/label>/);
  assert.match(html, /<div class="photolimit">\$\{t\('photoLimit'\)\}<\/div>/);
  assert.ok(!/\(\$\{pics\.length\}\/\$\{MAXPH\}\)/.test(html), 'no (1/3) counter');
  assert.match(html, /photoAdd:'\+ Přidat fotku'/);
  assert.match(html, /photoLimit:'Dosažen limit fotek pro toto letiště'/);
  assert.match(html, /photoLimit:'Photo limit reached for this airfield'/);
  // hidden by opacity, not display:none, so it keeps focus and its label
  assert.match(page, /\.pop \.addphoto input\{position:absolute;inset:0;[^}]*opacity:0/);
  assert.match(page, /\.pop label\.addphoto:focus-within\{outline:/);
});

test('the desktop card stays in view below the country button, without ever rebuilding itself', () => {
  const fit = html.slice(html.indexOf('function fitPopup(pp){'), html.indexOf('// The popup is bound on first use.'));
  // update() would call the card function again and rebuild the card: runways reopen, photos reload, scroll jumps
  assert.ok(!/\.update\(\)/.test(fit), 'no popup.update() in fitPopup');
  assert.match(fit, /pp\._updateLayout\(\); pp\._updatePosition\(\);/);
  assert.match(readFileSync(join(root, 'vendor/leaflet/leaflet.js'), 'utf8'), /update:function\(\)\{this\._map&&\(this\._container\.style\.visibility="hidden",this\._updateContent\(\),this\._updateLayout\(\),this\._updatePosition\(\)/,
    'pinned Leaflet: update() rebuilds content, the layout steps exist');
  assert.match(fit, /const top=mr\.top\+popupTopRoom\(\)/);
  assert.match(html, /autoPanPaddingTopLeft:\[10,room\]/);
  assert.match(html, /maxHeight:Math\.max\(200,document\.getElementById\('map'\)\.clientHeight-room-60\)/);
  // only a real change of size fits again, once per frame; scrolling and toggling do not call it directly
  assert.match(html, /new ResizeObserver\(fit\)/);
  assert.match(html, /if\(w===fitW&&h===fitH\) return; fitW=w; fitH=h;/);
  assert.match(html, /if\(fitQueued\) return; fitQueued=true;/);
  assert.ok(!/addEventListener\('load',fit\)/.test(html), 'photos loading no longer trigger a rebuild loop');
  assert.ok(!/addEventListener\('scroll',[^)]*fit/.test(html), 'scrolling inside the card never fits');
  const toggle = html.slice(html.indexOf("det.addEventListener('toggle'"), html.indexOf("const cb=d.querySelector('.landed-cb')"));
  assert.ok(!/fit\(\)|refreshCard|setPopupContent/.test(toggle), 'opening or closing the runways never redraws the card');
  assert.match(html, /m\.setPopupContent\(\(\)=>popup\(a\)\); fitPopup\(m\.getPopup\(\)\);/);
});

test('my location is read once, only after a tap, never watched, stored or sent; home fits the home country', () => {
  assert.equal((html.match(/navigator\.geolocation\.getCurrentPosition/g) || []).length, 1);
  assert.ok(!/watchPosition/.test(html), 'no tracking');
  const fn = html.slice(html.indexOf('function locateMe()'), html.indexOf('// Home: the whole home country'));
  assert.ok(!/localStorage|fetch|backend|sendBeacon/.test(fn), 'the position stays in the page');
  assert.match(html, /\['locbtn','◎',locateMe\],\['homebtn','⌂',goHome\]/);
  assert.match(html, /b\.setAttribute\('aria-label',t\(k\)\)/);
  for (const k of ["locate:'Moje poloha'", "locate:'My location'", "goHome:'Zobrazit domovskou zemi'", "goHome:'Show home country'", 'locDenied:', 'locNone:', 'locSlow:']) assert.ok(html.includes(k), k);
  assert.match(html, /e&&e\.code===1\?'locDenied'/);
  assert.match(html, /map\.fitBounds\(pts,\{padding:\[30,30\]\}\)/);
  // the privacy notice says so in both languages, and the about page lists it
  const privacy = readFileSync(join(root, 'privacy.html'), 'utf8');
  assert.match(privacy, /Polohu zjišťujeme jen\s+po klepnutí na tlačítko Moje poloha/);
  assert.match(privacy, /We find your location\s+only when you tap My location/);
  const about = readFileSync(join(root, 'about.html'), 'utf8');
  assert.match(about, /Moje poloha a návrat na domovskou zemi/);
});

// --- photo viewer: its own zoom, the page never zooms ---
const viewerJs = readFileSync(join(root, 'viewer.js'), 'utf8');
test('the photo viewer zooms the photo itself, never the page, and resets on closing and on the next photo', () => {
  assert.match(page, /#lightbox\{[^}]*touch-action:none/, 'the browser does not zoom the page in the viewer');
  assert.match(page, /#lightbox img\{[^}]*transform-origin:0 0;touch-action:none/);
  const vp = page.match(/<meta name="viewport" content="([^"]+)">/)[1];
  assert.ok(!/maximum-scale|user-scalable/.test(vp));
  assert.ok(!/document\.body\.style|documentElement\.style|body\.classList|visualViewport/.test(viewerJs), 'the viewer never touches the page');
  assert.match(viewerJs, /const MAX=5, SLACK=80/);
  assert.match(viewerJs, /ns=Math\.max\(1,Math\.min\(MAX,ns\)\)/);
  assert.match(viewerJs, /function show\(\)\{ reset\(\);/, 'the next photo starts at 1x');
  assert.match(viewerJs, /isOpen=false; lb\.classList\.remove\('on'\); reset\(\);/, 'closing resets the zoom');
  assert.match(viewerJs, /function settle\(anim\)\{[^\n]*x=clampTo\(x,cx\); y=clampTo\(y,cy\);/, 'settles back to the edge');
  assert.match(viewerJs, /layer=Sheets\.layer\(\(\)=>close\(true\)\);/, 'the back gesture closes it');
  assert.match(viewerJs, /if\(e\.target===lb\) close\(\);/, 'only the dark background closes it, not the photo');
  assert.match(viewerJs, /addEventListener\('wheel',e=>\{[^\n]*\n\s*if\(!isOpen\) return; e\.preventDefault\(\);/);
  assert.match(viewerJs, /\{passive:false\}/);
  // controls outside the photo, above it
  assert.match(page, /<div id="lightbox"><img alt="" draggable="false"><button type="button" class="lbclose"/);
  assert.match(page, /#lightbox button,#lightbox \.lbcnt\{z-index:2\}/);
  // the hint once, only on touch screens
  assert.match(viewerJs, /matchMedia\('\(pointer: coarse\)'\)/);
  assert.match(viewerJs, /seen=localStorage\.getItem\(HINTKEY\)==='1'; localStorage\.setItem\(HINTKEY,'1'\);/);
  assert.match(html, /photoHint:'Přibližte dvěma prsty, dvojité klepnutí vrátí'/);
  // full size through the links the app already has, no new address
  assert.match(html, /openLightbox\(getPics\(a\)\.map\(p=>p\.url\)/);
  assert.match(readFileSync(join(root, 'sw.js'), 'utf8'), /'\.\/viewer\.js'/);
});

test('every photo shows its state, the card is redrawn after an upload, new photos are private', () => {
  assert.match(html, /refreshOpenCard\(\); \/\/ the photo now has its state button/);
  assert.match(html, /accountBase=s\.base; accountPhotos=s\.photoIds; saveBase\(\);\n\s*refreshOpenCard\(\);/);
  assert.match(html, /if\(account&&!p\.id\) return `<span class="picstate up" role="status">/, 'uploading state');
  assert.match(html, /aria-label="\$\{esc\(lbl\)\}"/, 'the button says what a tap does');
  assert.match(html, /picUploading:'nahrávám…'/);
  // a new photo is a plain {url}: private until published, and the upload never sends is_public
  assert.match(html, /const pic=\{url:durl\};/);
  const backend = readFileSync(join(root, 'backend.js'), 'utf8');
  assert.match(backend, /from\('photos'\)\.upsert\(\{ id, airfield_code, custom_airfield_id \}/);
  assert.ok(!/upsert\(\{[^}]*is_public/.test(backend), 'no is_public on upload');
});

test('my log: landing, note and photos under one heading, each photo with a sharing label', () => {
  const card = html.slice(html.indexOf('function popup(a){'), html.indexOf('function openLightbox('));
  assert.ok(card.indexOf('<section class="diary">') < card.indexOf('landed-cb') && card.indexOf('landed-cb') < card.indexOf('class="gal"'),
    'heading, then the landing, then the photos');
  assert.match(html, /diary:'Můj deník'/); assert.match(html, /diary:'My log'/);
  // the label is a real button: pressed state, a label that says what a tap does, the disabled reason
  assert.match(card, /<button type="button" class="share\$\{on\?' on':''\}\$\{off\?' off':''\}" data-i="\$\{i\}" aria-pressed="\$\{on\}"\$\{off\?' aria-disabled="true"':''\}/);
  assert.match(card, /const on=!!p\.pub, off=!on&&!!why/, 'a shared photo always says so and can always stop');
  for (const k of ["shareOn:'Sdíleno'", "shareOff:'Jen já'", "shareDo:'Sdílet fotku s piloty'", "shareUndo:'Zrušit sdílení fotky'",
    "shareOn:'Shared'", "shareOff:'Only me'", "shareDo:'Share photo with pilots'", "shareUndo:'Stop sharing photo'",
    "shareConfirm:'Fotku uvidí všichni, i nepřihlášení, s tvou přezdívkou.'",
    "shareNoLanding:'Sdílet můžeš po zapsání přistání.'", "shareNoAccount:'Sdílet můžeš s účtem a přezdívkou.'",
    "shareCustom:'Fotky vlastních ploch zůstávají soukromé.'"]) assert.ok(html.includes(k), k);
  // sharing asks first, stopping does not; a blocked share tells why
  assert.match(card, /const why=!p\.pub&&shareBlock\(a\); if\(why\)\{ chipTip\(b,t\(why\)\); return; \}/);
  assert.match(card, /if\(!p\.pub&&!confirm\(t\('shareConfirm'\)\)\) return;/);
  const block = html.slice(html.indexOf('function shareBlock(a){'), html.indexOf('async function setPhotoShared'));
  assert.ok(block.indexOf("'shareCustom'") < block.indexOf("'shareNoAccount'") && block.indexOf("'shareNoAccount'") < block.indexOf("'shareNoLanding'"));
  assert.match(block, /window\.authNickname&&window\.authNickname\(\)/, 'a nickname is needed');
  // 44 px target, small visible label, a 2 px frame in the app's green on a shared photo
  assert.match(page, /\.pop \.gal button\.share\{[^}]*min-width:44px;min-height:44px/);
  assert.match(page, /\.pop \.gal button\.share span\{[^}]*font:600 11px/);
  assert.match(page, /\.pop \.gal div\.shared\{outline:2px solid var\(--done\)/);
});

test('one name everywhere: MyLandings in the manifest, on the iPhone home screen and in every page title', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));
  assert.equal(manifest.name, 'MyLandings');
  assert.equal(manifest.short_name, 'MyLandings');
  assert.match(page, /<meta name="apple-mobile-web-app-title" content="MyLandings">/);
  assert.match(page, /<title>MyLandings – deník přistání<\/title>/);
  for (const f of ['index.html', 'about.html', 'privacy.html', 'terms.html', 'admin.html']) {
    assert.match(readFileSync(join(root, f), 'utf8'), /<title>MyLandings[ ·–]/, f);
  }
  assert.ok(!/Kde jsem přistál|Přistání"/.test(page.slice(0, page.indexOf('</head>'))), 'the old names are gone from the head');
});

test('the app and the about page describe themselves the same way, the about page says "My logbook"', () => {
  const desc = 'MyLandings – deník přistání pro piloty. Mapa letišť a ploch SLZ v Česku a Evropě, záznamy přistání, fotky a hodnocení letišť od pilotů.';
  assert.ok(desc.length <= 160, 'about 150 characters');
  for (const f of ['index.html', 'about.html']) {
    const html = readFileSync(join(root, f), 'utf8');
    assert.equal((html.match(/<meta name="description" content="([^"]*)">/) || [])[1], desc, f);
    assert.ok(html.indexOf('<meta name="description"') < html.indexOf('</head>'), f);
  }
  const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));
  assert.equal(manifest.description, 'MyLandings – a landing logbook for pilots: map of airfields in Czechia and Europe, landing records, photos and airfield ratings from pilots.');
  const about = readFileSync(join(root, 'about.html'), 'utf8');
  assert.ok(about.includes('<h3>Můj deník</h3>') && about.includes('<h3>My logbook</h3>'));
  assert.ok(!/Moje lety|My flying/.test(about));
});

test('the about page opens with landings and visited airfields, in both languages', () => {
  const about = readFileSync(join(root, 'about.html'), 'utf8').replace(/\s+/g, ' ');
  assert.ok(about.includes('<p>MyLandings je aplikace pro piloty, kteří chtějí mít všechna svá přistání a navštívená letiště přehledně na jednom místě.'));
  assert.ok(about.includes('<p>MyLandings is an app for pilots who want to keep all their landings and visited airfields neatly in one place.'));
  assert.ok(!/své lety přehledně|their flying neatly/.test(about), 'the old wording is gone');
});

test('the privacy notice and the about page describe airfield ratings in both languages', () => {
  const privacy = readFileSync(join(root, 'privacy.html'), 'utf8').replace(/\s+/g, ' ');
  const about = readFileSync(join(root, 'about.html'), 'utf8').replace(/\s+/g, ' ');
  for (const s of ['datum vašeho posledního přistání na tomto letišti (u hodnocení se zobrazuje měsíc a rok)',
    'the date of your last landing at that airfield (the rating shows the month and year)',
    'Rozepsané hodnocení zůstane v prohlížeči', 'A rating you have started stays in your browser',
    'znění nahlášeného komentáře nebo hodnocení', 'Účet, záznamy a hodnocení:', 'Account, records and ratings:',
    '(hodnocení letišť)', '(airfield ratings)']) assert.ok(privacy.includes(s), s);
  for (const s of ['Hodnocení letišť – hvězdičky', 'Airfield ratings – stars', 'Můj deník –', 'My log –',
    'vybavením letiště, sdílenými fotkami', 'kromě sdílení a hodnocení', 'except sharing and rating']) assert.ok(about.includes(s), s);
  assert.ok(!/Komentáře, veřejné nebo soukromé|Comments, public or private/.test(about), 'public comments are gone');
});

test('From pilots: hidden buttons stay hidden, the report flag sits on the right', () => {
  assert.ok(page.includes('.pop .showmore[hidden]{display:none}'), 'display:block would show "Show 0 more"');
  assert.ok(page.includes('.pop .rvh>div:not(.commreport){flex:1;min-width:0}'));
});

test('facility counts: a green badge on the icon, the right Czech and English forms for screen readers', () => {
  const T = vm.runInNewContext(`(${html.slice(html.indexOf('{', html.indexOf('const T=')), html.indexOf('\n};', html.indexOf('const T=')) + 2)})`);
  const cs = T.cs.factConfirmed, en = T.en.factConfirmed;
  assert.equal(cs('WC', 1), 'WC, potvrdil 1 pilot');
  assert.equal(cs('WC', 3), 'WC, potvrdili 3 piloti');
  assert.equal(cs('WC', 4), 'WC, potvrdili 4 piloti');
  assert.equal(cs('WC', 5), 'WC, potvrdilo 5 pilotů');
  assert.equal(cs('WC', 12), 'WC, potvrdilo 12 pilotů');
  assert.equal(en('Toilets', 1), 'Toilets, confirmed by 1 pilot');
  assert.equal(en('Toilets', 3), 'Toilets, confirmed by 3 pilots');
  assert.match(page, /\.pop \.fxgrid \.ring\{position:relative;/);
  // small, only informative: a 16 px circle, 10 px digits, an oval from two digits
  assert.ok(page.includes('.pop .fxgrid .fxn{position:absolute;top:-4px;right:-7px;box-sizing:border-box;min-width:16px;height:16px;padding:0 3px;border-radius:8px;border:1.5px solid #fff;background:var(--done);color:#fff;font:700 10px/13px Barlow,sans-serif;'));
  assert.match(page, /--done:#1E7B4B/);
});

test('a public review shows the month and year of the visit, 11/2026 in both languages', () => {
  const fmt = vm.runInNewContext(`(${html.match(/fmtMonth:(m=>\{[^}]*\})/)[1]})`);
  assert.equal(fmt('2026-11'), '11/2026');
  assert.equal(fmt('2026-03'), '3/2026');
});

test('a blocked or failed share is told in a bubble at the label, inside the card, read out politely', () => {
  const card = html.slice(html.indexOf("d.querySelectorAll('.share')"), html.indexOf("d.querySelectorAll('.rmpic')"));
  assert.match(card, /if\(why\)\{ chipTip\(b,t\(why\)\); return; \}/);
  assert.match(card, /b\.disabled=false; chipTip\(b,t\(err&&err\.code==='P0001'\?'commLimit':'commFail'\)\); return;/);
  assert.ok(!/status\(/.test(card), 'nothing about sharing goes to the status line');
  const tip = html.slice(html.indexOf('function chipTip('), html.indexOf('function shareBlock('));
  assert.match(tip, /tip\.setAttribute\('role','status'\); tip\.setAttribute\('aria-live','polite'\)/);
  assert.match(tip, /btn\.closest\('\.diary'\)/, 'inside My log');
  assert.match(tip, /Math\.min\(260,br\.width-8\)/, 'never wider than the card');
  assert.match(tip, /Math\.max\(0,Math\.min\(br\.width-w,cx-w\/2\)\)/, 'never past its edges');
  assert.match(tip, /timer=setTimeout\(off,4000\)/);
  assert.match(tip, /addEventListener\('pointerdown',down,true\)/, 'a tap elsewhere closes it');
  assert.match(tip, /msg\.textContent=text;/, 'text only');
  assert.match(page, /\.pop \.diary\{[^}]*position:relative\}/);
  assert.match(page, /\.pop \.chiptip\{position:absolute;/);
});

test('with a mouse the account button is as tall as the CZ/EN switch; touch keeps 44 px', () => {
  const fine = page.slice(page.indexOf('@media (pointer:fine) and (min-width:761px){'));
  assert.match(fine, /\.acctbtn\{position:relative;min-width:0;min-height:28px;height:28px;[^}]*border-radius:6px;font:600 12px Barlow/);
  assert.match(page, /\.lang button\{font:600 12px Barlow,sans-serif;padding:6px 9px;/, 'the switch it follows');
  assert.match(page, /\.lang\{display:flex;flex:0 0 auto;border:1px solid var\(--line\);border-radius:6px;/);
  assert.match(fine, /\.acctbtn \.acctav\{width:20px;height:20px;/);
  assert.match(fine, /header\{box-sizing:border-box;min-height:60px\}/, 'the logo keeps some air');
  assert.match(page, /@media \(pointer:fine\) and \(min-width:761px\) and \(any-pointer:coarse\)\{\n  \.acctbtn::after\{content:'';position:absolute;left:0;right:0;top:-8px;bottom:-8px\}/, '28 + 2 × 8 = 44 px');
  assert.match(page, /\.acctbtn\{[^}]*min-width:44px;min-height:44px;/, 'everywhere else 44 px');
});

test('deleting a photo asks first, a shared one says it leaves From pilots too', () => {
  const rm = html.slice(html.indexOf("d.querySelectorAll('.rmpic')"));
  assert.match(rm, /if\(!confirm\(t\(gone\.pub\?'photoDelShared':'photoDelConfirm'\)\)\) return;\n\s*setPics/);
  assert.match(html, /photoDelConfirm:'Smazat fotku z deníku\?'/);
  assert.match(html, /photoDelConfirm:'Delete the photo from your log\?'/);
});

test('the date field is as wide as the note field everywhere', () => {
  assert.match(page, /\.pop input\[type=date\],\.pop input\[type=text\],\.pop textarea\{display:block;width:100%;max-width:100%;min-width:0;box-sizing:border-box;/);
  assert.match(page, /\.pop input\[type=date\]\{-webkit-appearance:none;appearance:none;/);
});
