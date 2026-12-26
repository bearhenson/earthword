# Earthword: notes for Claude

Daily climate and nature word games for kids and families. `index.html` is the launcher; the games are `word.html`, `crossword.html` and `seeds.html`, and everything they share is in `shell.css`, `shell.js` and `scenery.js`, the daily background (plain HTML, CSS and JavaScript, no frameworks or build step), with the logo and icon files beside them, published on GitHub Pages from `main`. The daily words, facts, hints and Wikipedia links are in `words.js`, scrambled so the page source doesn't spoil the puzzle: never put answers in a page or commit a readable copy. Edit them with `tools/words.py` (open, edit `words.json`, save). The crosswords (`crosswords.js`, `tools/crosswords.py`) and Seed Letters (`seedwords.js`, `tools/seeds.cjs`) work the same way and turn with the daily words, so keep 731 everyday puzzles in each and replace puzzles rather than adding or removing them; run `node tools/test-schedule.cjs` after a change. The README describes every feature; keep it current when a feature changes.

## Home regions

`regions.js` holds the home regions, their towns, neighbours (local plants and animals) and quests; pictures are in `neighbours/`. Mix plants and animals, check every fact against a source, and use only pictures with a free licence, credited on the card. Quests are about looking, never touching, picking or tasting. Never change a region or neighbour id, because devices remember them. What a player types to find home must never leave the device. Run `node tools/test-regions.cjs` after a change.

## Docs live in Notion

Notion is the master copy of every Markdown file in this project: README, `CLAUDE.md`, ROADMAP, `docs/` and any other `.md` file. Scott reads and edits them in his **Claude Projects › Project Docs** database in Notion (data source `collection://438f3e50-5ea3-81b5-bf59-000bbbfe8aa9`): one page per file, with **Project** set to **Earthword** and **Path** set to the file's path in this repo.

- **Start of a session that changes this project:** bring in Scott's Notion edits first. Query Project Docs for this project and update any file whose page changed since the file's last commit.
- **New Markdown file** (a ROADMAP, a plan, notes, anything `.md`): create its Project Docs page first, then write the file to match it. A new `.md` file isn't done until its page exists, and it's never committed without one.
- **Changed Markdown file:** update its Notion page before you commit, then commit the file with the work. Never commit a doc change that isn't in Notion.
- If Notion can't be reached, tell Scott and leave the doc uncommitted until it's in Notion.
- **Keep `CHANGELOG.md` and the decision records in `docs/adr/` current.** In the same commit as the work, add a line to the CHANGELOG (under today's date, or the next version) for every change people will notice, and add a decision record, listed in `docs/adr/README.md`, for every big choice, such as a new host, dependency, data source or rule. Both go to Notion first, like every other doc. The **Changelog** check fails a pull request that changes code without touching `CHANGELOG.md`; for a change nobody will notice (a refactor, a test), add the `no changelog` label instead.
- On Scott's Mac, `~/Projects/.notion-sync/SYNC.md` has the steps and a helper that does them. In a cloud session, use the Notion connector.

## Keep every document current

Before completing any change, review every project Markdown file and update every affected document in the same checkpoint. This includes README.md, ROADMAP.md, ARCHITECTURE.md, DESIGN.md, CHANGELOG.md, brand/BRAND.md, CLAUDE.md, AGENTS.md, docs/DESIGN-AUDIT.md, other plans and decision records. Review unchanged documents for consistency; do not make cosmetic edits or rewrite historical records just to touch every file.

| Document | Owns |
| --- | --- |
| README.md | Features and how to use the implemented product |
| ROADMAP.md | Shipped work, current priorities, pending review and future work |
| ARCHITECTURE.md | Implementation, components, dependencies and verification commands |
| DESIGN.md | Approved design direction, device targets and acceptance criteria |
| CHANGELOG.md | User-visible changes, with unreleased work clearly marked |
| brand/BRAND.md | Brand assets, typography, colours and responsive brand use |
| CLAUDE.md | Shared project instructions for both assistants |
| AGENTS.md | Codex entry point pointing to these shared instructions |
| docs/DESIGN-AUDIT.md | Dated measurements, iteration results and device feedback |
| docs/adr/ | Significant decisions and their history |

Notion is the master of all these documents. Write new pages there first, bring Scott's edits into the Markdown mirrors before working, and sync affected pages before committing. If there is a conflict, follow the existing sync procedure and report any overwritten local content. Never treat chat history, agent memory or a local file as overriding the master Notion page.

Distinguish what is live on main from work implemented on a review branch, proposals and unverified claims. Do not mark a feature shipped or a test passed until that step has actually happened. At handoff, report the branch/checkpoint, affected docs and Notion sync status, remaining checks and next action. Scott works with one assistant at a time.

## Shared design quality

Scott's shared design and usability standard is mastered in Notion: Project Docs > All projects > DESIGN-STANDARD.md ([master page](https://app.notion.com/p/43cf3e505ea381c89983da87c3dcc117)); the Mac mirror is `~/Projects/DESIGN-STANDARD.md`.

Apply the interaction judgment, visual craft and accessibility expectations informed by Apple's Human Interface Guidelines. Games must remain fun, whimsical and lively: evaluate enjoyment as well as task clarity. Inspect actual rendered flows, device adaptation and accessibility states, and record evidence and unresolved checks before declaring an interface ready.

Earthword is a game at heart. Preserve joyful tiles, nature, hopeful facts, lively optional feedback and playful team quests while making the core flow intuitive and inclusive. Apply the concrete acceptance checks in DESIGN.md and keep unverified accessibility and device behavior pending. This standard applies to both assistants; AGENTS.md points here.

## Local preview

Use `python3 tools/serve.py` for the HTTPS preview, following `docs/LOCAL-HTTPS.md`. Certificates and private keys stay in `~/Library/Application Support/Earthword Preview/`, never in Git or Notion. Only the public CA certificate may be transferred to Scott's devices. Serve the selected public assets, never the repository or certificate directory itself. Ask Scott to complete device profile installation and trust locally; do not collect device passcodes. Keep device trust and acceptance checks marked pending until verified.

## Earthword tagline

Scott approved “A little word. A bigger world.” as the Earthword tagline. Use the approved medium italic treatment without a box: Fredoka weight 500, 12-degree oblique, black on light backgrounds and white on dark backgrounds. Use the exact wording and punctuation and follow brand/BRAND.md for full-logo, share-image and compact-mark placements. Scott approved the Help tabs and tagline through ea36619 for release to main after local review. Follow the same local-review and explicit release-approval workflow for future changes.

## Logo and brand

The Earthword logo (EARTH over WORD on game tiles, with Earth as the O) and its rules are in `brand/BRAND.md`. Use the files in `brand/` rather than redrawing the logo, and change the design only in `brand/build.py`, then rebuild every file as BRAND.md explains.

## Hosting

**This project:** Tier 0: GitHub Pages from `main`.

Scott's hosting strategy applies (Notion: Project Docs › Notion Claude Projects › `docs/HOSTING.md`). When this project needs something its host can't do, pick the lowest tier that works:

1. Everything happens in the browser: GitHub Pages (Tier 0).
2. API data that needs a key: fetch it ahead of time with a scheduled GitHub Action (Tier 1).
3. A key, shared data or live play at the moment someone uses it: add a Cloudflare Worker (Tier 2).
4. Accounts, payments or a business: plan it with Scott first (Tier 3).
5. A desktop app: an installable web app first; otherwise Swift (Mac) or Tauri (Mac and Windows), shipped on GitHub Releases and signed before it goes beyond Scott.

Keep the "This project" line current when the host changes.
