/* The daily schedule of all three games over many years: every date gets its own puzzle, and none comes back on the same date a year later. Prints no answers. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(require('node:path').join(__dirname, '..', name), 'utf8');

const day = read('shell.js').match(/const now=new Date\(\)[\s\S]*?\nconst DAY=.*\n/)[0];
const rules = read('scenery.js');
const start = rules.indexOf('const slot='), source = rules.slice(start, rules.indexOf('/* ---------- scene and photo'));
const unscramble = b64 => { let s = 20261217; return JSON.parse(Buffer.from(b64, 'base64').map(b => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return b ^ (s >>> 24); }).toString()); };
const data = name => unscramble(read(name).match(/="([^"]*)"/)[1]);
const {W, FIX} = data('words.js'), cross = data('crosswords.js'), seeds = data('seedwords.js');
const script = new vm.Script(`(()=>{const mod=(a,b)=>((a%b)+b)%b;${day}${source};return {DAY,slot,daily,turn,cross:todays(cross),seeds:todays(seeds)}})()`);
const on = date => script.runInNewContext({W, FIX, cross, seeds, Date: class extends Date { constructor(...a) { super(...(a.length ? a : [date])); } }});

const stem = w => w.toLowerCase().replace(/([^s])s$/, '$1');
const text = (p, isSeed) => (isSeed ? [p.earth, p.clue, p.fact] : [...Object.entries(p.clues).flatMap(([w, k]) => [w, cross.clues[w][k]]), typeof p.fact === 'number' ? W[p.fact][1] : p.fact]).join(' ');
const last = {cross: new Map(), seeds: new Map(), daily: new Map()}, byDate = {cross: new Map(), seeds: new Map()};
let count = 0, previous = -1, gap = Infinity;
for (let d = new Date(2026, 11, 24, 12); d.getFullYear() < 2037; d.setDate(d.getDate() + 1)) {
  const t = on(new Date(d)), special = String(t.slot) in cross.special;
  if (previous >= 0) assert.equal(t.DAY, previous + 1, 'the shared number goes up by one a day');
  previous = t.DAY;
  assert.equal(String(t.slot) in seeds.special, special, 'both games have the same special dates');
  assert.equal(String(t.slot) in FIX, special, 'and so does the daily word');
  for (const game of ['cross', 'seeds']) {
    const p = t[game];
    assert(!byDate[game].get(t.slot)?.includes(p) || special, 'no puzzle comes back on the same date');
    if (special) assert(!byDate[game].get(t.slot)?.slice(-2).includes(p), 'special dates take turns');
    byDate[game].set(t.slot, [...byDate[game].get(t.slot) || [], p]);
    if (!special) { if (last[game].has(p)) gap = Math.min(gap, count - last[game].get(p)); last[game].set(p, count); }
    const answer = stem(W[t.daily][0]);
    assert(!text(p, game === 'seeds').toLowerCase().split(/[^a-z]+/).some(w => stem(w) === answer) || special, `${game}, day ${t.DAY + 1}: gives away the daily word`);
  }
  count++;
}
assert(gap >= 731, 'two years between repeats: ' + gap);
console.log(`Schedule checks passed: ${count} days, at least ${gap} days before a puzzle repeats`);
