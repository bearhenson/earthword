/* The launcher's "played today" labels, and that every page shares the same header and is in the phone preview. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(require('node:path').join(__dirname, '..', name), 'utf8');

const source = read('index.html').match(/const read=[\s\S]*?(?=const paint=)/)[0] + ';STATUS';
const DAY = 356;
function status(id, saved) {
  return vm.runInNewContext(source, {DAY, localStorage: {getItem: () => typeof saved === 'string' ? saved : JSON.stringify(saved ?? null)}})[id]()[0];
}
assert.equal(status('goWord'), 'Play');
assert.equal(status('goWord', 'not json'), 'Play');
assert.equal(status('goWord', {day: 356, guesses: ['OCEAN']}), 'Keep going · 1 guess');
assert.equal(status('goWord', {day: 355, last: 355, guesses: ['OCEAN']}), 'Play', "yesterday's game does not count");
assert.equal(status('goWord', {day: 356, last: 356, guesses: ['OCEAN', 'CORAL']}), '✓ Done today');
assert.equal(status('goCross', {day: 356, cells: Array(25).fill('')}), 'Play');
assert.equal(status('goCross', {day: 356, cells: ['A']}), 'Keep going');
assert.equal(status('goCross', {day: 356, cells: ['A'], done: true}), '✓ Done today');
assert.equal(status('goCross', {day: 355, cells: ['A'], done: true}), 'Play');
assert.equal(status('goSeed', {day: 356, found: []}), 'Play');
assert.equal(status('goSeed', {day: 356, found: ['a', 'b']}), 'Keep growing · 2 words');
assert.equal(status('goSeed', {day: 356, found: [], shown: true}), '✓ Done today');
assert.equal(status('goSeed', {day: 355, found: ['a'], shown: true}), 'Play');

const preview = read('tools/serve.py');
for (const page of ['index.html', 'word.html', 'crossword.html', 'seeds.html']) {
  const html = read(page);
  assert.ok(html.includes('<link rel="stylesheet" href="shell.css">') && html.includes('<script src="shell.js"></script>'), page + ' shares the header and pop-ups');
  assert.ok(html.includes('<template id="guide">') && /<body data-title="[^"]+"/.test(html), page + ' gives its title and How to play');
  for (const [, file] of [[, page], ...html.matchAll(/(?:src|href)="([\w-]+\.(?:html|js|css))"/g)]) assert.ok(preview.includes(`'${file}'`), file + ' is in the phone preview');
}
/* Every page shows the same background: the scene and photo that scenery.js picks from the date and the daily word. */
for (const page of ['index.html', 'word.html', 'crossword.html', 'seeds.html']) {
  const html = read(page);
  assert.ok(html.includes('<script src="words.js"></script>\n<script src="scenery.js"></script>') && html.includes('id="photo"') && html.includes('id="credit"'), page + ' has the shared photo and its credit');
  assert.ok(/showPhoto\(pickPhoto\(daily\)\)|showScene\(daily,false\)/.test(html), page + " shows today's scene");
}
console.log('Launcher and shared page checks passed');
