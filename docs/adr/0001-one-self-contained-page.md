# 0001. One self-contained page, no build step

Date: 2026-12-11 · Status: Replaced by 0005

## Context
Earthword is Scott's first Claude project and should stay easy to read, change and host for free. It's a small game for kids and families, with no accounts or shared data.

## Decision
The whole game lives in one `index.html` with plain HTML, CSS and JavaScript: no framework, bundler or npm packages. Only data and shared code sit beside it (`words.js`, `zen-sound.js`, icons). GitHub Pages serves it as is.

## Consequences
- Anyone can open the file in a browser to play, and every change goes live by merging to `main`.
- Hosting costs nothing and nothing can break in a build.
- `index.html` is long, so changes need care to find the right spot.
- Shared code such as `zen-sound.js` is copied between projects, not imported, so copies must be kept in step by hand.
