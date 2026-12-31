# Changelog

Changes players can see, newest first. Earthword goes live from `main` with no version numbers, so entries are grouped by the day they shipped, in the [Keep a Changelog](https://keepachangelog.com) style. When you ship a change players will notice, add a line under today's date (start the section if it isn't there).

## 2026-12-31

### Changed

- The game now starts 45% see-through instead of 50%, so it is easier to read, especially on phones. If you have moved the See-through game slider, your own choice stays.

## 2026-12-30

### Added

- **Show all words** in Seed Letters: when you're done looking, see the words you didn't find. The ones you found are green with a tick, the rest are outlined and earn nothing, and that flower is then finished.
- **Show hints** in Seed Letters: a grid counts the puzzle's words by first letter and length, with totals, and a list below counts them by first two letters. Beside each pair of letters are the words you have found, such as "GO 4 of 7".
- **See-through game** in Settings: slide from 0% to 100% to choose how much of the picture shows through everything, pop-ups included. It is remembered on your device.
- The daily Unsplash photo is now on the home screen too, with its photographer's credit. It's the same photo as in the games.

### Changed

- Seed Letters lists the words you find in alphabetical order.
- Wild words in Seed Letters are now called Bonus words 🦋, and the count reads like "8 of 29 words, plus 6 bonus".
- About 4,000 familiar words, such as "gel" and "tongs", moved from the bonus list to the main list, so most flowers have more words to find.
- The board, tiles, keys, buttons, flower and pop-ups are now 50% see-through in every game and on the home page, and the picture behind them is sharp instead of blurred. The game steps aside while a pop-up is open.

### Fixed

- Show hints in Seed Letters now lists every word you have found. Bonus words were missing; they appear with their 🦋 and don't change the counts.
- The close button no longer covers the first lines of text in pop-ups.

## 2026-12-28

### Fixed

- Smoother play on every page. The see-through card and the moving aurora made the device redraw the scenery the whole time something moved; now the scenery is drawn once and the look stays the same.

## 2026-12-26

### Added

- **Where's home?** on the launcher and in Settings: type a town, ZIP or postal code, or pick a region from the list. The Pacific Northwest comes first. The choice stays on the device.
- **Meet your neighbour:** with a home region picked, Daily Word ends with a local plant or animal in place of "Did you know?", with a picture, where to look, a Wikipedia link and "We spotted one!".
- Local team quests every third day for players with a home region.
- Pictures for all 14 Pacific Northwest neighbours. The first release that day had four, and the other ten followed.
- Credits for Wikimedia Commons and GeoNames in the ? dialog.

## 2026-12-25

- Fixed Home leaving fullscreen in Mac Ecosia. Home, More games and game selection now preserve the current fullscreen or windowed mode.

- Added **All clues** to Little Crossword so players can browse Across and Down and jump to an entry.
- Kept the Seed Letters flower and Enter together in short landscape windows, with a separate scroll area for hints and found words.

## 2026-12-24

### Fixed

- Fact-checked the new Little Crossword and Seed Letters clues and facts, and corrected or tightened 35 that were wrong, out of date, too sure of themselves or misleading.

## 2026-12-23

### Added

- Two years of puzzles for Little Crossword and Seed Letters: 731 each, a new one every day, with a few surprises along the way.
- A launcher as the opening screen, with cards for Daily Word, Little Crossword and Seed Letters that show today's progress.
- Little Crossword, a small daily Earth-themed crossword, and Seed Letters, where words from seven letters grow a flower.
- The same Home, How to play, Settings and Full screen buttons in every game, and More games in every result.
- The same daily background, with its photo credit, behind all three games.

### Changed

- Little Crossword and Seed Letters now use the same puzzle number as Daily Word. A puzzle already started that day begins again once.
- "Play another" in Little Crossword goes back through earlier puzzles, so tomorrow's stays a surprise.
- Earth words in Seed Letters can be longer than seven letters, still using just seven different ones.
- The original word game is now called Daily Word and has its own page. Streaks, settings and today's guesses carry over.
- Calm sounds moved from the header into Settings and work in every game, as do colour-blind tiles and bigger text.
- The header's stats button is gone; See results appears when a game is finished.

### Fixed

- High-zoom keyboard clipping: narrow landscape windows now stack, the scrolling cue stays within the board width, and short game areas can scroll vertically while preserving a complete guess row.
- Very short Help windows keep a usable content area by compacting the title and tab controls.
- The phone header shows the short date and the scene name again, beside and below the puzzle number.
- Removed a leftover testing note from the full screen instructions.

## 2026-12-20

### Added

- How to Play, Credits and About tabs in the ? dialog, with keyboard navigation and persistent Close/tab controls.
- Credits for Unsplash and the current photographer, Pale Blue's Zen sound research, Project Drawdown, Regeneration.org and Pachamama Alliance.

### Changed

- Widened the phone guide and reduced nested padding so Credits headings use the available screen space.
- Adopted “A little word. A bigger world.” as Earthword's tagline in the full logo, share artwork, Help, About, wider header and page/app descriptions. The approved treatment uses medium italic lettering without a box, black on light backgrounds and white on dark backgrounds. Compact icons retain the Earth mark.

### Design-quality review

- Added a visible cue when guesses need scrolling on short screens.
- Improved green, grey and colour-blind text contrast, dark glass legibility, tile boundaries and focus indicators.
- Moved Let's play near the beginning of Help.
- Fixed dialog Tab/Shift-Tab boundaries and preserved focus when activating letter keys from the keyboard.

### Added
- Shared design and accessibility standards, with explicit game delight and documented acceptance criteria for Codex and Claude.
- A Full screen control, with Safari Home Screen instructions when page fullscreen is unavailable; hidden when running as a Home Screen app.
- A local HTTPS preview server and certificate setup guide for secure iPhone, iPad and Mac testing.
- Shared documentation review and handoff rules for Codex and Claude, with a design document and explicit local-versus-live status.

### Changed
- Wider landscape dialogs with two-column results, compact tablet and desktop headers, and vertically centered landscape gameplay with the board beside hints and keys.
- Browser layouts track dynamic viewport height while preserving the existing home-screen height calibration.
- Larger phone controls and readable puzzle tiles: short screens scroll the guesses and follow the current row instead of shrinking the letters.
- A compact phone header, larger tablet-landscape keys and a centered game card that keeps the surrounding scenery visible.
- Dialog close buttons stay visible while scrolling; Copy result and Practice word appear near the top of results.

## 2026-12-18

### Added
- A Hints switch in Settings: turn hints off for an extra challenge (on to start with, remembered on the device).

## 2026-12-17

### Added
- A check on pull requests that flags code changes without a CHANGELOG line (add the `no changelog` label for changes nobody will notice).
- Team quests: a daily thing to do together with family, friends or your community, with "Invite someone", "We did it!" and ripples.
- Two years of words: 367 new words for 2027. A date never gets the same word as in an earlier year.
- The puzzle's date beside its number, written the way the player's device writes dates (short numbers on narrow phones).
- Only real words count as guesses, with a Settings switch to allow any letters.

### Changed
- The answers moved out of the page source into a scrambled `words.js`.
- An iPhone-style keyboard with a clear delete key.
- A see-through board card so the photo shows on small screens; swipe photos from anywhere on the screen.
- A redrawn Settings gear.

### Fixed
- The home-screen app fills the whole iPhone screen, with no blank band at the bottom, and stays clear of the clock.

## 2026-12-16

### Added
- Settings with colour-blind tiles and bigger text, spoken guesses and hints, and full keyboard play.
- A 📖 Wikipedia button beside the word in the results pop-up.
- Calm sounds, swiping between practice photos, and links to each photo on Unsplash.
- The Earthword logo in the header, How to play, the tab and home-screen icons.

### Changed
- The project was renamed Earthword, with a new repository name and web address.
- Every practice word gets a fresh scene.
- The board sizes itself to the screen, with a side-by-side layout on phones held sideways.

## 2026-12-15

### Added
- A link to play the game in shared results.

## 2026-12-12

### Changed
- End-of-game facts and backgrounds never relate to the day's word.

## 2026-12-11

### Added
- First release: a daily five-letter climate and nature word, 366 of them.
- A teaching hint after each missed guess.
- A "Did you know?" fact after solving, also in the copied result.
- A daily Unsplash nature photo behind the puzzle, credited to its photographer.
