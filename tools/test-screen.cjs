const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const source = html.split('/* ---------- screen space ---------- */')[1].split('/* ---------- settings:')[0];

function screen({enabled = true, reject = false, standalone = false} = {}) {
  const calls = {enter: 0, exit: 0, close: 0, fit: 0, guide: []};
  const buttons = Array.from({length: 2}, () => ({
    label: '', heading: {textContent: ''},
    setAttribute(_, value) {this.label = value;},
    querySelector() {return this.heading;},
    addEventListener(_, handler) {this.click = handler;}
  }));
  const media = {matches: standalone, addEventListener(_, handler) {this.change = handler;}};
  const document = {
    fullscreenEnabled: enabled, fullscreenElement: null,
    querySelectorAll: () => buttons,
    addEventListener(_, handler) {this.change = handler;},
    documentElement: {async requestFullscreen() {
      calls.enter++;
      if (reject) throw Error('Unavailable');
      document.fullscreenElement = {};
    }},
    async exitFullscreen() {calls.exit++; document.fullscreenElement = null;}
  };
  vm.runInNewContext(source, {document, navigator: {}, matchMedia: () => media,
    open: id => calls.guide.push(id), closeAll: () => calls.close++, fit: () => calls.fit++});
  return {buttons, document, media, calls};
}

(async () => {
  const supported = screen();
  await supported.buttons[0].click();
  assert.equal(supported.calls.enter, 1);
  assert.equal(supported.buttons[1].label, 'Exit full screen');
  await supported.buttons[1].click();
  assert.equal(supported.calls.exit, 1);
  assert.equal(supported.buttons[0].label, 'Full screen');
  assert.equal(supported.calls.fit, 2);
  const unsupported = screen({enabled: false});
  await unsupported.buttons[0].click();
  assert.deepEqual(unsupported.calls.guide, ['#screenOver']);
  assert.equal(unsupported.calls.enter, 0);
  const failed = screen({reject: true});
  await failed.buttons[0].click();
  assert.deepEqual(failed.calls.guide, ['#screenOver']);
  assert.equal(failed.calls.close, 0);
  const installed = screen({standalone: true});
  assert.ok(installed.buttons.every(b => b.hidden));
  installed.media.matches = false;
  installed.media.change();
  assert.ok(installed.buttons.every(b => !b.hidden));
  console.log('Fullscreen and Home Screen fallback checks passed');
})().catch(error => {console.error(error); process.exitCode = 1;});
