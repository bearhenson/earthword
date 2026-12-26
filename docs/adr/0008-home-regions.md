# 0008. Home regions chosen by the player, with one shared puzzle

Date: 2026-12-26 · Status: Accepted for review; not released

## Context

A family suggestion: use Earthword to discover the plants and animals where a player lives, and let them type the place. A different puzzle for each region would stop friends comparing results and would need two years of puzzles for three games, for every region. Children play the game, so asking a device for its location, or sending a typed place to a service, is out.

## Decision

Everyone keeps the same daily puzzles. A player picks a home region by typing a place or choosing from a list, and only the end of Daily Word changes: a local neighbour in place of the planet fact, and a local quest every third day. A list of towns from GeoNames inside `regions.js` does the lookup on the device. Pictures come from Wikipedia articles, resized and stored in `neighbours/` with their credits. The Pacific Northwest is first.

## Consequences

- No server, key or location permission. The game still works if Wikipedia is down, and children's devices don't contact Wikipedia unless someone taps a link.
- Only listed towns are found. Places outside a region get a "not yet" answer.
- Each region needs its own checked cards, pictures and town list, so regions arrive one at a time.
- Most pictures use Creative Commons licences. Every card must keep its credit and licence link, and the resized pictures stay under the same licence.
- On every third day, families in different regions can see different quests.
- Stored pictures don't change when Wikipedia's do, so nothing unchecked appears.
