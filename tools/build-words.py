#!/usr/bin/env python3
"""Rebuild the WORDS list in word.html: every five-letter word a guess may be.

Sources (fetch them first in an empty folder with
  npm pack word-list@4.1.0 wordlist-english@1.2.1 naughty-words@1.2.0
and untar each .tgz into a folder named after it):
  word-list 4.1.0 (MIT): a word-game dictionary, about 12,500 five-letter words.
  wordlist-english 1.2.1 (SCOWL, Kevin Atkinson): sizes 10 to 70 in American,
    British, Canadian and Australian spelling, to catch spellings the first misses.
  naughty-words 1.2.0 (CC-BY-4.0) plus the BLOCK list below: rude words left out.
Every answer in the game's word list (words.js) is always kept.

Usage: python3 tools/build-words.py <folder with the untarred packages>
"""
import json, re, sys, pathlib

src = pathlib.Path(sys.argv[1])
five = lambda ws: {w for w in ws if re.fullmatch('[a-z]{5}', w)}
words = five((src / 'word-list-4.1.0/package/words.txt').read_text().split())
for v in ('english', 'american', 'british', 'canadian', 'australian'):
    for n in (10, 20, 35, 40, 50, 55, 60, 70):
        words |= five(json.loads((src / f'wordlist-english-1.2.1/package/{v}-words-{n}.json').read_text()))

BLOCK = set('''arsed arses bitch boner boobs busty chink clits cocks coons cunts dicks dildo dykes
fagot faggy fagin fanny feces fucks grope horny kikes kinky milfs negro nigga niger nudes porno prick
pubes pussy raped raper rapes semen shits sluts spunk titty tushy twats twink wanks whore willy gooks
homos lesbo spics spick honky nazis pervs perve pervy sexts poove poovy poofs hoors bimbo slags tarty
pikey skank shite pakis gyppo gippo spazz spazs twank labia penis vulva skeet'''.split())
BLOCK |= {w.lower() for w in json.loads((src / 'naughty-words-1.2.0/package/en.json').read_text())}
BLOCK -= {'sucks', 'fecal'}  # harmless words on the naughty-words list

page = pathlib.Path(__file__).resolve().parent.parent / 'word.html'
html = page.read_text()
sys.path.insert(0, str(page.parent / 'tools'))
from words import load  # tools/words.py unscrambles words.js
answers = {e[0].lower() for e in load()['W']}
final = ''.join(sorted((words - BLOCK) | answers)).upper()
html, n = re.subn(r'const WORDS="[A-Z]*";', f'const WORDS="{final}";', html)
assert n == 1, 'WORDS line not found'
page.write_text(html)
print(f'{len(final)//5} words, {len(answers)} answers')
