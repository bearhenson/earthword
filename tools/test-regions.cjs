/* Home regions: every neighbour and quest is complete, typed places find the right region, and nothing local names the daily word. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const {REGIONS, findPlace, neighbourFor, localQuest} = vm.runInNewContext(read('regions.js') + ';({REGIONS,findPlace,neighbourFor,localQuest})');

const ids = new Set();
for (const r of REGIONS) {
  assert.ok(r.id && r.icon && r.name && r.line && !ids.has(r.id));
  ids.add(r.id);
  assert.ok(r.neighbours.length >= 14 && r.quests.length >= 4, r.name + ' has enough to meet and do');
  for (const n of r.neighbours) {
    assert.ok(n.art && n.name && n.fact && n.look && n.wiki && !ids.has(n.id), n.id + ' is complete, with an id of its own');
    ids.add(n.id);
    const [who, licence, licenceUrl, page] = n.photo;
    assert.ok(who && (/^CC BY(-SA)? \d\.\d$/.test(licence) && licenceUrl.startsWith('https://creativecommons.org/') || licence === 'Public domain'), n.id + ' has a free photo with credit');
    assert.ok(page.startsWith('https://commons.wikimedia.org/wiki/File:'), n.id + ' links to its photo');
    assert.ok(fs.statSync(path.join(__dirname, '../neighbours', n.id + '.jpg')).size < 150e3, n.id + ' has a small photo');
  }
  for (const q of r.quests) assert.ok(/^[bc]$/.test(q[0]) && q[1] && q[2]);

  /* Two weeks of days meet every neighbour once, and every quest turns up. */
  const days = [...r.neighbours.keys()].map(i => i + 360), never = /(?!)/;
  assert.equal(new Set(days.map(d => neighbourFor(r, d, never).id)).size, r.neighbours.length);
  assert.equal(new Set(days.concat(days.map(d => d + 14)).map(d => localQuest(r, d, never)?.[3]).filter(Boolean)).size, r.quests.length);
  for (const n of r.neighbours) for (const d of days) assert.ok(!neighbourFor(r, d, new RegExp(n.name, 'i')).name.includes(n.name), 'a neighbour that names the word is skipped');
}
assert.equal(localQuest(REGIONS[0], 361, /(?!)/), null, 'most days keep the shared quest');

const at = t => { const f = findPlace(t); return f && f[0].id + ':' + f[1]; };
for (const [typed, want] of [
  ['Seattle', 'pnw:Seattle, Washington'], [' seattle, WA ', 'pnw:Seattle, Washington'], ['Seattle, Washington, USA', 'pnw:Seattle, Washington'],
  ['portland or', 'pnw:Portland, Oregon'], ['Vancouver', 'pnw:Vancouver, British Columbia'], ['Vancouver, WA', 'pnw:Vancouver, Washington'],
  ['Vancouver BC Canada', 'pnw:Vancouver, British Columbia'], ['Mt. Vernon', 'pnw:Mount Vernon, Washington'], ['Eureka, CA', 'pnw:Eureka, California'],
  ['98101', 'pnw:98101'], ['v6b 1a1', 'pnw:V6B1A1'], ['Pacific Northwest', 'pnw:Pacific Northwest'], ['Oregon', 'pnw:Oregon'],
  ['Portland, Maine', null], ['Washington DC', null], ['Vancouver, Oregon', null], ['Leeds', null], ['10001', null], ['V1Y 1A1', null], ['', null], ['<b>', null], ['constructor', null]
]) assert.equal(at(typed), want, typed);
console.log('Home region checks passed');
