# Earthword architecture

How the game is put together, as of 20 December 2026. The README describes every feature; this page is how the parts fit. Big choices and why we made them are in `docs/adr/`.

## The big picture

Earthword is one static web page with no server, framework or build step. GitHub Pages publishes `main` at https://bearhenson.github.io/earthword/. Everything happens in the player's browser, and everything the game remembers stays in that browser.

## Launcher and shared pages

| Part | What it does |
| --- | --- |
| `index.html` | The launcher: three game cards, each with today's progress read from that game's saved data |
| `word.html`, `crossword.html`, `seeds.html` | The games. Each holds its own board, rules and styles. `word.html` is the former `index.html`, so older mentions of `index.html` on this page mean `word.html` |
| `shell.css`, `shell.js` | Everything the pages share: colours, header buttons, the guide tabs, Settings, calm sounds, full screen, pop-ups, focus handling and the drawn scenes |
| `scenery.js` | The daily background for the launcher and all three games: unscrambles `words.js`, works out the daily word, picks a scene and photo that do not hint at it, and shows the photo with its credit |
| `crosswords.js`, `seedwords.js` | The crossword and Seed Letters puzzles, scrambled like `words.js`. Edit them with `tools/crosswords.py` and `tools/seeds.cjs` |

A page sets its name in `<body data-title>`, its How to play text in `<template id="guide">` and any settings of its own in `<template id="moreOpts">`, then loads `shell.js` before its game script. The shared script also holds the one day count, from 1 January 2026, that numbers every game's puzzle (`DAY`), so the launcher and the games agree on what today is. The launcher loads `words.js` and `scenery.js` too, so it shows the same daily photo as the games, picked so it never hints at the word. Storage keys are unchanged. `node tools/test-launcher.cjs` checks the progress labels, the shared parts of each page and that the phone preview serves every file. See decision 0005.

`scenery.js` also gives the day's place in the word rotation (`turn`) and picks the crossword and Seed Letters puzzles with it (`todays`). Each of those files holds as many everyday puzzles as the rotation has words (731), plus a few for special dates. Crossword clues are kept once per word and shared by all grids, and Seed Letters puzzles share two word lists that the page filters to the day's letters: `words`, the familiar words each flower counts, and `wild`, the rarer ones players see as Bonus words. `node tools/test-schedule.cjs` walks through ten years of dates and checks the numbering, the gaps between repeats and that no puzzle gives away the daily word. See decision 0006.

## The parts

| Part | What it does |
| --- | --- |
| `index.html` | The whole game in one file: HTML, CSS and JavaScript. The board, keyboard, hints, results pop-up, stats, Settings, the four drawn scenes, the photo list, the team quests (`QUESTS`) and the list of words a guess may be (`WORDS`) |
| `words.js` | The daily words, each with its fact, three hints and Wikipedia title (`W` and `WIKI`), scrambled so the page source doesn't give the answers away. `index.html` unscrambles it as it loads |
| `zen-sound.js` | The calm sounds, made in the browser with Web Audio as they play. A copy of Photo Match's, which copies Pale Blue · Web's |
| `tools/words.py` | `open` unscrambles `words.js` into a readable `words.json`; `save` scrambles it back. `words.json` is in `.gitignore` |
| `tools/build-words.py` | Builds `WORDS` from the word-list and SCOWL lists, with rude words taken out |
| `brand/` | Master logo files and the scripts that render the PNG icons (`build.py`, `render.sh`); rules in `brand/BRAND.md` |
| `icon.svg`, `icon-*.png`, `apple-touch-icon.png`, `manifest.webmanifest`, `og.png` | Tab icon, home-screen app and link previews |

## How a day's puzzle comes together

1. **Date to word.** The puzzle number counts days from 1 January 2026. In 2026 each date has its own word from the first 366. From 2027 the days step through the words in turn, so a word returns only after about two years and a date repeats a word only after hundreds of years.
2. **Scene and photo.** The scene is picked by date, skipping any scene that shares the word's theme. The photo is one of that scene's 12 Unsplash photos, loaded straight from Unsplash at a size that fits the screen, with the drawn scene showing until it arrives.
3. **Hints and fact.** The three hints come from the word's entry; hints 4 and 5 give letters. The end-of-game fact is drawn at random from a different word.
4. **Team quest.** The emoji at the start of the word's first hint picks the quest's world; any quest that would name the answer is skipped. Everyone gets the same quest that day.
5. **Guesses.** A guess must be in `WORDS` unless Real words only is turned off.

## Seed Letters layout and crossword clue navigation

On short landscape viewports, Seed Letters gives its hint and found words a scrollable grid area alongside the flower, entry and actions. Portrait and taller landscape layouts keep the existing grid and scrolling structure. Little Crossword uses one puzzle state and clue selection handler for the inline lists and the All clues sheet. The sheet uses the shared dialog dismissal and focus trap. Selecting a clue closes the sheet and focuses the newly active crossword tile.

Seed Letters saves `shown` beside `found` and `hints` for the day. It is set by Show all words, survives a reload, blocks further input and makes the launcher card say Done today. Shown words are worked out when the page is drawn and never join `found`, so raindrops, counts and the copied result only include the player's own words. A bonus flower keeps none of this. Show hints counts the puzzle's main words each time it opens and saves nothing; `node tools/test-seed-hints.cjs` checks its grid, totals, two-letter counts and found words, including bonus ones, which are listed but never counted.

## Responsive layout in local review

Scott approved the A plus C responsive and design-quality iteration through ed6b1b4 for release to main on 20 December 2026 after local review. DESIGN.md defines the approved direction and docs/DESIGN-AUDIT.md records measurements and feedback.

The existing fit() function in index.html budgets space for the header, hint or completed-game fact, keyboard and photo controls. Tiles keep a 36 px minimum where width allows; the board gets a bounded scroll area when all six rows cannot fit, and fitting keeps the current row visible. In short landscape windows the hint/keyboard column is bounded and scrollable too. Portrait phone controls are 44 px in the header and 48 px tall on the keyboard. Landscape windows at least 700 px wide use a centered panel up to 900 px wide with board and controls side by side. Tablet and desktop headers are compact. At widths of at least 700 px, main uses safe center flex alignment to vertically center the game panel and photo credit together within the remaining space below the header, falling back to start alignment if the content overflows. The fitting budget is unchanged. Browser mode uses dynamic viewport height so Safari bars reduce the space budget; the existing standalone/fullscreen 100vh calibration remains in place.

Dialogs retain their existing focus handling and use a sticky Close button inside the scrollable sheet, with safe-area-aware padding. Landscape windows at least 800 px wide get wider sheets and two-column Help and Settings lists. Results use a CSS grid up to 940 px wide, placing the fact and statistics alongside the quest; phone and portrait results remain stacked. Results actions remain near the top.

The regression check is node tools/test-fit.cjs (Node.js, built-in modules only). It executes the actual fitting function against small layout fixtures; it does not replace real browser or Safari device checks. Node is only needed to run this development check, not to serve or play Earthword. The Wi-Fi preview procedure is in docs/DESIGN-AUDIT.md.

## Local accessibility and zoom recovery

main uses safe centering with vertical overflow scrolling so high zoom does not strand input below the viewport. fit() gives the guesses wrapper the exact fitted tile width, preventing the cue from widening the flex column; it keeps a minimum of one tile row and a 96 px minimum landscape control window. Below 600 px width, the short-landscape split layout gives way to stacking. Help uses a compact Close/tab row below 361 px height so its scrollable body remains nonzero.

node tools/test-fit.cjs now checks the one-row minimum and cue-wrapper width in addition to stable fitting and active-row scrolling. Browser viewport probes and actual Mac Safari zoom inspection supplement the fixtures. These are local changes on codex/accessibility-verification; mobile Safari and VoiceOver outcomes are tracked separately in the audit.

## Tabbed guide and tagline assets

The existing Help overlay contains a fixed title/Close row and tab list, with one scrollable content region. A max-width:430px rule widens the phone guide using 8 px safe-area-aware side margins, 12 px sheet padding and 14 px card padding; larger layouts retain their existing dimensions. selectHelpTab() updates aria-selected, roving tabindex and hidden panels, resets content scroll and supports Left/Right/Home/End navigation. Reopening from ? selects How to Play. The shared dialog focus trap now excludes controls with negative tabindex. node tools/test-help.cjs checks selection and keyboard behavior; tools/test-dialog.cjs covers the roving-tab boundary.

Credits copies the existing photo-credit markup after the current image loads and hides it while a new image loads; it uses the same photographer/profile and original-image links rather than a second photo database. The content adds source links only; gameplay and saved progress are unchanged.

brand/build.py takes Bold and Medium font files, outlining the Medium tagline with Scott's approved 12-degree oblique transform and no ribbon. The primary logo is black; the dark banner uses white. Inline SVG and tagline-copy CSS adapt by theme, using weight 500 and oblique 12deg for live text. The original tile outlines and compact icons are preserved. The full SVG is 540 × 288; its PNG is 1080 × 576. The 1200 × 630 banner also supplies og.png. brand/render.sh uses the new height and copies the rendered banner to og.png. The Help inline SVG matches the full logo; wide header text, browser/OG descriptions and the manifest carry the same tagline. No runtime dependency was added. PNGs in this checkpoint were exported with a temporary resvg renderer; the existing Chrome render script remains available.

## Design-quality checks in local review

The guesses wrapper holds the existing board and a conditional scrolling cue. fit() reserves cue height only when all six rows cannot fit, then keeps the active row visible. The shared dialogTab() helper wraps Tab and Shift-Tab among visible dialog controls. Pointer letter clicks still blur the key; keyboard activation retains focus. Help's existing play action appears before the examples.

node tools/test-dialog.cjs checks dialog focus boundaries, and tools/test-fit.cjs covers cue visibility and stable repeated fitting. python3 tools/test-contrast.py resolves the actual theme and colour-blind CSS palettes and checks 40 solid text/background pairs against 4.5:1. It also checks page text on the see-through layers over plain black and plain white at 50%, and each text colour against its glow for higher settings. It does not measure real photographs or certify accessibility. No dependency was added.

## Fullscreen and Home Screen guidance

The Full screen buttons in the wide header and Settings use fullscreenEnabled, requestFullscreen() and exitFullscreen() on the persistent outer document when a game is hosted, otherwise on the current document. Unsupported or rejected requests open an existing-style accessible dialog with Safari Home Screen instructions and the Mac browser shortcut. fullscreenchange updates labels and layout. Standalone apps hide the controls. node tools/test-screen.cjs checks entry, exit, unavailable/rejected requests and standalone behavior using the actual handler code. No dependency or build step was added.

An ordinary same-tab link between the four Earthword pages is intercepted only while top-level page fullscreen is active. The destination opens in one full-viewport same-origin iframe; subsequent links navigate within that frame. The host updates its URL and title on frame load, focuses the visible page and hides and inerts its original body children. The hidden host's calm sounds pause. Fullscreen changes are forwarded to the visible document so its controls stay accurate without retaining listeners from unloaded child pages. Direct/windowed navigation and modified/external links keep their normal browser behavior. Decision 0007 records the memory tradeoff. tools/test-screen.cjs checks navigation eligibility, focus, URL updates and outer-document controls.

## Home regions

Added 26 December 2026; see decision 0008. `regions.js` loads before `shell.js` on all four pages. It holds `REGIONS` (each region's towns, neighbours and quests) and the functions that use them:

- `findPlace` turns typed text into a region on the device: a town, optionally followed by its state or province and country, or a postal code. It needs no network. Towns come from GeoNames (CC BY 4.0).
- `neighbourFor` picks the day's neighbour by date. It skips any whose text would name the daily word.
- `localQuest` replaces the shared quest every third day, unless it would name the word.

`shell.js` builds the Where's home? pop-up and its Settings row, and sends a `homechange` event so an open Daily Word updates. `word.html` shows the neighbour card. Pictures are `neighbours/<id>.jpg`, resized from Wikimedia Commons, with the credit and licence in `regions.js`. An emoji shows if a picture can't load. To add a region, add an entry to `REGIONS` and its pictures, then run `node tools/test-regions.cjs`, which checks that every card is complete, every photo has a free licence, typed places work and nothing names the word.

Two more keys are kept on the device: `earthword-home` (the region's id) and `earthword-spotted` (neighbour ids and the day each was first spotted). The text a player types is never stored.

## Smooth drawing

Every surface is a plain see-through colour over the scenery, with no blur. `--see` holds the See-through game setting in percent (45 when unset, a default kept in both `shell.css` and `shell.js`, saved as `earthword-see`, and set before the first paint by the small script in each page's head). `--fill` in `shell.css` turns it into how solid each surface is. Backgrounds use the `...Bg` colours, or `color-mix()` with `--p`; a new surface should do the same. The header and pop-ups use `--p2`, as strong as a panel on the card. `--glow` is the colour of the soft glow behind letters and `--rim` the outline that appears past 50%; coloured tiles and buttons set both. While a pop-up is open the header and `main` are hidden with `opacity`. Don't use `backdrop-filter`: it blurs the scenery again on every frame while anything on the card moves, which made the games lag. With reduced transparency or more contrast `--fill` is 1 and everything is solid.

Once the photo covers the drawn scene, the scene is hidden and its aurora paused. Without a photo, the aurora's glow changes about four times a second, because each change redraws the sky.

## What it keeps on the device

Everything is in `localStorage`, under keys starting `earthword`: the day's guesses, stats and streaks, ripples, the photos seen (for swiping back) and the Settings switches. Nothing is sent anywhere.

## Outside services

| Service | Used for | Key needed |
| --- | --- | --- |
| Unsplash | Photo files, hotlinked, and credit links | No |
| Wikipedia | The 📖 link, opened only when the player taps it | No |

No analytics, accounts or trackers.

## Dependencies

None when the game runs. Python 3 runs the tools in `tools/` and `brand/`.

## Local HTTPS preview

`tools/serve.py` uses Python's standard-library HTTPS server on port 8443 and a temporary directory containing links to explicitly selected public game assets and the public CA certificate. The repository, Markdown, Git metadata and private keys are not served. `python3 tools/test-serve.py` checks this file boundary and that edits reach the preview.

mkcert is a development-only tool for issuing the server certificate. Certificates and keys are in `~/Library/Application Support/Earthword Preview/`, outside Git. The CA is trusted in Scott's Mac login keychain; each mobile device needs its own manual trust installation. See `docs/LOCAL-HTTPS.md` and decision 0004. Production remains static GitHub Pages.

## Hosting

Tier 0: GitHub Pages from `main`. Anything merged to `main` goes live within a minute or two.
