/* The Show hints grid: every count agrees with all the puzzle's everyday words, found or not, and only found words are named. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../seeds.html'), 'utf8').match(/const showHints=[\s\S]*?(?=\nconst showAll=)/)[0];

const els = {};
const words = ['egg', 'eggs', 'glen', 'gone', 'gong', 'longest'];
vm.runInNewContext(source + ';showHints()', {$: id => els[id] ??= {}, pz: {words, wild: ['ogle', 'tong', 'tongs']}, found: ['gong', 'tongs', 'gone', 'eggs', 'ogle'], open: id => assert.equal(id, '#hintsOver')});
const rows = els['#gridBox'].innerHTML.split('<tr>').slice(1).map(r => r.replace(/<span class="sr">.*?<\/span>/g, '').match(/<t[hd][^>]*>[^<]*/g).map(c => c.replace(/.*>/, '')));
assert.deepEqual(rows, [
  ['', '3', '4', '7', 'Total'],
  ['E', '1', '1', '0', '2'],
  ['G', '0', '3', '0', '3'],
  ['L', '0', '0', '1', '1'],
  ['Total', '1', '4', '1', '6']]);
assert.deepEqual(els['#pairs'].innerHTML.match(/<span>.*?<\/i>/g).map(s => s.replace(/<\/span>/, ': ').replace(/<.*?>/g, '')), ['EG 1 of 2: eggs', 'GL 0 of 1: ', 'GO 2 of 2: gone, gong', 'LO 0 of 1: ', 'OG: ogle 🦋', 'TO: tongs 🦋']);
assert.equal(els['#wildP'].hidden, false);
console.log('Seed Letters hint checks passed');
