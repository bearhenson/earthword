# Earthword

![Earthword logo](brand/banner.png)

**A little word. A bigger world.**

A daily five-letter climate and nature word game for kids and families, made to spark joy and invite action to protect our common home.

**Play it here:** https://bearhenson.github.io/earthword/

Scott approved the responsive and design-quality improvements for release on 20 December 2026 after local review; the live site follows main. See DESIGN.md for the approved direction and docs/DESIGN-AUDIT.md for review status.

## The launcher and three games

Earthword opens on a launcher with three daily games. Scott approved it for release on 23 December 2026.

- **Daily Word:** the original five-letter word game, now at `word.html`. The rest of this README describes it.
- **Little Crossword:** a small 5 by 5 grid of Earth-themed clues, at `crossword.html`.
- **Seed Letters:** make words from seven letters to grow a flower, at `seeds.html`. Found words are listed alphabetically. **Show all words** reveals the words you missed, marked apart from the ones you found; they earn nothing, and you can't add more words to that flower. **Show hints** counts all the flower's words by first letter, length and first two letters, and lists every word you have found beside its first two letters. It never names a word you haven't found. Rarer words are **Bonus words** 🦋: they earn raindrops too, as extras on top of the flower's count, such as "8 of 29 words, plus 6 bonus".

All three games share the day's background: the same scene and photo, picked so it never gives away the daily word, with the photographer's credit below the game. Without a connection, the drawn scene shows instead.

Every day brings a new puzzle in each game, and all three share the same puzzle number. Little Crossword and Seed Letters each have 731 puzzles, two years' worth, plus special ones on a few dates, and a date never gets the same everyday puzzle it had in an earlier year. Bonus rounds go back through past days, so tomorrow's puzzle stays a surprise.

Each game's card shows whether you have started or finished it today. Every game has the same buttons in the same places: Home (back to the launcher) on the left, then How to play, Settings and Full screen on the right. Wide screens show their names beside the icons. Colour-blind tiles, Bigger text, See-through game and Calm sounds are in Settings and work in every game; Daily Word adds its own Real words only and Hints. Streaks, settings and today's guesses carry over from the earlier version. Home, More games and choosing another game preserve your current fullscreen or windowed mode. Exit full screen or press Escape when you want to leave fullscreen. Verified in Mac Ecosia and released on 25 December 2026.

## Local design-quality review

Little Crossword has **All clues**. Choose an Across or Down clue to jump to its entry. In short landscape windows, Seed Letters keeps the flower, word entry and Enter together while the hint and word list scroll beside them. Scott authorized this release on 25 December 2026. Browser review passed; physical-device and VoiceOver checks remain pending.

The review branch now gives short boards an explicit scrolling cue, puts Let's play near the top of Help, keeps keyboard focus inside dialogs and on keyboard-activated letter keys, and improves text contrast in both themes and colour-blind mode. The playful tiles, nature scenes, facts and optional quests remain central. These changes are included in the approved release; see docs/DESIGN-AUDIT.md for evidence and pending device/accessibility checks.

## Local accessibility review

Branch codex/accessibility-verification adds high-zoom recovery: the game can scroll vertically when space is too short, narrow landscape layouts stack, and Help compacts its header in very short windows. Scott approved these fixes for release with the launcher on 23 December 2026. The ongoing device/VoiceOver checklist and honest pass/fail record are in docs/DESIGN-AUDIT.md; Scott confirmed the refreshed local fix restores guess scrolling and keyboard reachability in portrait iPhone Safari at 200%. VoiceOver and the remaining device flows are still under review.

## Guide tabs and tagline

The ? dialog has How to Play, Credits and About tabs. Credits thanks Unsplash and its photographers, repeats the loaded photo's attribution, and links to Pale Blue's Zen sound research. About connects daily play with Project Drawdown, Regeneration.org and Pachamama Alliance's introduction to four levels of action.

Scott approved the tagline “A little word. A bigger world.” The approved visual treatment is medium italic lettering without a box: black on light backgrounds and white on dark backgrounds. It appears in the rebuilt full logo, share artwork, Help, About, the launcher and page/app descriptions. Compact icons and phone headers retain the Earth mark or name. Released on main after Scott's local review and approval through ea36619. The live page and artwork were verified against the reviewed files; deployment evidence is recorded in the design audit.

## Where's home? and Meet your neighbour

Scott approved this for the live site on 26 December 2026, as a first try.

- **Where's home?** The button under the games on the launcher, also in Settings, asks where you live. Type a town, ZIP or postal code, or choose from the list. The Pacific Northwest is the first region: western Washington, western Oregon, coastal British Columbia and the far north coast of California. A place outside it gets a friendly "not yet".
- **Meet your neighbour.** With a home picked, each Daily Word ends with a real plant or animal from that region in place of "Did you know?": its picture, a surprising fact, where to look and a 📖 Wikipedia link. There are 14 to meet, seven animals and seven plants, one a day in turn. Everyone in a region meets the same one, and it never names the day's word. Practice rounds and the other two games keep their usual facts.
- **We spotted one! 👀** Tap it when you see a neighbour, and the card counts how many you have found. Tap again to undo.
- **Local quests.** Every third day the team quest is one to do near home. Other days keep the quest everyone shares.
- **Private.** A typed place is looked up on your own device and is never sent or saved. Only the region is remembered, on that device. A copied result shares the neighbour but not the region.

Pictures come from Wikipedia and Wikimedia Commons. They are stored with the game, and each card credits the photographer and licence.

## How to play

Guess the word in six tries. After each guess the tiles change colour:

- 🟩 Green: the letter is in the word, in the right spot.
- 🟨 Gold: the letter is in the word, but in another spot.
- ⬜ Grey: the letter isn't in the word.

With colour-blind tiles turned on, 🟧 orange means the right spot and 🟦 blue means another spot.

## Features

- **Two years of daily words.** There are 733 climate and nature words, one a day, and no word comes back for two years. 2027 brings 367 brand-new words, then the first year's words return in a new order. A date never gets the same word it had in an earlier year, so every year is a bit different.
- **A new scene every day.** Four scenes (forest, ocean, mountains and aurora) take turns behind the home screen and the games. The scene is picked by date, not by the word, and any scene that shares the word's theme is skipped (no ocean on OCEAN day), so the background never gives the answer away.
- **A daily nature photo.** Each scene has 12 free nature photos from [Unsplash](https://unsplash.com/s/photos/nature?license=free), so 48 in all, and a new one, from whichever scene the day gets, shows behind the home screen and all three games each day. A small credit under the board names the photographer and links to their Unsplash profile and to the photo's own page on Unsplash, which also shows related photos. Every practice word switches to a fresh scene and photo, still never one that matches the practice word. The hand-drawn SVG scene shows while the photo loads, or if it can't load (for example, when you're offline). The board, tiles, keys, buttons, flower and pop-ups are 50% see-through, so the photo shows through the whole game, even on a small phone. **See-through game** in Settings changes that from 0% to 100%. At 100% only letters, icons, pictures and outlines are left, with a soft glow to keep them readable, and green, gold and grey show as outlines. Everything turns solid if your device asks for less transparency or more contrast.
- **Only real words count.** A guess has to be a real English word, so you can't type A-E-I-O-U just to test the vowels. A made-up word makes the row shake, shows "Not in the word list" and doesn't use up a try. The game knows about 12,600 five-letter words, with British and American spellings (METRE and METER both count), and rude words are left out. Every daily word is on the list. Families with young players can turn the check off in Settings.
- **Fun Earth hints.** After each missed guess, a hint card teaches something about the word. The first three hints are written by hand and get more helpful each time. Hint 4 gives the first letter, and hint 5 gives the first and last letters. Players who want a bigger challenge can turn hints off in Settings.
- **No peeking at the answers.** The daily words, crosswords, Seed Letters, hints and facts live in their own files, scrambled, so a look at the page's source shows gibberish instead of the answers. The game unscrambles them as it loads. It isn't unbreakable (everything a web game uses reaches your browser), but it keeps a curious peek from spoiling the puzzle.
- **"Did you know?" facts.** Finishing the puzzle unlocks a random fun fact about our planet. It's never about the day's word, and never even mentions it. It appears on the main screen in place of the keyboard and in the results pop-up.
- **Learn more on Wikipedia.** The results pop-up has a 📖 Wikipedia button right beside the word, which opens the Wikipedia article about it in a new tab (MOLES goes to the animal, not the skin mark). Every word has its own hand-picked article, and each link was checked against Wikipedia so it lands on a real article, not a list of meanings. On narrow phones the button shows just the 📖.
- **Today's team quest.** The results pop-up offers one playful thing to do together today, with family and friends (👨‍👩‍👧) or with your school, club, team or place of worship (🏘️). Examples are a seed swap, a backyard bioblitz or asking your team to go bottle-free. Each quest names the real climate solution behind it, drawn from Project Drawdown and Regeneration.org. The day's word picks the quest's world (oceans, forests, wildlife, food, energy, getting around, stuff we use, people, or land and water), and everyone gets the same quest that day. "Invite someone" opens your phone's share sheet (or copies the invitation) with the quest and a link to play. "We did it! 🎉" asks how many people joined you.
- **Ripples.** The game adds up how many people have joined your quests: "Your quests have rippled out to 12 people so far." It counts people, not points, because helping the planet is a team sport. You can change today's answer, and it's all kept on your device.
- **Share your result.** Each puzzle has a number, counting up from 1 January 2026, and its date, shown under the logo and at the top of the copied result. The date is written the way your device writes dates, so it's "Earthword No. 351 · Dec 17, 2026" in the US and "17 Dec 2026" in the UK. The header shows a short date without the year, and phones put the scene name on its own line. "Copy result" copies your emoji grid along with the day's fact, today's team quest as an invitation ("You in?") and a link to play the game. Just in case, the answer word is blanked out so you don't spoil the puzzle for friends.
- **Stats and streaks.** The game tracks games played, win rate, current and best streak, and how many guesses each win took.
- **Practice words.** After the daily puzzle, you can play extra rounds with random words.
- **Swipe back to a photo you liked.** Every photo that loads is remembered on your device. In a practice round, swipe sideways anywhere on the screen, board and keyboard included (or with two fingers on a trackpad), press the arrow keys, or tap the ‹ › buttons beside the credit to step through them, with a counter such as "3 / 5". The daily puzzle always keeps its own photo.
- **Calm sounds.** Calm sounds in Settings plays 🌊 Ocean waves, 🌧️ Gentle rain, 🐦 Birdsong, 🎐 Soft tones or 🎧 Lo-fi beats while you play, the same sounds as Photo Match, with a volume slider. They're made in the browser as they play, so nothing is downloaded. Settings shows whether a sound is on, your choice is remembered, and the sound pauses while the game is in the background. Browsers only allow this on a secure page: the https:// address, or http://localhost on your own computer.
- **Easy for everyone to play.** The ⚙️ Settings button has four switches in Daily Word, all remembered on your device. **Colour-blind tiles** swap green and gold for orange (right spot) and blue (another spot), on the board, the keyboard, the How to play examples and the copied result (🟧🟦⬜). **Bigger text** makes the hints, facts, buttons and keyboard letters larger. **Real words only** is on to start with; turn it off to let young players guess any five letters. **Hints** are on to start with; turn them off for an extra challenge. The hint card and the spoken hint disappear at once, and come back as soon as hints are on again. Screen readers hear each guess read out ("C, in another spot; R, not in the word") along with the next hint, every row and key says what it shows, and pop-ups keep focus inside them and hand it back when they close. You can play entirely with a keyboard: type letters, Enter to guess, Backspace to undo, Tab to reach the buttons and Escape to close a pop-up.
- **Fits any screen.** The board works out its tile size from the available space and keeps tiles at least 36 pixels wide wherever the screen width allows. On a short screen, scroll the guesses to see other rows; the current row follows you as you type and the keyboard stays below the board. Phone keys are 48 pixels tall in portrait and header controls are 44 pixels wide. In landscape windows at least 700 pixels wide, the centered card widens to put the board on the left and hints and keys on the right; long content can scroll within that column. Tablet and laptop headers are compact and the card starts near the top, leaving more height for guesses. Wide landscape results use two columns; portrait and phone dialogs stay stacked. Close stays visible as you scroll, and Copy result and Practice word appear near the top.
- **A keyboard that feels like your phone's.** The on-screen keys look like the iPhone keyboard: white letter keys (grey in dark mode) with a soft edge, grey Enter and delete keys, and a delete key shaped like the iPhone's arrow with an ✕. Enter turns green once you've typed five letters. Letters you've tried take their colours, as on the board.
- **Add it to your home screen.** The Earthword logo spells EARTH and WORD on game tiles, with a real-looking Earth as the O. The Earth tile is the browser tab icon and the app icon when you add the game to a phone, tablet or Mac home screen or Dock, and the full logo shows when you share the link. Opened from the home screen, the game fills the whole screen and keeps the header clear of the clock and the camera.

- **Full screen or Home Screen.** Tap Full screen at the top right of any page. Where the browser supports page fullscreen, the button enters or exits it. If fullscreen is unavailable or denied, Earthword explains how to use Safari's Share > Add to Home Screen (and Open as Web App if shown). Open the added icon to play without browser bars. The control hides when already running as a Home Screen app.

## Local testing

For HTTPS testing on the Mac, iPhone and iPad, run `python3 tools/serve.py` after the certificate setup in `docs/LOCAL-HTTPS.md`. The guide covers the one-time device trust steps, restart commands and remaining checks. This is a local development preview; it does not change the live GitHub Pages site.

## How it's built

The launcher is `index.html` and each game has its own page, with shared parts in `shell.css`, `shell.js` and `scenery.js` (the daily background): plain HTML, CSS and JavaScript, with no frameworks or build step. Beside it sit `words.js`, the scrambled word list (see below), the logo files: `icon.svg` (tab icon), `apple-touch-icon.png`, `icon-192.png` and `icon-512.png` (home-screen icons), `manifest.webmanifest` (app name and icons) and `og.png` (link preview), and `zen-sound.js`, the calm sounds (a copy of Photo Match's, which copies Nature Frames · Web's: copy it again when that one changes). The master logo files and how to use them are in [`brand/`](brand/BRAND.md). Open it in a browser to play. The daily words, each with its fact and three hints, and the `WIKI` list naming the Wikipedia article for any word whose article isn't simply the word itself, are in `words.js`, scrambled so the page's source doesn't give the answers away. To read or change them, run `python3 tools/words.py open`, which writes a readable `words.json`; edit that, run `python3 tools/words.py save`, then delete `words.json` (it's in `.gitignore`, so it never reaches the live site). The crosswords (`crosswords.js`) and Seed Letters (`seedwords.js`) are scrambled the same way and edited with `tools/crosswords.py` and `tools/seeds.cjs`. In 2026 each date had its own word from the first 366. From 2027 the days step through the words in turn, new words first, so a word comes back only after about two years. Each year moves the same number of places along the list, and that step shares no factor with the list's length, so a date only repeats a word after hundreds of years. Each word's place in the list decides its days, so to change a word, replace its entry: adding or removing a word reshuffles every day from 2027 on. The facts are shared out at random, so the one you see at the end belongs to a different word. The team quests (`QUESTS`) are in `word.html`, not scrambled, because they never name the answer. Each one has a world, a level (family and friends, or community) and its real solution. The emoji at the start of the day's first hint picks the world, and any quest that would name the answer is skipped. The list of words a guess may be (`WORDS`) is built by `tools/build-words.py` from two free word lists, word-list (MIT) and SCOWL, with rude words taken out using the naughty-words list and a hand-picked list; the script says how to fetch them and rebuild it.

The daily photos are the one thing that comes from outside the file. The game keeps a short list of Unsplash photo IDs with each photographer's name and the photo's Unsplash page, loads the chosen photo straight from Unsplash at a size that fits your screen, and credits it the way Unsplash asks. No API key is needed.

## Photo credits (and credits in general)

Background photos are by the photographers credited in the game, used under the [Unsplash License](https://unsplash.com/license). Thank you to everyone who shares their photos of our beautiful planet for free.

This is Scott's first Claude project which seemed appropriate for a "Hello World" equivalent. :)

### 👋🏽 Contact:

---

If you would like to contact me to discuss this project, our wonderful planet, or just to say hello please send me an e-mail:

**[scott.henson@outlook.com](mailto:scott.henson@outlook.com)**
