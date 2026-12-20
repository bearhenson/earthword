const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const source = html.match(/const fit=\(\)=>\{[\s\S]*?\naddEventListener/)[0].replace(/\naddEventListener$/, '') + ';fit';

function layout({width = 351, height = 430, other = 250, row = 0, landscape = false} = {}) {
  let tile = 36, scroll = 0;
  const board = {
    style: {setProperty(_, value) {tile = parseFloat(value);}},
    get offsetHeight() {return Math.min(tile * 6 + 25, parseFloat(this.style.maxHeight) || Infinity);},
    get clientHeight() {return this.offsetHeight;},
    get scrollTop() {return scroll;},
    set scrollTop(value) {scroll = Math.max(0, Math.min(value, tile * 6 + 25 - this.clientHeight));},
    children: Array.from({length: 6}, (_, i) => ({
      get offsetTop() {return i * (tile + 5);},
      get offsetHeight() {return tile;}
    }))
  };
  const cue = {hidden: true, offsetHeight: 24};
  const card = {clientWidth: width, get offsetHeight() {return board.offsetHeight + other + (cue.hidden ? 0 : 30);}};
  const side = {style: {}}, guesses = {style: {}};
  const elements = {'main': {clientHeight: height}, '.card': card, '#board': board, '#boardCue': cue, '#photoNav': {offsetHeight: 0}, '.side': side, '.guesses': guesses};
  const fit = vm.runInNewContext(source, {
    $: selector => elements[selector], g: {guesses: Array(row)}, innerWidth: 375, innerHeight: 548,
    getComputedStyle: element => element === board ? {rowGap: '5px'} : {flexDirection: landscape ? 'row' : 'column'}
  });
  fit();
  const first = tile;
  fit();
  assert.equal(tile, first, 'repeated fitting must be stable');
  assert.ok(tile * 5 + 20 <= width, 'tiles must fit the available width');
  assert.ok(board.clientHeight <= height, 'board must fit its height budget');
  return {tile, board, side, cue, guesses};
}

assert.equal(layout().tile, 36, 'a compact viewport preserves readable tiles');
assert.equal(layout({other: 300}).tile, 36, 'larger hints do not shrink letters');
assert.equal(layout().cue.hidden, false, 'a scrolling board explains how to see the other guesses');
assert.equal(layout({height: 800}).cue.hidden, true, 'a fully visible board needs no scrolling cue');
assert.equal(layout({width: 150}).tile, 26, 'an exceptionally narrow window still fits horizontally');
const cramped = layout({height: 150, other: 300, row: 5});
assert.ok(cramped.board.clientHeight >= cramped.tile, 'one entire row remains visible when the outer game must scroll');
assert.equal(cramped.guesses.style.width, (5 * cramped.tile + 20) + 'px', 'cue wrapper cannot widen the fitted board column');
const last = layout({row: 5});
assert.ok(last.board.scrollTop > 0, 'the active last row must scroll into view');
assert.ok(last.board.children[5].offsetTop + last.tile <= last.board.scrollTop + last.board.clientHeight);
const sideways = layout({width: 540, height: 190, landscape: true});
assert.equal(sideways.side.style.maxHeight, '190px', 'landscape hints and keys stay within their column');
assert.equal(layout({width: 540, height: 80, landscape: true}).side.style.maxHeight, '96px', 'short landscape controls keep a usable scrolling window');
console.log('Layout fitting checks passed');
