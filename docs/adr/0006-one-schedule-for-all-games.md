# 0006. One number and one schedule for all games

Date: 2026-12-23 · Status: Accepted

## Context

Little Crossword and Seed Letters started with 10 and 7 puzzles that took turns, each with its own numbering. Scott asked for two years of puzzles in both, the same number as Daily Word, special puzzles on a few dates, and never the same puzzle on the same date from one year to the next.

## Decision

All games count days from 1 January 2026. The two newer games follow the daily word's rotation from decision 0003, so each has exactly as many everyday puzzles as the rotation has words (731). A few dates have their own short lists that take turns by year. Both files are scrambled as in decision 0002.

## Consequences

- One schedule to understand and one test for it. An everyday puzzle comes back after two years at the earliest, on a different date.
- Puzzles can be ordered so that none gives away that day's daily word. Changing the word list's length means changing both puzzle lists too.
- Special puzzles do repeat on their date, after several turns.
- Scrambling stops a casual look at the source. It can't stop a determined person, because the browser has to unscramble the puzzles to show them. Only a server that checks answers could do that.
- The puzzle files add about 0.8 MB, each loaded only by its own game.
