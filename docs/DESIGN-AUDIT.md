Responsive design audit of Earthword, 20 December 2026. Baseline: commit aec2b57. Status: Scott selected A plus C, then requested wider landscape dialogs and more efficient tablet space use after screenshot review. Iterations 2 and 3 are implemented locally and await refreshed device review. The baseline observations below describe the original game.

## Review goal

Make Earthword comfortable on Scott's iPhone 13 mini, iPad mini 6 and 13-inch MacBook Air. Keep its playful tiles, photography, privacy and simple static hosting. Scott will work with one assistant at a time.

## What was examined

The unchanged local game was inspected in the in-app browser at these CSS viewport sizes. These are layout probes, not physical-device or Safari certification. Phone heights deliberately include reduced space for browser controls; safe-area insets were not emulated.

| Target | Viewports checked | Finding |
| --- | --- | --- |
| iPhone 13 mini, portrait | 375 × 640 and 375 × 548 | Fits initially; hints substantially reduce board size |
| iPhone 13 mini, landscape | 812 × 320 | Existing split layout fits, but board tiles fall to 28 px |
| iPad mini 6, portrait | 744 × 1000 | Good larger board and keyboard; 80 px tiles and 62 px key height |
| iPad mini 6, landscape | 1133 × 650 | Falls back to a 500 px-wide card with 48 px tiles and 46 px-high keys |
| 13-inch MacBook Air, representative browser window | 1470 × 800 | Centered layout fits; hints reduce tile size from 64 px to 54 px |

Mac model year and display scaling remain unconfirmed, so the laptop viewport is representative rather than an exact match.

Interaction checks covered first-run help, entering six guesses, hints, Bigger text, Settings, the sound dialog without enabling audio, completed results and entering Practice. No sharing or invitations were sent.

## Findings, in priority order

1. **Phone readability gives way too quickly to fitting everything.** At 375 × 548, the fresh board uses 38 px tiles. With the first hint visible, standard text gives 25 px tiles; Bigger text gives 23 px tiles. That accessibility setting enlarges prose while making the puzzle harder to read. The fitting code permits tiles down to 16 px and the page prevents scrolling.
2. **Phone keyboard width is constrained by the card.** At 375 × 640, first-row letter keys measured about 29 × 44 px. At the shorter viewport, key height becomes 40 px. A ten-key row cannot offer 44 px-wide letter keys on a 375 px screen; reduce avoidable padding and gaps and preserve useful height instead.
3. **Small-screen header is crowded.** Four controls use 40 × 40 px buttons below 400 px width. Bigger text truncates the puzzle/date line. Preserve the title and puzzle number and give secondary scene/date information a less crowded position.
4. **iPad landscape loses the tablet treatment.** The larger tablet rules require at least 900 px height, while the split layout only applies up to 560 px height. Between those thresholds, a wide iPad gets a narrow stacked card. This is an opportunity for better proportions, not an observed overflow failure.
5. **Long dialogs hide navigation and primary actions below the fold.** At 375 × 548, the completed results sheet had about 974 px of scrollable content within a 516 px window; Copy result and Practice were near the bottom. Scrolling Help to the bottom moved its Close button above the viewport. Scrolling works, but it is not obvious that important actions are farther down.
6. **Legibility over photography needs real-device review.** The glass treatment is appealing and reduced-transparency support already exists. Check letter contrast, dimmed keyboard letters and hint text against bright photos and both themes before increasing transparency.

## Design options

### A. Keep the look and improve the fit — recommended first

- Retain the centered card, tiles, photos and existing controls.
- Use phone width more efficiently for the keyboard and keep comfortable key height where possible.
- Rebalance the compact header without hiding essential controls.
- Prevent hints and Bigger text from shrinking tiles below an agreed readable size. First recover padding and spacing; if content still cannot fit, allow deliberate scrolling in the game area while keeping input reachable.
- Keep dialog navigation available while the contents scroll; bring results actions earlier in the reading order.
- Extend larger touch-friendly tablet sizing to landscape where space allows.

This is the smallest coherent first iteration. It addresses the measured issues without introducing a new visual identity or settings.

### B. Add a wider tablet and laptop composition

Build on A. On sufficiently wide windows, put the board on the left and hints plus keyboard on the right, using the existing phone-landscape structure. Keep portrait stacked. Use available height and width together, rather than treating orientation alone as the deciding factor.

Tradeoff: larger tiles and less vertical compression, with a wider card covering more of the photograph. Review this on iPad landscape and the Air before adopting it.

### C. Put scenery first on larger screens

Build on A but retain a narrow centered card on tablets and laptops. Improve control sizing and dialog navigation while keeping the photograph dominant.

Tradeoff: the calm visual balance stays closest to today's game, but landscape tablets gain less from their extra width.

## Proposed review loop

1. Scott selected A plus C: phone usability first, with a centered game card and scenery visible on larger screens. Release approval is still pending.
2. Implement the chosen iteration on codex/responsive-design-audit. Keep main unchanged.
3. Check gameplay, hints, long content, Bigger text, both themes, dialogs, rotation and smaller window sizes. Add a small regression check for any new non-trivial fitting logic.
4. Sync changed Markdown to Notion and make a local checkpoint commit with its Changelog entry.
5. Scott tests that checkpoint on the actual phone, iPad and Air; record feedback here and repeat.
6. Once Scott is satisfied, push the review branch and open a draft pull request for final review. Merge to main only when Scott authorizes release; main deploys through GitHub Pages.

## Local preview

The HTTPS preview is now configured. On the Mac use https://localhost:8443/. On the iPhone and iPad use https://Scotts-MacBook-Air-2.local:8443/ (or https://192.168.4.207:8443/) after installing and trusting the public CA on each device. Follow docs/LOCAL-HTTPS.md for the exact steps and how to restart the server.

Mac certificate verification and public-file boundary checks passed. Scott confirmed mobile installation, full trust, local-network access and working sounds on both the iPhone and iPad mini on 20 December 2026. Clipboard, sharing, home-screen behavior and design acceptance remain pending. The earlier HTTP preview on port 8765 remains temporarily available for downloading the public CA certificate. Use HTTPS for acceptance testing. Saved progress is separate for each browser origin.

## Physical-device checks for Scott

- Open the preview in Safari on both mobile devices and confirm it loads.
- Test portrait and landscape with browser bars visible and hidden.
- Try a few Practice guesses, hints and Bigger text.
- Check whether keyboard mistakes occur and whether the board remains readable.
- Scroll Help, Settings and completed results; check how easy closing and returning to play feel.
- On the Air, try a normal window and a smaller split-screen window.
- Report the device, orientation, text setting and what felt awkward. Screenshots help when convenient.

## Not yet verified

Actual iOS/iPadOS safe areas, Safari browser-bar behavior, installed home-screen mode, screen-reader and zoom behavior, dark-theme contrast, all hint/fact lengths, native sharing and clipboard behavior, and remaining secure-context features. Scott has confirmed device-to-Mac HTTPS reachability and sounds on both devices. The audit does not claim these passed.

## Iteration 1: A plus C

Implemented locally on codex/responsive-design-audit, pending Scott's physical-device review.

- Phone header controls are 44 px; portrait keyboard keys are 48 px tall and measured 31.5 px wide in the first row at 375 px viewport width (previously about 29 px). The phone subtitle shows the puzzle number, leaving date and scene detail out of the compact header.
- Tiles keep a 36 px minimum where width permits. On short screens the board scrolls; fitting and typing keep the active row visible. The board is keyboard-focusable, has a focus indicator and a screen-reader scrolling description.
- On short landscape screens the hint/keyboard column can also scroll when its content exceeds the available height. Hint headings sit inline to save vertical space.
- Tablet landscape and laptop layouts retain a centered card (up to 560 px; 580 px on tall tablets), with more generous keys. No desktop side panel or new setting was added.
- Close buttons stay within scrolling dialogs. Copy result and Practice word precede facts, quests and stats in results. Dialog padding accounts for device safe areas.

### Verification

- node tools/test-fit.cjs: passed. Checks the actual fitting function for stable repeated fits, readable minimum sizing, narrow-width constraints, active-row scrolling and landscape column bounds. No packages required.
- Browser checks: 375 × 548 portrait with Bigger text and a hint showed 36 px tiles, 48 px-high keys and 44 px header controls, with no horizontal overflow and card plus photo controls inside the viewport.
- Entered multiple Practice guesses and asserted that the active fourth row remained entirely within the scrolling board.
- 812 × 320 landscape with Bigger text and a hint: card and photo controls remained below the header and within the viewport after compacting the hint.
- 744 × 1000 tablet portrait retained 80 px tiles and 62 px-high keys in the checked state.
- 1133 × 650 tablet landscape kept the centered 560 px card, with approximately 47 px-wide and 48 px-high keys.
- 1470 × 800 laptop with Bigger text and a hint: 560 px card, 53 px tiles and 52 px-high keys; asserted no horizontal overflow or vertical overlap.
- Scrolled Help and completed results: Close stayed visible. Practice remained functional from the reordered results actions.

### Feedback requested

Please refresh the Wi-Fi preview on the actual phone and iPad. Prioritize whether scrolling guesses feels natural, whether the active row is obvious, and whether landscape hints and keys are comfortable. Check browser bars expanded/collapsed, safe areas, dark mode and home-screen mode. These real-device behaviors remain unverified. No release or push has been authorized for this iteration.

## Iteration 2: orientation-aware space and fullscreen

Scott's Mac results screenshot showed a phone-width dialog on a wide screen. His iPad Safari screenshot showed a cramped board with a hint despite unused space above the card. This feedback refines the original scenery-first direction: use width and orientation while retaining scenery around a centered panel.

### Implemented locally

- Compact tablet/desktop header and top-aligned game area. Browser mode follows dynamic viewport height; the existing standalone/fullscreen height calibration is preserved.
- Landscape windows at least 700 px wide use a panel up to 900 px wide, with board on the left and hints/keys on the right. Portrait remains stacked.
- Dialogs widen with available space. At 800 px wide in landscape, results use two columns, and Help/Settings lists also use two columns. Phones and portrait use one column. Close remains sticky.
- Full screen in the wide header and phone Settings enters/exits native fullscreen if supported. Unsupported or rejected requests show Safari Share > Add to Home Screen instructions, including Open as Web App if shown. The controls hide in standalone apps.

### Verification

- At 1133 × 650 with Bigger text and a hint: all six rows fit with 64 px tiles (board client/content height both 414 px), card starts about 64 px from the top, photo controls remain visible.
- At 744 × 900 portrait with Bigger text and a hint: all six rows fit with 71 px tiles (456 px board height) and photo controls below 888 px.
- At 1470 × 800: results use a 940 × 544 px dialog; quest and statistics occupy separate columns, with actions near the top.
- Expanded quest/ripple content at 1133 × 450: the dialog scrolls and Close stays visible (top 40 px after scrolling).
- At 375 × 548: results return to a single 343 px-wide column; gameplay keeps 36 px tiles and 48 px-high keys. No fifth header control crowds the phone; fullscreen is in Settings.
- Native fullscreen entry and exit worked in the in-app test browser. This is not a Safari/iPad fullscreen certification.
- node tools/test-screen.cjs passes: actual handler code tested for native entry/exit, unsupported and rejected requests, and standalone hiding. node tools/test-fit.cjs also passes. No browser errors were captured.

### Next review

Refresh the HTTPS preview on the Mac and iPad. Check portrait, landscape, hints, Bigger text, results including expanded ripples, and the Full screen button. If Safari cannot enter fullscreen, verify that the Home Screen instructions appear and that the added icon opens without browser bars. Physical-device fullscreen, dynamic Safari toolbar behavior, safe areas and final design acceptance remain pending. No push or release has been authorized.

## Iteration 3: shared design standard applied

Implemented locally on codex/responsive-design-audit; not pushed, merged or released.

### Findings and changes

- White text on the former green and grey measured approximately 3.55:1 and 3.41:1. The review palette uses forest green #28773B and grey #626C65 (approximately 5.54:1 and 5.45:1), with darker orange/blue alternatives. Dark keyboard states, glass, tile edges, focus indicators and photo-credit backdrops also gained contrast. Logo assets, expressive typography, scenery, animation, optional sound and hopeful quests remain intact.
- Short-board scrolling lacked a visible explanation. A conditional cue now reserves its own space and hides when all six rows fit.
- First-use Help put its play action after the lesson. Let's play now precedes the examples.
- Dialog focus was initially placed/restored but Tab could leave the dialog; shared wrapping now covers both directions. Keyboard activation no longer blurs letter keys.

### Checked evidence

- At 375 × 548, Help's play button is visible at approximately y273–321 without scrolling. Tab and Shift-Tab wrap between its controls.
- Keyboard Space on Q enters Q and retains focus. Short and invalid guesses show recovery messages without consuming an attempt.
- At 375 × 548 with Bigger text, colour-blind mode and a hint: tiles remain 36 px, keys 48 px high, the scrolling cue ends around y257 before the hint begins around y265, and the photo credit ends around y538. The 143 px board window scrolls through 241 px of rows.
- At 1133 × 650 and 744 × 900 with Bigger text and a hint, all rows fit (414 px and 456 px); the cue is hidden. Settings wraps Tab in both directions, and Escape restores focus to Settings.
- At 1470 × 800, dark-theme completion uses the wide two-column results layout with visible actions. Dark testing used an isolated temporary copy with the existing dark theme selected; the Mac's appearance and player progress were not changed.
- node tools/test-fit.cjs, node tools/test-dialog.cjs, node tools/test-screen.cjs and python3 tools/test-contrast.py pass. The contrast script checks 40 solid palette pairs across light/dark and colour-blind states at 4.5:1 or better. This is not an audit of every composited scene or WCAG conformance.

### Review and remaining checks

Refresh the trusted HTTPS preview on all three devices. Review the deeper green, board scrolling with a hint, both tablet orientations, Help and completion dialogs, Bigger text, and whether play still feels joyful. Verify VoiceOver, browser zoom/larger system text, muted and reduced-motion feedback, Safari browser bars/safe areas, fullscreen/Home Screen, sharing and clipboard before release. Real touch accuracy remains essential for the compact keyboard-width exception. Prior device HTTPS/sound confirmation remains valid; refreshed design acceptance is pending.

## Iteration 4: balanced vertical placement

Scott's Mac fullscreen screenshot showed excess scenery below the game because the wide-screen rule anchored it immediately under the header. The game panel and photo credit now center together within main's usable space below the header. CSS safe center falls back to start alignment if content exceeds that space; the existing fitting budget and phone rules remain unchanged.

Browser viewport checks with Bigger text, colour-blind tiles and a hint: at 1470 × 918, the free space above and below the panel-plus-credit group measured 139.10 and 139.11 px after main padding. At 1133 × 650, all six rows still fit (414 px board), the card begins at y117.39 and credit ends at y586.89. At 812 × 320 the card stays below the header (y56.29 versus header bottom y54.29), and the credit ends at y310.04. At 375 × 548 the credit remains within the viewport (y537.89) and keys remain 48 px high. The rendered Mac layout was visually inspected. These are browser viewport checks; refreshed Mac fullscreen and Safari device acceptance remain pending. Local review only; no push or release.

## Release approval and final checks

Scott confirmed the revised Mac fullscreen placement looks much better and explicitly authorized final checks, documentation sync and merge to GitHub on 20 December 2026. This approval supersedes earlier local-only release holds; historical iteration observations remain unchanged. It does not convert unverified device/accessibility checks into passes.

Final checks passed: fitting regression, dialog focus, fullscreen/fallback handler, 40 theme/colour-blind palette contrast pairs, HTTPS public-file boundary, inline JavaScript syntax and whitespace. Notion query and sync plan found all 16 project Markdown files aligned before release status updates. VoiceOver, zoom, full composited-photo contrast and remaining Safari sharing/Home Screen behavior are follow-up verification gaps. PR #5 merged as 05b893c1597d36e204fda2d79b201029d51661ae. GitHub Pages deployment run 50670615784 completed successfully. The public HTML at https://bearhenson.github.io/earthword/ exactly matched the released index.html; the live Help and game rendered successfully with no captured browser errors. Local main was fast-forwarded to the merge. This release is live.

## Local iteration 5: guide tabs and tagline

Branch codex/help-about-credits, based on released main at 64c62a3. Scott requested Credits and About alongside How to Play, then approved “A little word. A bigger world.” as the tagline and requested appropriate logo/brand placements. Implementation is local and unmerged; copy, artwork and device acceptance remain pending.

### Content and identity

- Credits thanks Unsplash and its photographers, repeats the currently loaded photo's credit, and links to https://github.com/bearhenson/pale-blue/blob/main/docs/zen-mode-research.md. That source was read through GitHub and the local Pale Blue mirror; copy describes inspiration and browser-generated sound without promising health outcomes.
- About opens with the approved tagline and credits science-based solutions explored at https://drawdown.org/explorer and https://regeneration.org/nexus. It thanks Pachamama Alliance for introducing Scott to four levels of action and links to https://pachamama.org/courses/climate-action-now-online-course. All source pages were reviewed; four-level wording is Scott's personal attribution, not a claim about the current course syllabus.
- Full logo and banner SVG/PNG, og.png, the inline Help logo, wider header, page title/description and manifest description carry the tagline. Compact Earth marks and icons remain unchanged. The full logo's white lettering sits on a contrasting forest-green ribbon. The generated logo and banner were visually inspected, with SVG labels, PNG dimensions, exact banner/og consistency and inline-logo consistency checked.

### Interaction evidence

- Checked 375 × 548, 744 × 1000, 1133 × 650, 1470 × 800 and short 812 × 320 browser viewports. Bigger text and colour-blind mode were enabled in the main preview checks. Credits/About cards use two columns in wide landscape and one in portrait.
- At 375 × 548 with Bigger text, tabs measured 93 px wide and 57.59 px high before the final padding refinement. After adding the 270 px full tagline logo and refining padding, Let's play ends at y507.59 within the content boundary y512. The phone header omits the tagline; the wide header shows it and the playing panel stays vertically balanced.
- Close and tabs remain visible when About content is scrolled (tested scrollTop 802). Tab enters the active panel; arrows wrap through tabs, Home/End select the boundaries, inactive tabs leave the Tab sequence, Escape restores focus to ?, and reopening selects How to Play. Shift-Tab at Close wraps to Let's play in the active panel.
- Dark-theme About was visually checked using an isolated temporary copy without changing the Mac's appearance; no horizontal content overflow or browser errors were captured. The tagline ribbon and generated artwork were inspected separately after the brand update.
- node tools/test-help.cjs, node tools/test-dialog.cjs, node tools/test-fit.cjs, node tools/test-screen.cjs, python3 tools/test-contrast.py and python3 tools/test-serve.py pass. Inline JavaScript syntax, brand export consistency and whitespace checks pass. Existing 40-pair palette checks remain partial evidence, not accessibility certification.

### Next review

Refresh the trusted HTTPS preview and open ?. Review all three tabs, the copy and source links, scrolling with Bigger text, both orientations, and the updated full logo/share artwork. Check real iPhone/iPad Safari and VoiceOver; those are unverified. Third-party social preview caches cannot show these local-only assets until an approved release. No push, merge or deployment was requested for this iteration.

### Phone Credits width refinement

Scott's iPhone screenshot showed “A world worth looking at” wrapping with its last word alone. At widths up to 430 px, the guide now uses 8 px safe-area-aware outer side margins, 12 px sheet padding and 14 px card padding. At 375 px, this increases heading space from 259 to 299 px and the dialog from 343 to 359 px; typography is unchanged.

Browser verification with Bigger text: the heading occupies one 26.25 px line at 375 × 640 with no horizontal content overflow. At 375 × 548, Let's play ends at y499.59 within the content boundary y520. At 320 px wide, the heading wraps naturally and content still does not overflow. The 744 px tablet dialog remains 640 px wide. This is a local viewport check; Scott's refreshed iPhone Safari confirmation remains pending. No push or release.

### Approved medium italic tagline refinement

Scott approved the unboxed medium italic preview after rejecting the green ribbon and heavier lettering. The full logo now uses Fredoka Medium (500), outlined with a 12-degree oblique transform matching the approved preview. There is no box, ribbon or border. The primary transparent logo uses black; Help, About and wider header text adapt black/white to the theme, while the existing dark share banner uses white. README and brand-guide images use the banner for legibility in both document appearances. Compact marks and app icons are unchanged.

Rebuilt logo/banner SVG and PNG plus og.png, refreshed the inline Help logo, and verified export dimensions, tagline transforms, absence of a tagline rectangle, exact banner/og equality and inline/master SVG consistency. The builder now takes Bold and Medium font files. Existing tile outlines and Earth artwork are unchanged.

Browser checks: at 375 × 548 with Bigger text, Help's unboxed logo and Let's play remain visible, and About has no horizontal content overflow. Computed About and wide-header text report weight 500 and oblique 12deg; the light logo/text are black. An isolated dark-theme preview shows white unboxed lettering, visually inspected in Help. No Mac appearance setting was changed. Existing Help-tab checks and whitespace validation pass. Scott's final device review remains pending; this checkpoint stays local and unmerged.

### Help and tagline release approval

Scott approved the completed local experience and explicitly authorized final checks, Notion/Markdown synchronization and merge to main. This approval through ea36619 supersedes the local-only holds above; historical observations remain intact. Unverified accessibility and Safari checks remain follow-up gaps, not passes.

Final checks passed: Help tabs, dialog focus, fitting, fullscreen/fallback, 40 palette contrast pairs, HTTPS public-file boundary, JavaScript/manifest syntax, tagline export dimensions and transform, absence of tagline rectangles, inline/master logo equality, banner/og equality and whitespace. The fresh Notion query and sync plan found all 16 Markdown mirrors aligned before release-status edits. PR #6 merged as d11cb50f4515804cb5e99bb7f4bdaef9b96877bd. GitHub Pages deployment 50677585295 completed successfully. The public index.html, og.png, full logo SVG/PNG, banner PNG and manifest exactly matched the reviewed files. Live How to Play, Credits and About tabs rendered correctly with no captured browser errors; computed tagline typography reports weight 500 and oblique 12deg. Local main was fast-forwarded to the merge. This release is live.

## Accessibility verification: local review

Branch codex/accessibility-verification, baseline released main at 3de46d6. Changes stay local. Scott selected iPhone 13 mini first; iOS/iPadOS versions are not yet recorded. VoiceOver has not been listened to or verified on either mobile device.

### Findings and local fixes

1. Mac Safari at confirmed 300% page zoom clipped the right side of the keyboard. A 488 × 258 browser probe with Bigger text and a hint reproduced it: the fitted board was 165 px wide, but the cue enlarged its wrapper to about 192 px, placing the keyboard's right edge at x492 in a 488 px window. fit() now constrains the wrapper width. Below 600 px, narrow landscape windows stack rather than forcing a 260 px controls column beside the board.
2. Too little available height could reduce the board to a sliver and strand controls. A complete row is now retained; main can scroll vertically with safe top alignment when content exceeds its height. Side-by-side controls retain at least a 96 px scrolling window.
3. At 320 × 180, Help's title and tabs left a zero-height content region. A compact Close/tab row below 361 px height leaves a 50 px content window in the checked Bigger text state; Let's play can be brought fully into view. The dialog's accessible name remains Explore Earthword in the browser accessibility tree. Actual VoiceOver announcement remains unverified.

### Evidence and status

| Check | Evidence | Status |
| --- | --- | --- |
| Mac Safari page zoom | Native Safari Page Menu confirmed 200% and 300%. The original 300% clipping was visually captured; after local changes the layout stacks and the rightmost P key is visible. Safari zoom was restored to 100% and the test tab closed. Native scroll-gesture automation failed, so full Mac Safari scrolling acceptance remains incomplete. | Partial |
| Browser high-zoom probes | At 488 × 258, the game stacks with no horizontal main overflow and a 36 px board row; Delete can be brought into view. At 320 × 180, main width/content width both 320 px; Delete was reachable and compact Help retained its accessible name, Close and tabs. | Passed checked cases |
| Normal layout regression | Checked Bigger text/hint states at 375 × 548, 812 × 320, 744 × 1000 and 1133 × 650 without horizontal main overflow. Tablet portrait board height 510 px; landscape 414 px. Phone portrait keys remain 48 px high. | Passed checked cases |
| Code regressions | Fitting, Help tabs, dialog focus, fullscreen/fallback, palette contrast and HTTPS public-file boundary checks pass; whitespace check passes. | Passed |
| iPhone 13 mini Safari 200% | The original portrait 200% screenshot showed collapsed, unscrollable guesses. After refreshing the local fix, Scott confirmed he can scroll the guesses and reach the keyboard. This confirms the reported case; it does not complete the other zoom/dialog, landscape or VoiceOver checks. | Passed reported portrait case (Scott confirmed) |
| iPhone VoiceOver | Spoken names, selected tabs/switches, touch exploration, modal containment, guess/error/hint announcements and return to play. | Not yet tested |
| iPad mini 6 Safari and VoiceOver | Same flows, both orientations, browser bars and multitasking where used. | Not yet tested |

The in-app viewport probes are not browser zoom or iOS emulation certification. The game's Bigger text setting is not a substitute for a 200% text-resize test. These partial checks do not establish WCAG 2.2 AA conformance.

### Device review procedure

Use the trusted local URL https://Scotts-MacBook-Air-2.local:8443/ and refresh after each checkpoint. Record device/OS, orientation, browser zoom, Bigger text state, screen/action, expected result and what happened. Preserve existing progress; do not reset storage.

1. With VoiceOver off, check Safari Page Menu zoom at 100% and 200%, then pinch zoom/pan. In portrait and landscape, inspect the puzzle with a hint, Settings and all three Help tabs. Verify every essential action is reachable by scrolling, content is readable, tabs and Close remain usable, and browser bars do not cover input. Restore the preferred zoom afterward.
2. At 100%, enable VoiceOver through Settings > Accessibility > VoiceOver or the user's existing shortcut. Remember that swiping left/right moves focus, double-tapping activates, and three-finger swiping scrolls. Know how to turn it off first (the configured shortcut or Siri).
3. Explore the ? control, dialog name, Close, tabs and each panel. Activate Credits/About and hear their selected state. Confirm the puzzle behind the modal is not navigable; close and verify return to the originating control. Check Settings switches announce their state and change it correctly.
4. Enter a short guess and activate Enter: hear the error and retain the attempt. Enter a valid five-letter guess of the user's choice: hear letter feedback and the hint once, including when sound is muted. Explore the current row and Delete. Do not mark this passed from an accessibility-tree snapshot alone.
5. Repeat on iPad mini 6, including both orientations. Combine VoiceOver and enlargement only after each works separately. For completion/results, clipboard and sharing, use an available completed round and avoid sending an invitation solely as a test.

References: https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios, https://support.apple.com/guide/iphone/customize-your-safari-settings-iphb3100d149/26/ios/26, https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html and https://www.w3.org/WAI/WCAG22/Understanding/reflow.html. Safari menu labels vary by OS version.

## Phone header date and scene restored: 22 December 2026

Scott asked for the short date and scene name to return to the phone header, and for a leftover local-preview note to be removed from the full screen instructions. Both are implemented on a review branch from main at 3de46d6, not released.

Browser viewport checks at 320, 351, 360, 375 and 390 px wide, with and without Bigger text, in US, UK and German date formats: the date and scene fit without truncation. The header grows about 15 px, so tiles at 375 × 640 with a hint go from 42 to 40 px (40 to 37 px with Bigger text), above the 36 px minimum. Fitting, dialog, Help, fullscreen and palette contrast checks pass. Actual iPhone Safari review is pending.

## Launcher and shared controls: 23 December 2026

Local work on claude/project-thread-ncmbp1, not released. Browser viewport checks covered the launcher and all three games at 320 × 568, 360 × 640, 375 × 548, 375 × 629, 390 × 844, 744 × 1026, 1133 × 650, 1280 × 700 and 812 × 320, with and without Bigger text: no sideways scrolling, and header buttons stay at least 44 px. With standard text the launcher fits without scrolling at every size. Daily Word tiles stay at 36 px or more. Seed Letters scrolls on the shortest screens. At 320 px wide, Little Crossword's name wraps onto two lines, and with Bigger text Daily Word's date line is cut short.

Light and dark appearance, colour-blind tiles, first-visit guides, dialog Tab wrapping, Escape, calm sound start, crossword completion, Home and progress labels were exercised in the browser. A saved game in the current live format kept its guess, streak, ripples and Hints setting. The fitting, dialog, Help, fullscreen and launcher checks pass, and solid text pairs, including text on grey buttons, were at least 4.5:1 apart from green on grey, which was then changed to the main text colour.

Not checked: real iPhone, iPad and Safari, VoiceOver, and real full screen entry. `tools/test-contrast.py` and `tools/test-serve.py` were updated but not run, because this Mac's Python is waiting for the Xcode license; the contrast pairs were checked with an equivalent script.

### Shared background and release approval

Scott asked for the Daily Word background in all three games, kept the names and approved the release to main on 23 December 2026. The three pages load the same scene and photo and show its credit. Repeating the nine viewport sizes, with and without Bigger text, found no sideways scrolling. At 375 × 629 all three games fit without scrolling. At 375 × 548 Little Crossword's whole keyboard is on screen, while Seed Letters and the photo credit need a short scroll. Little Crossword also scrolls at some sizes with Bigger text. Practice rounds still change and step through photos.

Python works again on Scott's Mac, so the 40-pair contrast check, the preview file check and the crossword puzzle check were run and pass, along with the fitting, dialog, Help, fullscreen, launcher and Seed Letters checks. All clues and facts were read through, and the whale, peat and ant facts were checked against published sources. Real iPhone and iPad checks and VoiceOver remain open after release.

## Two years of puzzles for the new games: 23 December 2026

Little Crossword and Seed Letters each have 731 everyday puzzles, plus special ones for a few dates. Scott asked for them to be merged to main on 23 December 2026.

The schedule check passes for 24 December 2026 to 31 December 2036: the numbers match Daily Word, everyday puzzles are at least 731 days apart, no date repeats an everyday puzzle from an earlier year, and no everyday puzzle contains that day's daily word. The crossword, Seed Letters, launcher, fitting, dialog, Help, fullscreen, contrast and preview file checks pass.

Browser viewport checks used simulated dates: both games at 375 × 629, including the longest Earth word and longest crossword clue with Bigger text, the crossword at 744 × 1050 and Seed Letters and the launcher at 1440 × 780. Nothing scrolled sideways and there were no console errors. With Bigger text and the longest clues, the crossword scrolls inside the page. Finishing a crossword, finding an Earth word, bonus rounds and the launcher's progress labels were exercised.

Not checked: real iPhone, iPad and Safari, VoiceOver, and the new Seed Letters clues and facts and the three and four letter crossword clues against published sources. Difficulty has not been tried with players.

## Fact check of the new clues: 24 December 2026

This closes the open fact check above. All 742 Seed Letters clue and fact pairs and all 3,865 Little Crossword clues were read in full. About 45 that looked doubtful or rested on a precise number, record or recent figure were looked up in published sources such as NOAA, USGS, the National Park Service, bird and wildlife organisations, research papers and Wikipedia. The rest were judged by Claude's own knowledge and not looked up one by one.

35 were changed: 20 in Seed Letters and 15 in Little Crossword. They were wrong, out of date, stated more firmly than the evidence allows, or gave a misleading sound or size as a hint. No answers, grids or dates changed. The facts Little Crossword borrows from Daily Word were not part of this check.

The crossword, Seed Letters, schedule, launcher and fitting checks pass. Scott approved the release to main on 24 December 2026.

## Rotation and clue navigation prototype: 25 December 2026

The review reproduced a clipped top petal after opening a Seed Letters hint and rotating from 375 × 548 to 812 × 320. In Little Crossword, phone layouts showed the current clue and arrows without the Across and Down lists. The local prototype gives Seed Letters a separate scrolling area for secondary content in short landscape and adds a crossword sheet that jumps to a selected clue.

Checkpoint on codex/clue-navigation-landscape: all eight existing regression scripts, both puzzle validators and the focused clue selection/focus regression pass. The local HTTPS preview was inspected in the in-app browser at 375 × 548, 812 × 320, 744 × 1050 and 1440 × 780. After a hint and rotation, the short landscape flower occupies y=83–261 and Enter y=167–215, within the 320 px viewport with Bigger text enabled. The review found the hint and found-word panels overlapping inside the new scroll area; explicit grid rows fix that overlap. Both text sizes were inspected in short landscape, and portrait recovery keeps Enter reachable. The tablet portrait flower is 360 px wide. The crossword sheet was inspected at phone, tablet and desktop sizes; Across and Down selection closes it and returns focus to a grid tile. These are browser emulation checks. Actual iPhone/iPad Safari, VoiceOver, touch accuracy, completed-game states and full accessibility acceptance remain pending.

### Release and deployment verification

Scott authorized pushing and merging this checkpoint on 25 December 2026. PR #11 (https://github.com/bearhenson/earthword/pull/11) merged adc7f5c into main as 1b64fea after the Changelog check passed. GitHub Pages build and deployment run 54 completed successfully. HTTPS requests to the live launcher, Daily Word, Little Crossword and Seed Letters returned 200; both changed game pages matched the merged local files byte for byte. This releases the reviewed layout and clue navigation changes while leaving the physical-device and accessibility checks above open.

Reviewed all 18 project Markdown documents for this release. README.md, ROADMAP.md, ARCHITECTURE.md, DESIGN.md, CHANGELOG.md and this audit were updated in Notion and their Markdown mirrors. Brand, project instructions, HTTPS setup, action ideas and decision records require no changes for this release.

## Fullscreen navigation fix: 25 December 2026

Scott reported Home leaving fullscreen in Ecosia on his Mac and asked for the fix to be published. The root cause is top-level page navigation unloading the fullscreen document. shell.js now retains the fullscreen owner and presents subsequent internal pages in a single same-origin frame. Original controls are hidden and inert, the visible page receives focus, its URL/title remain current, and its fullscreen controls operate on the owner. Hidden host audio is paused.

Actual Mac Ecosia testing on the local HTTPS preview passed Daily Word → Home → Little Crossword and Daily Word → Home → Seed Letters, with Exit full screen still shown. Browser Back returned to Home while retaining fullscreen. Explicit Exit, reentry and Escape worked. After explicit exit, Home stayed windowed. Typing Q in the crossword, returning Home and reopening restored Q and the launcher showed Keep going; the test letter was removed afterward. Initial automation lost access to a window after an exit; repeating the flow in a fresh Ecosia window confirmed exit and reentry. The in-app browser did not retain fullscreen across tool interactions, so its fullscreen results are not treated as device evidence.

All eight existing regression scripts, both puzzle validators and shell.js syntax checks pass. The expanded fullscreen regression covers navigation filtering, hidden/inert host controls, focus and URL updates, and hosted enter/exit behavior. Core game layouts and branding are unchanged. Safari/iPhone/iPad, VoiceOver, audible sound transitions, completed-game More games, and OS browser fullscreen via Control–Command–F were not exercised. These remain verification gaps, not conformance claims. Scott authorized publication. PR #12 (https://github.com/bearhenson/earthword/pull/12) merged the fix into main as 85feb8c after the Changelog check passed. GitHub Pages build and deployment run 56 succeeded. HTTPS requests for the live shell.js and shell.css returned 200 and matched the tested local files byte for byte. All 19 project Markdown documents were reviewed; affected docs and decision 0007 are synchronized with Notion.

## Where's home? and neighbours, 26 December 2026

Checked on claude/project-thread-j5516m. Scott approved the release on 26 December 2026 (PR #13), before the checks listed as open below. Browser probes in Chromium at 375 × 812, 320 × 568 (dark), 667 × 375, 744 × 1133 and 1280 × 800 (dark). The launcher shows all three games and Where's home? without scrolling at each size. On a 320 × 568 screen this needed a smaller logo and a one-line button.

Flow checks passed: typing Leeds (not yet covered), then Seattle, then Make this home; solving a past Daily Word; the neighbour card; We spotted one!; the copied result; switching back to the whole Earth from Settings; and typing in the pop-up over Little Crossword and Seed Letters without the letters reaching the puzzle. `node tools/test-regions.cjs` fails until every picture is in place: four of the 14 are stored so far, and the other ten neighbours show their emoji. Its other checks (places, rotation, licences and quests) pass with stand-in files. The existing regression scripts pass. Safari, real iPhone and iPad, VoiceOver, high zoom and Bigger text with the new card have not been checked.

PR #13 (https://github.com/bearhenson/earthword/pull/13) merged this into main as 9b17f34 after the Changelog check passed. GitHub Pages build and deployment run 58 succeeded. The live pages, shared files and four pictures returned 200 and matched main byte for byte.

The other ten pictures were added on claude/project-thread-j5516m on 26 December 2026, and Scott approved their release the same day (PR #14). All 14 were viewed for species and suitability. The Steller's jay and red alder use Commons photos taken in Washington instead of the Wikipedia lead pictures. `node tools/test-regions.cjs` now passes with the real files.

## Smoother play: 28 December 2026

Scott reported that the game felt laggy. The fix is PR #15. Scott approved its release on 28 December 2026, before the device checks listed as open below. Measured in Chromium at 390 × 844 and 2× scale, without a graphics chip, so the figures show the work the device is asked to do, not the frame rate on a real phone. The drawing process used this share of one processor core:

| Case | Before | After |
| --- | --- | --- |
| Daily Word, idle, aurora scene behind the photo | 68% | 1% |
| Daily Word, typing and turning over a guess | 42% | 4% |
| Winning leaves | 40% | 14% |
| Little Crossword, typing | 27% | 4% |
| Seed Letters, bee and butterfly moving | 61% | 5% |

The test browser held 60 frames a second before and after, so it did not reproduce the lag itself. Turning the card's live blur off in the old version removed most of the work, which is why it was replaced.

Before and after screenshots of Daily Word, Little Crossword, Seed Letters and the launcher, in portrait, landscape, light and dark, and after rotating and scrolling, differ by about 1 level in 255 or less on average, and the card's size and place are the same. The solid card with more contrast was inspected. The fitting, dialog, Help, launcher, regions, schedule, fullscreen, contrast and preview file checks pass. Not checked: Safari, real iPhone, iPad and Mac.

## Seed Letters word list and Show all words: 30 December 2026

Checked on claude/project-thread-b3v22a in the built-in Chromium browser at 320 × 568, 375 × 629, 744 × 1050 (dark), 812 × 330, 1133 × 670 and 1440 × 780, with Bigger text before showing the words at 375 × 629, 812 × 330 and 1133 × 670. No console errors, and no sideways scrolling at 320 px.

Passed: words typed out of order are listed alphabetically; the pop-up closes with Escape and play goes on; after Show all words the count and raindrops stay the same, typing and tapping letters add nothing, and focus moves to the list; a reload keeps the words shown; a bonus flower starts fresh and leaves today's saved words alone; the launcher says Done today. Review fixed a shown Earth word that was still filled green like a found one. The existing regression scripts pass, with new launcher cases for a finished flower.

Not checked: Safari, real iPhone, iPad and Mac, VoiceOver, and Bigger text after showing the words. Scott asked for the release to main on 30 December 2026.

## Seed Letters Show hints: 30 December 2026

Checked on claude/project-thread-b3v22a in the built-in Chromium browser at 320 × 568 (light, and dark with Bigger text), 375 × 629, 744 × 1050, 812 × 330 and 1440 × 780. No console errors.

Passed: the grid's totals match the 29 everyday words of the day, found ones included, and match the number Show all words lists; both buttons beside the word list are 88 × 44; Escape and Keep growing close the pop-up; the buttons go away after Show all words. The longest puzzle has ten word lengths, so extra columns were added to the grid by hand at 320 px. That made the whole pop-up slide sideways and hid the totals. Now only the grid scrolls and the totals stay in view. The existing regression scripts pass, with a new one for the counts.

At 320 × 568 the page scrolls about 80 px to reach the end of the word list. Not checked: Safari, real iPhone, iPad and Mac, and VoiceOver. Scott approved the release on 30 December 2026.

## See-through board: 30 December 2026

Checked in the built-in Chromium browser: the launcher at 375 × 629 (light and dark) and Settings at 320 × 568 with Bigger text; Daily Word at 375 × 629 (light and dark) and 1440 × 780 (light and dark); Little Crossword at 375 × 629, 744 × 1050 (dark) and 1440 × 780; Seed Letters at 375 × 629 and 812 × 330. No console errors.

Passed: the board starts at 50%; the setting changes it at once, is kept after a reload, and reaches solid at 0%. The contrast check now includes the main text, headings and keys on the see-through layers over plain black in light mode and plain white in dark mode. It found headings and dark keys below 4.5:1, so their colours were changed; all pass at 50% and 60%. The other regression scripts pass.

Not checked: every daily photo, text that sits on the card alone, reduced transparency in a browser, Safari, real iPhone, iPad and Mac, and VoiceOver.

## See-through game, up to 100%: 30 December 2026

Checked on claude/project-thread-b3v22a in the built-in Chromium browser. At 100%: Daily Word at 375 × 629 (light, and dark before the final outline changes) and 812 × 330; Little Crossword at 1440 × 780; Seed Letters at 375 × 629 and 744 × 1050 (dark), with the Show hints and results pop-ups; the launcher and the guide at 1440 × 780; Settings at 375 × 629. At 50%: Daily Word, the guide and Seed Letters at 375 × 629. No console errors.

Passed: the slider reaches 100%, and every surface seen fades, pop-ups included. Letters, icons and outlines stay. Tile and key colours show as outlines. The first try left dark letters and outlines hard to see over the dark part of the photo, so the glow was made stronger and outlines got a light edge. The growth bar had vanished at 100%, so it got an outline too. The contrast check passes for text at 50% and for each main text colour against its glow. The other regression scripts pass.

Not checked: smoothness, because the browser pane was hidden and does not animate there; every daily photo; Bigger text and colour-blind tiles at 100%; the Daily Word results; Safari, real iPhone, iPad and Mac, and VoiceOver. Small text at 100% depends on the photo and is harder to read than at 50%. Scott approved the release on 30 December 2026.

## Found words in Show hints: 30 December 2026

Checked on claude/project-thread-b3v22a in the built-in Chromium browser with nine words found, at 375 × 629 (light), 744 × 1050 (dark) and 1440 × 780 (light), at 50% see-through. Each two-letter pair has its own row with the found count, the total and the found words. Long lists wrap beside their pair, nothing scrolls sideways, and there were no console errors. The regression scripts pass.

Not checked: Bigger text, Safari, real devices and VoiceOver. Scott approved the release on 30 December 2026.

## Daily photo on the home screen: 30 December 2026

Checked on claude/project-thread-b3v22a in the built-in Chromium browser: the launcher at 375 × 629, 320 × 568, 812 × 330 and 1440 × 780 (light) and 744 × 1050 (dark) at 50% see-through, and at 375 × 629 with a dark aurora photo at 50% and 100%.

Passed: the launcher shows the same photo as the games, with links to the photographer and Unsplash, and Help repeats the credit. The credit was first cut off on short phones, so the game cards there are tighter; the page now fits at 375 × 629 and 320 × 568 without scrolling. The black tagline was hard to read over the dark photo at 100%, so it now has a soft light edge. The regression scripts pass.

On a short sideways phone (812 × 330) the credit is reached by scrolling a little.

Not checked: every daily photo, the launcher with a home region chosen, Bigger text, Safari, real devices and VoiceOver. Scott approved the release on 30 December 2026.

## Found wild words in Show hints: 30 December 2026

Scott reported found words missing from Where to look, with screenshots. All six missing words were wild ones, which the first version left out on purpose. They are now listed with their 🦋 and kept out of the counts. The same screenshots showed the close button covering the end of the first line, so text under a pop-up's title now stops short of it.

Browser checks used the same 14 words as the screenshots. All 14 appear and the counts are unchanged (8 of 29 everyday words). The sheet was inspected at 1440 × 780, 375 × 629 and 744 × 1050, the last in dark mode, with no sideways scrolling at phone width. The Node test suite passes, with new cases for wild words. Physical devices, Safari, VoiceOver and Bigger text were not checked.

## Bonus words and a bigger main list: 30 December 2026

Scott agreed to rename wild words to Bonus words and to move familiar ones onto the main list. 3,977 words moved, chosen by reading through the bonus words that Apple's built-in English vocabulary knows. No word was added or removed, so every guess that worked before still works.

| Per flower | Before | After |
| --- | --- | --- |
| Main words, middle flower | 42 | 58 |
| Main words, smallest to largest | 23 to 117 | 29 to 192 |
| Bonus words, middle flower | 85 | 68 |

The puzzle check, the ten-year schedule check and the rest of the Node suite pass. In a browser, a flower already in progress kept its words and raindrops, and its count changed from "8 of 29 words, 6 wild" to "12 of 57 words, plus 2 bonus". The game and Where to look were inspected at 375 × 629, 744 × 1050 (dark) and 1440 × 780. The word choice is a judgement, not a measured one, so families may still meet a familiar word marked as a bonus. Physical devices, Safari, VoiceOver and Bigger text were not checked.

Scott approved the release of this and the found-words fix to main on 30 December 2026 (PR 20). The unchecked items above stay open.

## See-through default at 45%: 31 December 2026

Scott tried the game on a phone, reported that the see-through look did not work as well as on the desktop, and asked for a 45% default, merged and live.

All four pages were rendered at 375 × 629 in WebKit, Safari's engine, on the Mac (macOS 27.2). Colours, glow, tiles, keys, pop-ups and the slider drew correctly, so no separate phone fault was found. On a phone the card covers almost the whole picture, so the photo sits behind nearly all the text. With nothing saved, every page and the Settings slider now start at 45%; moving the slider still saves the player's own choice. The contrast check passes at 50%, which is stricter than the new default.

This was not a real iPhone, and the Home Screen app, touch dragging of the slider and VoiceOver were not checked.
