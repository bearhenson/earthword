# Decision records

Short notes on the big choices in Earthword: what we decided, why, and what it costs us. One file per decision, numbered in order. When a decision changes, write a new record that replaces the old one, and mark the old one "Replaced by" the new number rather than deleting it.

| No. | Decision | Status |
| --- | --- | --- |
| 0001 | `0001-one-self-contained-page.md`: one self-contained page, no build step | Replaced by 0005 |
| 0002 | `0002-scrambled-word-list.md`: keep the answers in a scrambled `words.js` | Accepted |
| 0003 | `0003-two-year-word-schedule.md`: a two-year word cycle | Accepted |
| 0004 | `0004-local-https.md`: trusted HTTPS for local device testing | Accepted for local testing |
| 0005 | `0005-launcher-and-shared-pages.md`: a launcher and separate game pages with shared files | Accepted |
| 0006 | `0006-one-schedule-for-all-games.md`: one number and one two-year schedule for all games | Accepted |

Decision 0007: [Preserve fullscreen across game navigation](0007-preserve-fullscreen-navigation.md) — Accepted, 25 December 2026.

Decision 0008: [Home regions chosen by the player, with one shared puzzle](0008-home-regions.md) — Accepted for review, 26 December 2026.

## Writing a new one

Name it `docs/adr/NNNN-short-title.md` with the next number, create its Project Docs page in Notion first, and add a row above. Each record has:
- a title with its number, and a line with the date and status (Proposed, Accepted, or Replaced by NNNN)
- **Context:** the problem and what pushed us to decide
- **Decision:** what we chose, in a sentence or two
- **Consequences:** what gets easier, what gets harder, and what we gave up
