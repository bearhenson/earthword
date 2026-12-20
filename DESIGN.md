Earthword design. Notion is the master copy; this file is its repository mirror.

## Product direction

A joyful daily climate and nature word game for kids and families. Preserve the playful tiles, calm nature photography, hopeful learning and optional team quests. Readability, accessibility and comfortable input take priority when space is limited. Brand assets, colours and typography are defined in brand/BRAND.md.

## Current release state

The live site follows main. The A plus C responsive iteration is implemented locally on codex/responsive-design-audit and has not been pushed, merged or released. Physical-device acceptance is pending. Historical measurements and iteration checks live in docs/DESIGN-AUDIT.md; implementation details belong in ARCHITECTURE.md and delivery status belongs in ROADMAP.md.

## Approved design direction: A plus C

- **Phones first.** Use screen width for the keyboard, preserve 44 px header controls and 48 px portrait key height, and simplify secondary header information.
- **Readable guesses.** Keep tiles at least 36 px wide where the viewport width allows. When the screen is too short, scroll the guesses instead of shrinking the letters; typing keeps the active row visible. Review how discoverable this scrolling feels on real devices.
- **Landscape phones.** Keep the existing board-left, controls-right arrangement. Compact hints and allow the controls column to scroll when necessary.
- **Scenery on larger screens.** Retain a centered game card with generous scenery around it. Tablet landscape gets larger keys. Do not add the wider two-column desktop composition from option B.
- **Reachable dialog actions.** Close stays visible while content scrolls. Copy result and Practice word come before facts, quests and stats in results.
- **Accessible choices.** Preserve Bigger text, colour-blind tiles, keyboard play, focus management, motion preferences and device safe areas.

The implemented sizes are an initial review checkpoint, not proof of physical-device usability. Refine them through Scott's feedback.

## Review devices and acceptance

The primary devices are iPhone 13 mini, iPad mini 6 and a 13-inch MacBook Air. Check portrait and landscape, browser bars expanded and collapsed, Bigger text, long hints and results, light and dark themes, and home-screen mode. On the Mac, include a smaller window.

Before release, Scott confirms that guesses remain readable, the current row is obvious, touch controls feel comfortable, dialogs are easy to leave, and scenery supports the game without compromising legibility. Browser viewport probes supplement these checks.

Use the trusted HTTPS preview for physical-device acceptance; setup and certificate instructions are in docs/LOCAL-HTTPS.md. Mac HTTPS verification is complete. Scott confirmed certificate trust, local-network access and working sounds on both the iPhone and iPad mini on 20 December 2026. Clipboard, sharing, home-screen behavior and design acceptance remain pending.

## Review and handoff

Scott uses one assistant at a time. Work on the review branch, keep Markdown mirrors synchronized with the master Notion pages, and save local checkpoint commits for device testing. Record feedback in docs/DESIGN-AUDIT.md. Push and merge to main only when Scott authorizes the corresponding step. A merge deploys the game.

Update this document when the approved design changes. Preserve historical audit measurements rather than rewriting them as current behavior.
