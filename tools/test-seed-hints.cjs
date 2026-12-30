/* The Show hints grid: every count agrees with all the puzzle's everyday words, found or not. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../seeds.html'), 'utf8').match(/const showHints=[\s\S]*?(?=\nconst showAll=)/)[0];

const els = {};
const words = ['egg', 'eggs', 'glen', 'gone', 'gong', 'longest'];
vm.runInNewContext(source + ';showHints()', {$: id => els[id] ??= {}, pz: {words}, open: id => assert.equal(id, '#hintsOver')});
const rows = els['#gridBox'].innerHTML.split('<tr>').slice(1).map(r => r.replace(/<span class="sr">.*?<\/span>/g, '').match(/<t[hd][^>]*>[^<]*/g).map(c => c.replace(/.*>/, '')));
assert.deepEqual(rows, [
  ['', '3', '4', '7', 'Total'],
  ['E', '1', '1', '0', '2'],
  ['G', '0', '3', '0', '3'],
  ['L', '0', '0', '1', '1'],
  ['Total', '1', '4', '1', '6']]);
assert.deepEqual(els['#pairs'].innerHTML.match(/<span>[^<]*/g).map(s => s.slice(6)), ['EG 2', 'GL 1', 'GO 2', 'LO 1']);
console.log('Seed Letters hint checks passed');
