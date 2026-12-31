# Earthword roadmap

![Earthword logo](brand/logo.png)

As of 20 December 2026. Notion is the master copy of this file.

## Launcher and three games

Scott asked for a launcher as the opening screen, with common Home, How to play, Settings and Full screen buttons in every game. Scott approved the release to main on 23 December 2026, together with the accessibility fixes below.

- [x] Build the launcher, shared header, guide and Settings, and bring Little Crossword and Seed Letters into them.
- [x] Scott reviewed the launcher and kept the names for now.
- [x] Give all three games the same daily background.
- [ ] Try all four pages on iPhone 13 mini and iPad mini 6, including the home-screen app and VoiceOver.
- [x] Two years of puzzles for both new games: 731 each, numbered like Daily Word, scrambled, with special ones on a few dates. Scott asked for the release on 23 December 2026.
- [ ] Play the new puzzles for a while and swap any clue or fact that feels too hard or wrong.
- [x] Scott approved the release to main.
- [x] Add the Seed Letters landscape layout and Little Crossword All clues sheet; Scott authorized release on 25 December 2026 and PR #11 is merged to main.
- [ ] Verify the released Seed Letters landscape layout and Little Crossword All clues sheet on iPhone 13 mini and iPad mini 6.
- [x] List found Seed Letters words alphabetically and add Show all words. Scott asked for both, and for the release to main, on 30 December 2026.
- [x] Build Show hints for Seed Letters, which Scott asked for on 30 December 2026.
- [x] Make the board and controls 50% see-through in every game, with a See-through board setting.
- [x] Scott approved the release of Show hints and the see-through board to main on 30 December 2026 (PR #17).
- [x] Let the see-through setting reach 100% and cover every tile, button and pop-up, as Scott asked on 30 December 2026.
- [x] Scott approved the release of the 100% see-through setting to main on 30 December 2026 (PR #18).
- [x] List the player's found words beside each two-letter pair in Show hints, as Scott asked on 30 December 2026.
- [x] Show the daily Unsplash photo on the home screen, as Scott asked on 30 December 2026.
- [x] Scott approved the release of found words in Show hints and the home screen photo to main on 30 December 2026 (PR #19).
- [x] Fix found wild words missing from Show hints, which Scott reported on 30 December 2026.
- [x] Rename wild words to Bonus words, show "8 of 29 words, plus 6 bonus" and move familiar words onto the main list, as Scott agreed on 30 December 2026.
- [x] Scott approved the release of both to main on 30 December 2026 (PR #20).
- [x] Start the game at 45% see-through instead of 50%, after Scott tried it on a phone. Scott asked for this and its release to main on 31 December 2026.
- [ ] Try Show all words, Show hints and the see-through setting on iPhone 13 mini and iPad mini 6, and with VoiceOver.

## Local nature: where's home?

The idea: use Earthword to discover the plants and animals near you. Scott chose the recommended first step on 26 December 2026, with the Pacific Northwest first, typed places, Wikipedia pictures and links, and a mix of flora and fauna. The exploration is in Notion, under Project Docs. Scott approved it for the live site on 26 December 2026, so families can try it there (PR #13).

- [x] Build "Where's home?", "Meet your neighbour", "We spotted one!" and local quests for Daily Word.
- [x] Write 14 Pacific Northwest neighbours (seven animals, seven plants) and 4 quests, checked against Wikipedia.
- [x] Add the ten missing neighbour pictures, with a red alder that shows its catkins and a Steller's jay from Washington.
- [x] Scott approves the ten new pictures for the live site (26 December 2026, PR #14).
- [ ] Scott and family review it, including on iPhone 13 mini and iPad mini 6.
- [x] Scott approves the release to main (26 December 2026).
- [ ] A few families play for two weeks. Did anyone go outside to look for a neighbour?
- [ ] If so: grow the pack to about 60 neighbours with seasons, then choose a second region.
- [ ] Later: a field journal, local hints and crossword clues, and a weekly bonus round.

## Smoother play

Scott reported on 28 December 2026 that the game felt laggy. The fix is PR #15, which Scott approved for the live site the same day, before any device check. Measurements are in docs/DESIGN-AUDIT.md.

- [x] Draw the card's blurred scenery once instead of on every frame, and stop the aurora behind the photo.
- [ ] Scott checks that it feels smooth on his own devices.
- [x] Scott approves the release to main (28 December 2026).

## Fullscreen navigation fix

Scott reported Home exiting page fullscreen in Mac Ecosia and authorized the fix and live-site update on 25 December 2026. The released implementation preserves fullscreen across Home, More games and game selection. Actual Mac Ecosia checks passed for Home, all three games, browser Back, Exit/reentry, Escape, windowed Home and crossword progress restoration. PR #12 is merged to main and GitHub Pages deployment is verified. Safari, VoiceOver, audible sound transitions and completed-game More games remain unverified.

## Accessibility verification

Work is on codex/accessibility-verification, based on main at 3de46d6. Mac Safari high-zoom testing exposed keyboard clipping and short-window Help content blockage; local fixes and fitting regression checks are in place. Scott selected iPhone 13 mini first and reported a problem at 200% Safari zoom; the screenshot identifies portrait guesses collapsing above the scrolling cue. Scott confirmed the refreshed fix restores guess scrolling and keyboard reachability at 200% in portrait. VoiceOver testing is next. VoiceOver and iPad mini 6 acceptance have not been completed. The fixes are included in the 23 December 2026 release Scott approved. See docs/DESIGN-AUDIT.md for the test matrix and device procedure.

## Approved release: guide tabs and brand tagline

The release adds How to Play, Credits and About tabs, source attribution and Scott's approved tagline, “A little word. A bigger world.” Full logo and share artwork, Help, About, wide headers, page metadata and app descriptions are included in the release. The approved visual treatment is Fredoka Medium italic with no box, black on light surfaces and white on dark surfaces. The compact Earth icons stay unchanged. Keyboard/tab tests and representative browser checks pass. Scott approved the local experience and authorized merge through ea36619. Remaining VoiceOver, zoom and broader Safari verification stay open; deployment evidence is recorded in the audit.

## Responsive design release

Scott selected A plus C: phone usability first, while preserving scenery around a centered card on larger screens. The implementation is on codex/responsive-design-audit; local checkpoint 20bc8eb contains the first iteration. Scott approved release through checkpoint ed6b1b4 on 20 December 2026 after local review and confirmation that Mac fullscreen placement looks better. DESIGN.md records the direction; docs/DESIGN-AUDIT.md records the audit and test evidence.

- [x] Audit representative phone, tablet and laptop viewports.
- [x] Implement the first iteration and verify its fitting logic and browser layout.
- [ ] Scott tests iPhone 13 mini, iPad mini 6 and the 13-inch MacBook Air, including rotation, Bigger text, Safari bars, dark mode and home-screen mode.
- [x] Review screenshot feedback and iterate on landscape controls, dialogs and Mac fullscreen placement.
- [x] Scott authorizes final checks, synchronization and merge to main. Track deployment verification in the audit.

The release adds the responsive and design-quality improvements to the core feature inventory below. Broader device and accessibility follow-up remains open.

### Current screenshot feedback

Scott requested wider, orientation-aware dialogs, less wasted tablet header space and fullscreen/Home Screen access. The review branch implements a wider landscape game panel, two-column wide results and native fullscreen with a Home Screen instruction fallback. Following Scott's Mac fullscreen feedback, the panel and photo credit now center vertically in the usable space below the header, with safe start alignment if space is tight. Browser checks and handler tests pass; refreshed physical-device review is pending. Historical measurements and the exact test sizes are in docs/DESIGN-AUDIT.md.

## Design quality gate

Earthword now follows the shared Notion-mastered DESIGN-STANDARD.md under All projects. DESIGN.md applies it to this game: keep play joyful, whimsical and lively while reviewing discoverability, interaction feedback, responsive space use and accessibility. The acceptance criteria are documented; remaining VoiceOver, contrast/zoom and actual-device checks are not yet complete.

## Local HTTPS testing

The Mac HTTPS preview is configured and verified. The setup and certificate lifecycle are in `docs/LOCAL-HTTPS.md`.

- [x] Set up local HTTPS, trust the CA on the Mac and check the public-file boundary.
- [x] Install and trust the public CA on Scott's iPhone and iPad; Scott confirmed HTTPS loads and sounds work on both over the local network on 20 December 2026.
- [ ] Verify clipboard, sharing and home-screen behavior over HTTPS; layout acceptance remains pending.

## Vision and principles

Earthword is a free daily word game that leaves kids and families a little happier about the planet and a little more ready to help it. The game is in good shape, and the second half of the goal, turning a moment of joy into action, has begun with daily team quests.

The action half follows Scott's Four Levels of Action: 1, me; 2, friends and family; 3, community and local institutions (school, club, team, place of worship, work); 4, policy, laws and the economy. Living on a healthy planet is the world's largest team sport, so the game invites players mostly to Levels 2 and 3: doing something fun with people they know, in places they already belong. Every invitation is tied to a real solution from [Project Drawdown](https://drawdown.org/explorer) and [Regeneration.org](https://www.regeneration.org/nexus). The full brainstorm is in [docs/ACTION-IDEAS.md](https://app.notion.com/p/439f3e505ea38139877bfdabdb1ae68b).

- **Joy first.** Every screen should feel warm and playful, never preachy or scary. "If it's not fun, you're done!"
- **Invite, don't instruct.** Actions are games, dares and parties to do together, always optional, with no guilt, doom or carbon scores.
- **Hopeful facts.** Facts celebrate what nature does and what people are doing right.
- **Kid-safe and private.** No accounts, ads, trackers or data leaving the device.
- **Simple to run.** Plain web pages on GitHub Pages, no build step, no server costs.
- **Original.** Its own name, look and words, borrowing no other game's branding.
- **Never spoil.** Hints, facts, photos and shared results never give the answer away.

## Local quality pass awaiting review

Iteration 3 on codex/responsive-design-audit applies the shared standard with more readable light/dark and colour-blind fills, a discoverable board-scroll cue, earlier Help play action and complete dialog keyboard boundaries. Browser flow checks and the 40-pair palette regression check pass. This supplements the wider layout and fullscreen work; Scott has approved these changes for release after local review. Scott's refreshed Safari/device review, VoiceOver, zoom and photography contrast checks remain documented follow-up checks accepted as unverified in this release. Evidence is in docs/DESIGN-AUDIT.md.

## Where the game is today

Earthword is live at [bearhenson.github.io/earthword](https://bearhenson.github.io/earthword/) with two years of words and most of the core game done.

| Area | What's shipped |
| --- | --- |
| Daily puzzle | 733 five-letter climate and nature words, no repeats for two years, a date never gets the same word as an earlier year, a dated puzzle number, answers scrambled out of the page source, and only real words count as guesses (a Settings switch lets young players try any letters) |
| Hints | Three hand-written teaching hints, then first letter, then first and last letters |
| Facts | A random "Did you know?" planet fact after each game, never about the answer |
| Look and feel | Four hand-drawn scenes plus 48 credited Unsplash photos, never matching the word's theme |
| Practice | Unlimited practice words, each with a fresh scene and photo |
| Team quests | A daily quest to do with family and friends or your community, tied to a real Drawdown or Regeneration solution, with "Invite someone" and "We did it!" |
| Ripples | How many people have joined your quests, added up on the device |
| Sharing | Copy result with emoji grid, the fact (answer blanked), today's team quest as an invitation and a play link |
| Stats | Games played, win rate, streaks and guess distribution, stored on the device |
| Learning | A 📖 Wikipedia button beside the word in the results, with a hand-checked article for every word |
| Sounds | Five calm background sounds made in the browser, with a volume slider |
| Accessibility | Settings for colour-blind tiles and bigger text, spoken guesses and hints, and full keyboard play |
| Phones and tablets | A board that sizes itself to the screen, a side-by-side layout on phones held sideways, an iPhone-style keyboard, a home-screen icon, and light and dark themes that follow the device |

Not yet in the game: offline play and any way to know how many people play.

## Now: launch-ready by 1 January 2027

The aim for the next two weeks is a game that's ready to share widely on New Year's Day, when 366 brand-new words begin.

- [ ] **Play-test with real families.** Five or so kids of different ages play for a week; note words that are too hard and hints that confuse.
- [x] **Accessibility pass.** Colour-blind tile option (blue and orange), screen-reader labels on tiles, keyboard play, readable text sizes. Done 16 December 2026: a Settings button with colour-blind tiles and bigger text, spoken guesses and hints, and full keyboard play.
- [x] **Phone polish.** Check small screens, iPad and landscape; fix any overlap with the photo credit or keyboard. Done 16 December 2026: the board sizes itself to the screen, phones on their side get a side-by-side layout, and iPads get bigger tiles and keys.
- [x] **Link previews.** A title, description and picture so a shared link looks inviting in Messages, WhatsApp and email. Done 16 December 2026 with the new logo.
- [ ] **Home-screen app and offline play.** A web app manifest, icon and offline cache, so families can tap an icon and play on a car trip. The manifest and Earthword icons are done (16 December 2026); offline play is still to do.
- [ ] **Word list check.** Read all 733 facts for accuracy and tone (the 367 new ones for 2027 most of all), and confirm December and January words are easy enough for new players.

## Next: January to March 2027, from joy to action

This phase adds the "invite action" half of the goal, keeping every action free, fun and doable by a child with a grown-up, and leaning toward doing it together (Levels 2 and 3). The first three ideas from the brainstorm shipped early, on 17 December 2026, to see how people like them.

- [x] **Today's team quest.** After the puzzle, one playful quest linked to the day's word, to do with family and friends or your school, club, team or place of worship, such as a seed swap, a backyard bioblitz or asking your team to go bottle-free. Each quest names the real solution behind it. Done 17 December 2026 with 66 quests across nine worlds.
- [x] **Quest invites in sharing.** "Invite someone" shares the quest with a play link, and "Copy result" adds it as an invitation ("You in?"). Done 17 December 2026.
- [x] **Ripples.** "We did it!" asks how many people joined you, and the game adds up how far your quests have rippled, counting people, not points. Done 17 December 2026.
- [ ] **More quests.** Wildlife words come up on about a third of days but have only eight quests, so write more there first, and add any favourite examples from Scott's talks.
- [ ] **Pick your worlds.** A setting where players choose favourite worlds (oceans, forests, wildlife, food, energy, getting around, stuff, people, land and water) so quests lean toward what they love.
- [ ] **A garden that loves teamwork.** The leaf garden: a picture in stats that grows a leaf for each day played, a flower for each family quest and a tree for each community quest.
- [ ] **Team badges.** Gentle rewards stored on the device, named after nature's teamwork: Mycelium Maker (shared a quest with five people), Hive Hero (ten family quests), Beaver Builder (a community quest), Murmuration (ripples reach 50), Old Oak (a year of play).
- [ ] **Idea postcards.** Ready-made, cheerful fill-in postcards kids can print or send to a coach, head teacher, scout leader or librarian with an idea for their group (Level 3).
- [ ] **Weekend Big Quest.** A bigger group quest once a week, such as a litter-pick treasure hunt, a backyard bioblitz, solar-oven s'mores or a repair afternoon.
- [ ] **Challenge a friend.** Send a practice word as a challenge link ("Can you beat my 4?"), with the word hidden in the link.
- [ ] **Family mode.** An "easy" setting for younger kids that shows the first letter at the start and allows extra guesses.
- [ ] **Theme weeks.** Group words and quests so that, say, Ocean Week or Pollinator Week lands around matching dates (World Wildlife Day 3 March, International Day of Forests 21 March), each ending with its Big Quest.
- [ ] **Grown-up corner.** A short page for parents and teachers: the four levels, how to talk about climate hopefully, printable family and class punch lists in the spirit of Regeneration.org's, and links to Drawdown Explorer, Drawdown's SHIFT guide and the Regeneration Nexus. Level 4 (policy, laws and the economy) lives here.

## Later: April 2027 and beyond

Bigger ideas worth doing once the game has steady players, with Earth Day on 22 April 2027 as the natural moment for a wider push.

- [ ] **Real kids did this.** Now and then, a true, fact-checked story of kids or families who changed something in their community, told as an adventure.
- [ ] **Earth Day event.** A special puzzle set or a week of bonus words, and a shareable "I played Earthword for Earth Day" card.
- [ ] **Classroom edition.** A teacher page with the week's words, hints as discussion prompts, and a printable worksheet.
- [ ] **More languages.** Spanish first, with its own five-letter word list and facts written for kids, not translated word by word.
- [ ] **Six-letter and four-letter modes.** Shorter words for little ones, longer ones for confident readers.
- [ ] **Community word ideas.** A simple form where families suggest words and facts for next year's list.
- [x] **A second year of words.** A fresh 366 so returning players get new puzzles. Done 17 December 2026: 366 new words arrive in 2027, then the first year's words come back in a new order.
- [ ] **Partner links.** Optional "learn more" links to a few trusted nature and climate charities for kids, chosen by Scott.

## How we measure success

Success is families coming back and saying it made them smile or do something kind for the planet. Because the game collects no personal data, measures stay light.

| Measure | Target by Earth Day 2027 | How we'd know |
| --- | --- | --- |
| Daily players | 100 a day | A privacy-friendly, cookie-free visit counter (only if Scott agrees) |
| Families who come back | Half of play-testers still playing after two weeks | Ask the play-test families |
| Team quests done | Players tap "We did it!" on a third of days | Counted on each device; shared only if someone chooses to tell us |
| Ripples | Most quests done with at least one other person | Each device's ripple count; shared only if someone chooses to tell us |
| Joy | Kids ask to play it | Feedback from families and teachers |

## Open questions

- Is a cookie-free visit counter acceptable, or should the game stay fully count-free?
- Who are the first play-test families and classrooms?
- Should the game keep the name Earthword, and does it need its own web address?
- Which nature or climate charities, if any, would Scott be happy to link to?
- Is Spanish the right first extra language?
- How do families like the team quests, and what should they be called: Quests, Missions, Dares or Team Plays?
- Should the game name and link Drawdown and Regeneration.org beside quests, or only in the grown-up corner?
