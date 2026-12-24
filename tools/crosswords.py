#!/usr/bin/env python3
"""Open and save crosswords.js: the Little Crossword puzzles, scrambled like words.js.

  python3 tools/crosswords.py open   unscramble crosswords.js into crosswords.json to edit
  python3 tools/crosswords.py save   check crosswords.json and scramble it back
  python3 tools/crosswords.py check  check the saved puzzles

Never commit crosswords.json: it holds the answers. It is a list of puzzles, one a day in turn:
  {"rows": ["##HOT", "#BEAR", ...], "clues": {"HOT": "clue", ...}, "fact": "shown when solved"}
"#" is a blank square. Every run of two or more letters, across and down, needs a clue.
"""
import base64, json, re, sys
from words import ROOT, scramble

JS, PLAIN = ROOT / 'crosswords.js', ROOT / 'crosswords.json'
HEAD = "/* Little Crossword puzzles, scrambled so the source doesn't spoil them. Edit with tools/crosswords.py, not here. */\n"


def load():
    m = re.search(r'CROSSWORDS="([A-Za-z0-9+/=]*)"', JS.read_text())
    return json.loads(scramble(base64.b64decode(m.group(1))).decode())


def check(puzzles):
    for n, p in enumerate(puzzles, 1):
        rows = p['rows']
        assert len(rows) == 5 and all(re.fullmatch('[A-Z#]{5}', r) for r in rows), f'puzzle {n}: not a 5 by 5 grid'
        lines = rows + [''.join(c) for c in zip(*rows)]
        words = [w for line in lines for w in line.split('#') if len(w) > 1]
        assert len(set(words)) == len(words), f'puzzle {n}: a word appears twice'
        assert set(words) == set(p['clues']), f'puzzle {n}: words and clues differ: {set(words) ^ set(p["clues"])}'
        assert p['fact'], f'puzzle {n}: no fact'
        for w, clue in p['clues'].items():
            assert clue and not re.search(rf'\b{w}\b', clue, re.I), f'puzzle {n}: the clue for {w} is empty or gives it away'


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'open':
        PLAIN.write_text(json.dumps(load(), ensure_ascii=False, indent=1) + '\n')
        print(f'Puzzles written to {PLAIN.name}. Edit it, then run: python3 tools/crosswords.py save')
    elif cmd == 'save':
        data = json.loads(PLAIN.read_text())
        check(data)
        raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode()
        JS.write_text(f'{HEAD}var CROSSWORDS="{base64.b64encode(scramble(raw)).decode()}";\n')
        print(f'{len(data)} puzzles saved in {JS.name}. Delete {PLAIN.name} when you are done.')
    elif cmd == 'check':
        check(load())
        print('All puzzles are complete.')
    else:
        sys.exit(__doc__)
