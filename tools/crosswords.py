#!/usr/bin/env python3
"""Open and save crosswords.js: the Little Crossword puzzles, scrambled like words.js.

  python3 tools/crosswords.py open   unscramble crosswords.js into crosswords.json to edit
  python3 tools/crosswords.py save   check crosswords.json and scramble it back
  python3 tools/crosswords.py check  check the saved puzzles

Never commit crosswords.json: it holds the answers. It is
  {"clues": {"BEAR": ["clue", "another clue", ...], ...},   every word's clues, shared by all puzzles
   "puzzles": [{"rows": ["##HOT", "#BEAR", ...], "clues": {"BEAR": 0, ...}, "fact": 12}, ...],
   "special": {"calendar date slot, as in scenery.js": [puzzles], ...}}
"#" is a blank square. Every run of two or more letters, across and down, needs a clue: which of the word's clues to use.
A fact is the number of a word in words.js, whose fact is shown when solved, or a sentence of its own.
"puzzles" turns with the daily words, one a day, so it must stay as long as their rotation, and moving a puzzle changes its date.
"""
import base64, json, re, sys
import words
from words import ROOT, scramble

JS, PLAIN = ROOT / 'crosswords.js', ROOT / 'crosswords.json'
HEAD = "/* Little Crossword puzzles, scrambled so the source doesn't spoil them. Edit with tools/crosswords.py, not here. */\n"


def load():
    m = re.search(r'CROSSWORDS="([A-Za-z0-9+/=]*)"', JS.read_text())
    return json.loads(scramble(base64.b64decode(m.group(1))).decode())


def check(data):
    facts, words_data, seen = set(), words.load(), set()
    rotation = len(words_data['W']) - len(words_data['FIX'])
    assert len(data['puzzles']) == rotation, f'there must be {rotation} puzzles, one for each daily word in the rotation'
    for n, p in enumerate(data['puzzles'] + sum(data['special'].values(), []), 1):
        rows, fact = p['rows'], p['fact']
        assert len(rows) == 5 and all(re.fullmatch('[A-Z#]{5}', r) for r in rows), f'puzzle {n}: not a 5 by 5 grid'
        lines = rows + [''.join(c) for c in zip(*rows)]
        answers = [w for line in lines for w in line.split('#') if len(w) > 1]
        assert len(set(answers)) == len(answers), f'puzzle {n}: a word appears twice'
        assert set(answers) == set(p['clues']), f'puzzle {n}: words and clues differ: {set(answers) ^ set(p["clues"])}'
        assert tuple(rows) not in seen, f'puzzle {n}: the same grid is used twice'
        seen.add(tuple(rows))
        assert fact not in facts and (words_data['W'][fact][1] if isinstance(fact, int) else fact), f'puzzle {n}: no fact, or one used before'
        facts.add(fact)
        for w, k in p['clues'].items():
            clue = data['clues'][w][k]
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
        print(f'{len(data["puzzles"])} puzzles saved in {JS.name}. Delete {PLAIN.name} when you are done.')
    elif cmd == 'check':
        check(load())
        print('All puzzles are complete.')
    else:
        sys.exit(__doc__)
