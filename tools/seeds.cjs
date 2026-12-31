#!/usr/bin/env node
/* Open and save seedwords.js: the Seed Letters puzzles, scrambled like words.js.

  node tools/seeds.cjs open   unscramble seedwords.js into seedwords.json to edit
  node tools/seeds.cjs save   check seedwords.json, scramble it back and delete it
  node tools/seeds.cjs check  check the saved puzzles

Never commit seedwords.json: it holds the answers. It is
  {"puzzles": [{"earth": the Earth word, made of exactly seven different letters, "seed": the letter every word must use, "clue", "fact"}, ...],
   "special": {"calendar date slot, as in scenery.js": [puzzles], ...},
   "words": the words each puzzle counts, "wild": rarer ones the game calls Bonus words}, both shared by all puzzles
"puzzles" turns with the daily words, one a day, so it must stay as long as their rotation, and moving a puzzle changes its date.
"words" are picked by hand for families to recognise, so put a familiar word there, not in "wild". The wild ones also passed a spelling dictionary and a filter for rude words. */
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const JS = path.join(__dirname, '../seedwords.js'), PLAIN = path.join(__dirname, '../seedwords.json');
const HEAD = "/* Seed Letters puzzles, scrambled so the source doesn't spoil them. Edit with tools/seeds.cjs, not here. */\n";

/* The same steps as scramble() in tools/words.py; doing it twice gives the original. */
const scramble = bytes => {
  let s = 20261217;
  return Buffer.from(bytes).map(b => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return b ^ (s >>> 24); });
};
const load = () => JSON.parse(scramble(Buffer.from(fs.readFileSync(JS, 'utf8').match(/SEEDS="([^"]*)"/)[1], 'base64')).toString());

const check = ({puzzles, special, words, wild}) => {
  const daily = JSON.parse(scramble(Buffer.from(fs.readFileSync(path.join(__dirname, '../words.js'), 'utf8').match(/EARTHWORD="([^"]*)"/)[1], 'base64')).toString());
  const rotation = daily.W.length - Object.keys(daily.FIX).length;
  assert.equal(puzzles.length, rotation, 'one puzzle for each daily word in the rotation');
  const all = [...words, ...wild], pairs = new Set(), everyday = new Set(words);
  assert.equal(new Set(all).size, all.length, 'a word is listed twice');
  assert(all.every(w => /^[a-z]{3,12}$/.test(w)), 'words are 3 to 12 small letters');
  for (const p of [...puzzles, ...Object.values(special).flat()]) {
    const set = [...new Set(p.earth)].sort().join('');
    assert(set.length === 7 && p.seed.length === 1 && set.includes(p.seed), `${p.earth}: needs seven different letters, one of them the seed`);
    assert(!pairs.has(set + p.seed), `${p.earth}: the same letters and seed are used twice`);
    pairs.add(set + p.seed);
    assert(p.fact && p.clue && !p.clue.toLowerCase().includes(p.earth), `${p.earth}: clue or fact is missing or gives it away`);
    assert(everyday.has(p.earth), `${p.earth}: missing from the everyday words`);
    const drops = words.filter(w => w.includes(p.seed) && [...w].every(c => set.includes(c))).join('').length;
    assert(drops >= 96, `${p.earth}: too few everyday words to reach full bloom comfortably`);
  }
  console.log(`${puzzles.length} puzzles are fine.`);
};

const cmd = process.argv[2];
if (cmd === 'open') fs.writeFileSync(PLAIN, JSON.stringify(load(), null, 1) + '\n');
else if (cmd === 'save') {
  const data = JSON.parse(fs.readFileSync(PLAIN, 'utf8'));
  check(data);
  fs.writeFileSync(JS, `${HEAD}var SEEDS="${scramble(Buffer.from(JSON.stringify(data))).toString('base64')}";\n`);
  fs.unlinkSync(PLAIN);
} else if (cmd === 'check') check(load());
else { console.error('Use open, save or check; see the top of this file.'); process.exit(1); }
