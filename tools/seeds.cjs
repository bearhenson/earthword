#!/usr/bin/env node
/* Open and save seedwords.js: the Seed Letters puzzles, scrambled like words.js.

  node tools/seeds.cjs open   unscramble seedwords.js into seedwords.json to edit
  node tools/seeds.cjs save   check seedwords.json, scramble it back and delete it
  node tools/seeds.cjs check  check the saved puzzles

Never commit seedwords.json: it holds the answers. It is a list of puzzles, one a day in turn:
  {"earth": the seven-letter Earth word, "seed": the letter every word must use, "clue", "fact",
   "words": everyday words, "wild": rarer words that also count}
Both word lists are picked by hand for families, not copied from a dictionary. */
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const JS = path.join(__dirname, '../seedwords.js'), PLAIN = path.join(__dirname, '../seedwords.json');
const HEAD = "/* Seed Letters puzzles, scrambled so the source doesn't spoil them. Edit with tools/seeds.cjs, not here. */\n";

/* The same steps as scramble() in tools/words.py; doing it twice gives the original. */
const scramble = bytes => {
  let s = 20261217;
  return Buffer.from(bytes).map(b => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return b ^ (s >>> 24); });
};
const load = () => JSON.parse(scramble(Buffer.from(fs.readFileSync(JS, 'utf8').match(/SEEDS="([^"]*)"/)[1], 'base64')).toString());

const check = puzzles => {
  for (const p of puzzles) {
    assert(/^[a-z]{7}$/.test(p.earth) && new Set(p.earth).size === 7, `${p.earth}: needs seven different letters`);
    assert(p.earth.includes(p.seed) && p.seed.length === 1, `${p.earth}: the seed letter isn't in it`);
    assert(p.fact && p.clue && !p.clue.toLowerCase().includes(p.earth), `${p.earth}: clue or fact is missing or gives it away`);
    assert(p.words.includes(p.earth), `${p.earth}: missing from its own words`);
    const all = [...p.words, ...p.wild];
    assert.equal(new Set(all).size, all.length, `${p.earth}: a word is listed twice: ${all.filter((w, i) => all.indexOf(w) !== i)}`);
    const bad = all.filter(w => w.length < 3 || !w.includes(p.seed) || [...w].some(c => !p.earth.includes(c)));
    assert.deepEqual(bad, [], `${p.earth}: words that don't fit the letters`);
    assert(p.words.join('').length >= 110, `${p.earth}: too few everyday words to reach full bloom comfortably`);
  }
  console.log(`${puzzles.length} puzzles are fine: ${puzzles.map(p => p.words.length).join(', ')} everyday words.`);
};

const cmd = process.argv[2];
if (cmd === 'open') fs.writeFileSync(PLAIN, JSON.stringify(load(), null, 1) + '\n');
else if (cmd === 'save') {
  const puzzles = JSON.parse(fs.readFileSync(PLAIN, 'utf8'));
  check(puzzles);
  fs.writeFileSync(JS, `${HEAD}var SEEDS="${scramble(Buffer.from(JSON.stringify(puzzles))).toString('base64')}";\n`);
  fs.unlinkSync(PLAIN);
} else if (cmd === 'check') check(load());
else { console.error('Use open, save or check; see the top of this file.'); process.exit(1); }
