const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const js = fs.readFileSync(require('node:path').join(__dirname, '../shell.js'), 'utf8');
const source = js.split('/* ---------- screen space ---------- */')[1].split('/* ---------- settings:')[0];

function navigation({fullscreen = true, href = 'https://example.com/earthword/index.html', target = '', modified = false} = {}) {
  const calls = {prevented: false, sound: 0, focus: 0, close: 0};
  const window = {};window.top = window;
  const frame = {contentDocument: {title: 'Earthword'}, contentWindow: {location: {href}, focus() {calls.focus++;}}, addEventListener(type, handler) {this[type] = handler;}};
  const children = [{}, {}];
  let click;
  const document = {fullscreenElement: fullscreen ? {} : null, title: '',
    addEventListener(type, handler) {click = handler;}, createElement: () => frame,
    body: {children, append(el) {calls.frame = el;}}
  };
  const location = new URL('https://example.com/earthword/word.html');
  const code = source.slice(source.indexOf('/* Keep the fullscreen owner'));
  vm.runInNewContext(code, {window, document, location, URL, history: {replaceState(_, __, url) {calls.url = url;}},
    closeAll: () => calls.close++, updateSound: () => calls.sound++});
  click({target: {closest: () => ({href, target, hasAttribute: () => false})}, button: 0, ctrlKey: modified,
    preventDefault() {calls.prevented = true;}});
  return {calls, frame, children, document};
}

const home = navigation();
assert.ok(home.calls.prevented, 'fullscreen Home keeps the current top-level document');
assert.equal(home.frame.src, 'https://example.com/earthword/index.html');
assert.ok(home.children.every(el => el.hidden && el.inert), 'old controls are hidden from keyboard and assistive technology');
assert.equal(home.calls.sound, 1, 'the hidden page pauses its sound');
home.frame.load();
assert.equal(home.calls.url, home.frame.src, 'the address follows the visible page');
assert.equal(home.calls.focus, 1, 'keyboard focus enters the displayed page');
for (const options of [{fullscreen: false}, {modified: true}, {target: '_blank'}, {href: 'https://example.net/index.html'}, {href: 'https://example.com/other/index.html'}]) {
  const {calls} = navigation(options);
  assert.equal(calls.prevented, false, 'ordinary navigation and unrelated links keep browser behavior');
  assert.equal(calls.frame, undefined);
}
console.log('Fullscreen navigation checks passed');

function screen({enabled = true, reject = false, standalone = false, framed = false, loading = false} = {}) {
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
    addEventListener(type, handler) {this[type] = handler;},
    querySelector: () => loading ? {contentDocument: null} : null,
    documentElement: {async requestFullscreen() {
      calls.enter++;
      if (reject) throw Error('Unavailable');
      document.fullscreenElement = {};
    }},
    async exitFullscreen() {calls.exit++; document.fullscreenElement = null;}
  };
  const outer = document;
  const page = framed ? {...document, fullscreenElement: null} : document;
  const window = {frameElement: framed ? {id: 'gameFrame'} : null, top: {}};
  vm.runInNewContext(source, {document: page, window, parent: {document: outer}, navigator: {}, matchMedia: () => media,
    open: id => calls.guide.push(id), closeAll: () => calls.close++, refit: () => calls.fit++});
  return {buttons, document, media, calls};
}

(async () => {
  const supported = screen();
  assert.doesNotThrow(() => screen({loading: true}).document.fullscreenchange(), 'Escape is safe while the destination frame is loading');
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
  const hosted = screen({framed: true});
  await hosted.buttons[0].click();
  assert.equal(hosted.calls.enter, 1, 'a hosted page enters fullscreen on the persistent outer document');
  assert.equal(hosted.buttons[1].label, 'Exit full screen');
  await hosted.buttons[1].click();
  assert.equal(hosted.calls.exit, 1, 'the hosted Exit button exits the outer fullscreen');
  console.log('Fullscreen and Home Screen fallback checks passed');
})().catch(error => {console.error(error); process.exitCode = 1;});
