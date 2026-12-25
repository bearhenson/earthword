# 0005. A launcher and separate game pages with shared files

Date: 2026-12-23 · Status: Accepted

## Context

Earthword is growing from one daily game to three. Scott asked for a launcher as the main screen and the same buttons in every game. The saved home-screen icons and shared links all open `index.html`.

## Decision

`index.html` becomes the launcher and the word game moves to `word.html`, beside `crossword.html` and `seeds.html`. What they have in common lives once, in `shell.css`, `shell.js` and `scenery.js` (the daily background). There is still no framework or build step. This replaces the one-file part of decision 0001.

## Consequences

- Saved icons and old links open the launcher, and saved progress carries over because the web address and storage keys stay the same.
- A change to a button, setting or pop-up reaches every game at once, so a mistake there does too.
- New games need only their own page and a launcher card.
- Browsers leave full screen, and pause calm sounds until the next tap, when moving between pages.

The fullscreen-navigation limitation above is superseded by decision 0007 on 25 December 2026; the separate pages and shared-file structure remain in place.
