const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const js = fs.readFileSync(require('node:path').join(__dirname, '../shell.js'), 'utf8');
const source = js.match(/const dialogTab=[\s\S]*?\n\naddEventListener/)[0].replace(/\n\naddEventListener$/, '') + ';dialogTab';
const document = {activeElement: null};
const controls = [true, true, false].map(visible => ({
  tabIndex: 0,
  getClientRects: () => visible ? [{}] : [],
  focus() {document.activeElement = this;}
}));
const dialog = {querySelectorAll: () => controls};
const tab = vm.runInNewContext(source, {document});
function press(key, shiftKey, from) {
  document.activeElement = controls[from];
  let prevented = false;
  tab({key, shiftKey, preventDefault() {prevented = true;}}, dialog);
  return prevented;
}
assert.ok(press('Tab', false, 1));
assert.equal(document.activeElement, controls[0]);
assert.ok(press('Tab', true, 0));
assert.equal(document.activeElement, controls[1]);
assert.equal(press('Tab', false, 0), false);
assert.equal(press('ArrowRight', false, 1), false);
controls[1].tabIndex = -1;
assert.ok(press('Tab', false, 0));
assert.equal(document.activeElement, controls[0], 'roving inactive tabs stay out of the dialog tab sequence');
console.log('Dialog focus checks passed');

const crossword = fs.readFileSync(require('node:path').join(__dirname, '../crossword.html'), 'utf8');
const chooseSource = crossword.match(/const chooseClue=e=>\{[\s\S]*?\n\};/)[0] + ';chooseClue';
const calls = [];
const word = {};
let finished = false;
const choose = vm.runInNewContext(chooseSource, {
  words: [word], at: 7, won: () => finished,
  closeAll: () => calls.push('close'),
  goWord: selected => {assert.equal(selected, word); calls.push('select');},
  tile: index => ({focus() {calls.push('focus ' + index);}})
});
const button = {dataset: {w: '0'}, blur() {calls.push('blur');}};
const event = id => ({target: {closest: () => button}, currentTarget: {id}, detail: 1});
choose(event('dialogClues'));
assert.deepEqual(calls.splice(0), ['close', 'select', 'focus 7']);
choose(event('lists'));
assert.deepEqual(calls.splice(0), ['select', 'blur']);
finished = true;
choose(event('dialogClues'));
assert.deepEqual(calls, [], 'completed puzzles ignore clue selection');
choose({target: {closest: () => null}});
console.log('Crossword clue selection checks passed');
