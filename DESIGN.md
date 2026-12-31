Earthword design. Notion is the master copy; this file is its repository mirror.

Scott's shared design and usability standard is mastered in Notion: Project Docs > All projects > DESIGN-STANDARD.md ([master page](https://app.notion.com/p/43cf3e505ea381c89983da87c3dcc117)); the Mac mirror is `~/Projects/DESIGN-STANDARD.md`.

## Product direction

A joyful daily climate and nature word game for kids and families. Preserve the playful tiles, calm nature photography, hopeful learning and optional team quests. Readability, accessibility and comfortable input take priority when space is limited. Brand assets, colours and typography are defined in brand/BRAND.md.

## Launcher and shared controls

Scott asked for a launcher as the main screen and one common set of buttons in every game. Scott approved the release and kept the names on 23 December 2026:

- **Launcher.** The full logo, then three large cards with playful tile and flower art, a one-line description and today's progress. Cards stack on phones and upright tablets and sit side by side on wide or sideways screens. Sideways phones leave out the logo so all three games fit.
- **Same buttons, same places.** Home at the left edge, then the game's name, then How to play, Settings and Full screen. Targets are 44 px. Names show beside the icons from 900 px wide; narrower screens keep accessible names and tooltips.
- **One guide and one Settings.** Every game uses the How to Play, Credits and About tabs. Colour-blind tiles, Bigger text and Calm sounds apply everywhere; a game's own switches sit under their own heading.
- **Moved to make room.** Calm sounds moved from the header into Settings. The stats button is gone because See results appears when a game ends. The tagline moved from the wide game header to the launcher logo.
- **One background.** The launcher and all three games show the same daily scene and photo, with its credit. The launcher kept the drawn forest until Scott asked for the daily photo there too on 30 December 2026. The photo never matches the day's word, so it gives nothing away. On short phones the game cards are a little tighter so the credit fits without scrolling, and the tagline has a soft edge so it reads over dark photos. Scott approved this change for release on 30 December 2026 (PR 19).
- **Always a way on.** Every result offers More games.

## Seed Letters and Little Crossword: 25 December 2026 release

On short landscape screens, keep the entire Seed Letters flower, word entry and Enter in the play area. Scroll the Earth word hint and found words separately. In iPad portrait, bring the controls closer to the flower by capping its size at 360 CSS px.

Use the **All clues** control beside the current crossword clue. The sheet groups clues into Across and Down, marks the current clue and jumps to the first available square when a player chooses a clue. Keep the inline clue list on larger layouts. Review rotation after using a Seed Letters hint and check that choosing a clue returns keyboard focus to its square.

Browser review on codex/clue-navigation-landscape covered phone, short landscape, tablet and desktop layouts, including clue selection focus and Seed Letters hint rotation. The short-landscape secondary panels use separate grid rows to prevent overlap. Scott authorized release on 25 December 2026 and PR #11 is merged to main. Device, VoiceOver and broader accessibility acceptance remain pending; approval does not certify those checks. See docs/DESIGN-AUDIT.md.

## Seed Letters: found and shown words, 30 December 2026

Scott asked for found words in alphabetical order and a way to show the rest. A new word hops into its place in the list and scrolls into view. **Show all words** sits beside the list and asks first, because it ends guessing for that flower. Afterwards the letters stop working, the typing controls make way for a taller list, and the player's words (green, with a tick) come before the outlined ones under "Words you didn't find". The difference never relies on colour alone. Shown words add no raindrops and don't count as found, and the Earth word and its fact appear without the bee. Only everyday words are shown: the wild ones are a bonus from a large dictionary, up to hundreds on one flower, so they stay a surprise.

**Show hints** sits under Show all words and says where to look, never which words are left. Scott chose to count the same words Show all words lists, found or not, so the numbers stay the same all day and wild words are left out. A grid counts them by first letter and length, with totals at the far right and along the bottom, and a list below counts them by first two letters. On a narrow screen a wide grid scrolls sideways in its own box. Scott approved the release on 30 December 2026.

Scott then asked to see their own progress in the two-letter list. Each pair now has its own row with how many are found out of the total, such as "GO 4 of 7", and the found words beside it. Words still to find are never named. Scott approved this change for release on 30 December 2026 (PR 19). That version left out found wild words, and Scott reported them as missing the same day. Every found word is now listed: wild ones carry their 🦋, stay out of the counts, and get a row without a total when no everyday word starts with those letters. A short line explains this when the player has found any.

**Bonus words.** Scott found the split between everyday and wild words confusing, because words like "gel" didn't count. Wild words are now called Bonus words, and the count says "8 of 29 words, plus 6 bonus". The main list holds every word a family would recognise; bonus words are the rare ones, plus a few not suited to a children's list. They earn the same raindrops and keep the 🦋. The two lists stay apart because some flowers have hundreds of rare words, which would put the total out of reach. The game no longer says "everyday words" to players. Scott approved this and the found-words fix for release on 30 December 2026 (PR 20).

## See-through game, 30 December 2026

Scott asked for the interface to show more of the picture, starting at 50%, with a setting for the whole game that goes all the way to 100% and covers every dialog and control. The launcher and all three games follow the same setting, **See-through game**. The blur behind the card is gone, because it hid the picture. The first version (PR 17) stopped at 60% and kept coloured tiles and pop-ups solid; Scott asked for no limit and no exceptions.

- **What fades:** the card, panels, header, keys, tiles, buttons, the flower, badges and pop-ups. At 100% their backgrounds are gone.
- **What stays:** letters, icons, the logo, the game pictures and outlines. As backgrounds fade, letters get a soft glow in the colour that was behind them and controls get an outline, so buttons can still be found and green, gold and grey still tell the player how a guess went.
- **Pop-ups:** the game steps aside while one is open. Otherwise its letters would show through the text.
- **Device settings:** reduced transparency and more contrast still make everything solid, and the setting is then hidden.

Scott approved this version for release on 30 December 2026 (PR 18).

On 31 December 2026 Scott tried it on a phone, where it worked less well than on the desktop, and asked for a 45% default and its release. A player who has moved the slider keeps their own choice.

## Where's home? and neighbours

Scott approved this for the live site on 26 December 2026; device checks are still open. The exploration behind it is in Notion, under Project Docs.

- **An invitation, not a gate.** Where's home? is a quiet button under the three games, never a pop-up at the start. The game is complete without it.
- **Type or pick.** Typing a town comes first, with the list below. The game says which place it understood and waits for "Make this home", because town names repeat. An unknown place gets a friendly answer and a choice, never an error.
- **One card, not two.** The neighbour takes the place of the planet fact in results, so the page gains no extra section. The picture is large enough to recognise the plant or animal outdoors.
- **Look, don't touch.** Cards and quests are about noticing. They never suggest picking, tasting, touching or going near dangerous animals.
- **Short screens.** At heights up to 640 px the launcher button drops its second line so all three games stay in view.

## Local accessibility verification

The high-zoom review on codex/accessibility-verification preserves at least one complete guess row, constrains the scrolling cue to the fitted board width, and lets the whole game region scroll vertically when needed. Side-by-side short landscape play requires at least 600 px of available width; narrower windows stack. Landscape controls keep at least a 96 px scroll window. At heights up to 360 px, Help places Close alongside the tabs and hides the visible title while retaining the dialog's accessible name, reserving actual space for scrollable content.

Mac Safari 200%/300% inspection and browser reflow probes are recorded separately from mobile testing. Scott confirmed the local fix resolves the portrait iPhone 200% failure: guesses scroll and the keyboard is reachable; VoiceOver and iPad checks remain pending. These local changes do not establish WCAG conformance or authorize release.

## Approved guide and tagline

The released ? dialog has three visible tabs to the ? dialog: How to Play, Credits and About. Use a familiar segmented appearance with labelled web tabs, one active panel, 44 px or taller targets, arrow/Home/End navigation and a single tab stop in the tab list. Close and tabs remain outside the scrolling content. At phone widths up to 430 px, the guide uses 8 px outer side margins (respecting safe areas), 12 px sheet padding and 14 px card padding to avoid excessive nesting. At 375 px wide, the Credits heading fits on one line without reducing its font size; narrower screens may still wrap naturally. Wider landscape panels use two columns for attribution cards; portrait stays stacked. Reopening Help returns to How to Play.

Scott approved “A little word. A bigger world.” as Earthword's tagline. Preserve it exactly, including both periods. The full tile logo uses Scott's approved Fredoka Medium (500) tagline with a 12-degree italic/oblique slant and no box or ribbon. Primary lettering is black on light backgrounds, switching to white for dark surfaces; compact Earth marks and app icons stay legible without tiny text. Use the lockup in Help, README and share artwork, and text in About and wider headers. The phone header prioritizes space for play. Brand rules and exports live in brand/BRAND.md.

Browser checks covered phone, tablet and Mac sizes, Bigger text, keyboard navigation, scrolling, dark appearance and the updated logo. These are local checks, not physical Safari or VoiceOver certification. Scott approved the copy, artwork and local experience through ea36619 and authorized release to main. Remaining physical-device and accessibility gaps stay documented as follow-up; approval does not certify them.

## Current release state

The live site follows main. Scott approved the A plus C responsive and design-quality work for release on 20 December 2026 after local review and confirmation of the balanced Mac fullscreen layout. The release includes the changes through checkpoint ed6b1b4. Remaining device/accessibility verification is documented below and in the audit; approval does not imply WCAG conformance. Historical measurements and iteration checks live in docs/DESIGN-AUDIT.md; implementation details belong in ARCHITECTURE.md and delivery status belongs in ROADMAP.md.

## Approved design direction: A plus C, refined after screenshot review

- **Phones first.** Use screen width for the keyboard, preserve 44 px header controls and 48 px portrait key height, and simplify secondary header information. The phone header keeps the puzzle number with a short numeric date, and the scene name below it (at 350 px or less, the date takes the scene's line).
- **Readable guesses.** Keep tiles at least 36 px wide where the viewport width allows. When the screen is too short, scroll the guesses instead of shrinking the letters; typing keeps the active row visible. Review how discoverable this scrolling feels on real devices.
- **Landscape phones.** Keep the existing board-left, controls-right arrangement. Compact hints and allow the controls column to scroll when necessary.
- **Scenery on larger screens.** Keep scenery visible around the game, while adapting the centered panel to available width and orientation. Scott's screenshot review approved a wider board-left, controls-right arrangement in landscape windows at least 700 px wide. Compact the tablet and desktop header. Center the game panel and photo credit together vertically within the usable area below the header; when space is tight, preserve reachable content with safe top alignment. Portrait remains stacked.
- **Reachable dialog actions.** Close stays visible while content scrolls. Copy result and Practice word stay near the top. Landscape dialogs at least 800 px wide use a broader layout; results put facts and statistics alongside the quest. Phones and portrait keep one column.
- **Accessible choices.** Preserve Bigger text, colour-blind tiles, keyboard play, focus management, motion preferences and device safe areas.

Offer a Full screen button in the wide header and phone Settings. Use native page fullscreen only when supported; otherwise explain Safari Share > Add to Home Screen, with Open as Web App if shown. Hide the control inside a standalone Home Screen app. Home, More games and game selection must preserve the player's fullscreen or windowed mode. Fullscreen navigation keeps one outer document alive and presents the destination in a same-origin frame. The old controls are hidden and inert, focus moves into the visible page, and Exit full screen and Escape stay available. Mac Ecosia verification passed; Scott authorized the fix and live-site update on 25 December 2026. PR #12 is merged to main and GitHub Pages deployment is verified. Safari device and VoiceOver verification remain open.

The implemented sizes are review checkpoints, not proof of physical-device usability. Refine them through Scott's feedback.

## Design quality acceptance (pending)

Apply the shared standard with Earthword's game personality intact. Before release, review these observable outcomes and record evidence in docs/DESIGN-AUDIT.md:

- A first-time player can find help, enter a guess, understand tile feedback, discover hints and continue playing without needing hidden gestures.
- Finishing a game feels satisfying and hopeful; optional facts, quests, sound and motion enrich play while respecting player choices and reduced-motion preferences.
- Layout and dialogs make good use of phone, tablet and Mac space, preserving readable content and reachable actions through rotation, browser bars and larger text.
- Keyboard and screen-reader flows, labels, focus and dialog dismissal work. Check actual text/UI contrast over photos and in both themes, zoom/text enlargement, touch accuracy and muted/reduced-feedback states.
- Code and viewport checks are supplemented by Scott's actual-device review. Document any compact-keyboard exception and unresolved accessibility defect; do not claim WCAG conformance or final design acceptance prematurely.

These are acceptance criteria, not a claim that all checks have passed. Current code and viewport evidence remains in the audit; VoiceOver, full contrast/zoom review and refreshed Safari acceptance still need checking.

## Local quality pass: iteration 3

Help now exposes Let's play before the examples. A visible cue explains scrolling when the six guesses cannot fit; it disappears when they all fit. Dialog Tab navigation wraps, Escape restores focus, and keyboard-activated letter keys retain focus. Stronger green, grey and colour-blind fills improve letter/button contrast while preserving the nature palette and playful assets. Dark glass and photo-credit backdrops better protect legibility over scenery.

Browser checks covered first use, invalid guesses, hints, Bigger text, colour-blind mode, dialog keyboard navigation and dark-theme completion. Forty solid palette text/background combinations meet 4.5:1 in the regression check. This is partial evidence, not WCAG conformance: composited photography, VoiceOver, zoom, motion preferences and refreshed actual-device acceptance remain pending. See the audit for measurements.

## Review devices and acceptance

The primary devices are iPhone 13 mini, iPad mini 6 and a 13-inch MacBook Air. Check portrait and landscape, browser bars expanded and collapsed, Bigger text, long hints and results, light and dark themes, and home-screen mode. On the Mac, include a smaller window.

Before release, Scott confirms that guesses remain readable, the current row is obvious, touch controls feel comfortable, dialogs are easy to leave, and scenery supports the game without compromising legibility. Browser viewport probes supplement these checks.

Use the trusted HTTPS preview for physical-device acceptance; setup and certificate instructions are in docs/LOCAL-HTTPS.md. Mac HTTPS verification is complete. Scott confirmed certificate trust, local-network access and working sounds on both the iPhone and iPad mini on 20 December 2026. Clipboard, sharing, home-screen behavior and design acceptance remain pending.

## Review and handoff

Scott uses one assistant at a time. Work on the review branch, keep Markdown mirrors synchronized with the master Notion pages, and save local checkpoint commits for device testing. Record feedback in docs/DESIGN-AUDIT.md. Push and merge to main only when Scott authorizes the corresponding step. A merge deploys the game.

Update this document when the approved design changes. Preserve historical audit measurements rather than rewriting them as current behavior.
