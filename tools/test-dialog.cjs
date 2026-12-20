const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const source = html.match(/const dialogTab=[\s\S]*?\n\nconst showEnd/)[0].replace(/\n\nconst showEnd$/, '') + ';dialogTab';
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
