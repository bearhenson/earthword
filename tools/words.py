#!/usr/bin/env python3
"""Open and save words.js: the game's words, facts, hints and Wikipedia links, scrambled.

words.js holds every answer, so it is scrambled to keep a peek at the page's source
from spoiling the puzzle. It isn't real security: the game unscrambles it in the
browser, so anyone determined can still work it out.

  python3 tools/words.py open   unscramble words.js into words.json to read or edit
  python3 tools/words.py save   scramble words.json back into words.js

words.json is in .gitignore: never commit it, or the words show up on the live site.

words.json is {"W": [["WORD", "fact", ["hint 1", "hint 2", "hint 3"]], ...],
               "WIKI": {"WORD": "Wikipedia article title", ...}}
Each W entry is one daily word; its place in the list decides its day, so add new
words at the end. WIKI only lists words whose article isn't simply the word itself.
"""
import base64, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
JS, PLAIN = ROOT / 'words.js', ROOT / 'words.json'
SEED = 20261217  # scenery.js uses the same seed and steps
HEAD = ('/* Earthword\'s words, facts and hints, scrambled so a look at the source doesn\'t '
        'spoil the puzzle. Made by tools/words.py: edit with "open" and "save" there, not here. */\n')


def scramble(data: bytes) -> bytes:
    """XOR each byte with a simple repeatable keystream; doing it twice gives the original."""
    s, out = SEED, bytearray(len(data))
    for i, b in enumerate(data):
        s = (s * 1103515245 + 12345) & 0xFFFFFFFF
        out[i] = b ^ (s >> 24)
    return bytes(out)


def load() -> dict:
    """The data in words.js, unscrambled."""
    m = re.search(r'EARTHWORD="([A-Za-z0-9+/=]*)"', JS.read_text())
    return json.loads(scramble(base64.b64decode(m.group(1))).decode())


def dump(data: dict) -> None:
    """Scramble data into words.js."""
    for e in data['W']:
        assert re.fullmatch('[A-Z]{5}', e[0]) and isinstance(e[1], str) and len(e[2]) == 3, e
    words = [e[0] for e in data['W']]
    assert len(set(words)) == len(words), 'a word is in the list twice'
    raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode()
    JS.write_text(f'{HEAD}var EARTHWORD="{base64.b64encode(scramble(raw)).decode()}";\n')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'open':
        data = load()
        PLAIN.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
        print(f'{len(data["W"])} words written to {PLAIN.name}. Edit it, then run: python3 tools/words.py save')
    elif cmd == 'save':
        data = json.loads(PLAIN.read_text())
        dump(data)
        print(f'{len(data["W"])} words scrambled into {JS.name}. Delete {PLAIN.name} when you are done.')
    else:
        sys.exit(__doc__)
