const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const panels = [{}, {}, {}], body = {scrollTop: 80};
const tabs = panels.map((panel, i) => ({
  id: String(i), handlers: {}, tabIndex: i ? -1 : 0,
  getAttribute: () => String(i),
  setAttribute(name, value) {this[name] = String(value);},
  addEventListener(name, handler) {this.handlers[name] = handler;},
  focus() {focused = this;}
}));
let focused;
const source = html.match(/const helpTabs=[\s\S]*?(?=\$\('#helpBtn'\))/)[0];
vm.runInNewContext(source, {$: selector => selector === '#helpTabs' ? {querySelectorAll: () => tabs} : selector === '.help-body' ? body : panels[Number(selector.slice(1))]});
tabs[1].handlers.click();
assert.deepEqual(tabs.map(t => t.tabIndex), [-1, 0, -1]);
assert.deepEqual(panels.map(p => p.hidden), [true, false, true]);
assert.equal(body.scrollTop, 0);
function key(from, key) {
  let prevented = false;
  tabs[from].handlers.keydown({key, preventDefault() {prevented = true;}});
  return prevented;
}
assert.ok(key(1, 'ArrowRight')); assert.equal(focused, tabs[2]);
assert.ok(key(2, 'ArrowRight')); assert.equal(focused, tabs[0]);
assert.ok(key(0, 'ArrowLeft')); assert.equal(focused, tabs[2]);
assert.ok(key(2, 'Home')); assert.equal(focused, tabs[0]);
assert.ok(key(0, 'End')); assert.equal(focused, tabs[2]);
assert.equal(key(2, 'Tab'), false);
assert.equal(tabs[2]['aria-selected'], 'true');
console.log('Help tab selection and keyboard checks passed');
