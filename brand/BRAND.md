# Earthword brand guide

![Earthword logo](banner.png)

Notion is the master copy of this file. The logo mixes the game's chunky letter tiles with a real view of Earth from space: EARTH on the top row, WORD below, and the O is our planet.

## The logo family

| File | What it is | Use it for |
| --- | --- | --- |
| `logo.svg` / `logo.png` | The full logo: EARTH over W🌍RD on tiles | README and docs, the How to play screen, posters, slides |
| `mark.svg` / `mark.png` | The Earth tile on its own | The game header, avatars, anywhere smaller than about 160 px wide |
| `mark-small.svg` | The Earth tile with simpler, bolder clouds | Sizes of 32 px and under |
| `app-icon.svg` / `app-icon-1024.png` | The Earth on a full-bleed green square | Home-screen and app-store icons (the system rounds the corners) |
| `banner.svg` / `banner.png` | The logo on a deep-space background, 1200 × 630 | Link previews and social posts |

The website uses copies of these at the repo root: `icon.svg` (tab icon), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `og.png` (link preview) and `manifest.webmanifest`.

## Colours

| Name | Tile face | Tile lip | Meaning in the logo |
| --- | --- | --- | --- |
| Leaf green | `#55A05A` | `#3F7F45` | A right letter in the right spot |
| Pebble grey | `#878D86` | `#6C726B` | A letter not in the word |
| Sun gold | `#E6B021` | `#B98A12` | A right letter in another spot |
| Sky blue | `#2B5F99` | `#1B406C` | The tile behind Earth |

The Earth uses deep ocean blues (`#4F8FC4` to `#0A1F44`), a sunlit red-gold continent (`#D9A56E` to `#9C5F35`), soft white cloud and a pale blue rim of atmosphere (`#D8F0FF`). Behind the logo, a deep space blue (`#1A3360` to `#050A14`) works best. In the approved 20 December 2026 release, game tiles and actions use forest green #28773B and absent-letter grey #626C65 for readable white text. Colour-blind fills use orange #AD4D0F and blue #236BA5. These game colours complement the unchanged logo palette; do not recolour the master logo assets. Forty solid text/background combinations are regression-checked across themes and colour-blind states, with full scene/device contrast review still pending.

## Tagline and full logo lockup

Scott's approved tagline is **A little word. A bigger world.** Keep that exact sentence case, punctuation and upbeat sense of discovery. It expresses the game's daily invitation to connect with Earth and friends; do not turn it into a claim of scientific or health benefit.

The full logo places the tagline below the unchanged EARTH / W🌍RD tiles, in Fredoka Medium (500), slanted 12 degrees to match Scott's approved italic preview, with no box, ribbon, border or background behind the tagline. Fredoka has no dedicated italic face; the SVG uses a 12-degree oblique transform and live text uses the matching CSS oblique style. Primary logo lettering is black; use it on a light background. The dark share banner uses white lettering. The master full logo is 540 × 288 in SVG and 1080 × 576 in PNG. Use it at roughly 270 CSS px or larger when the tagline must be read comfortably. On the site, where a photo can show behind the logo, the tagline has a thin soft edge in the opposite shade so it stays readable. The 1200 × 630 banner includes the same lockup, and og.png is an exact copy of banner.png.

Use the full lockup in Help, the README and share artwork. About uses the tagline as its opening line; the launcher shows it in the full logo. Browser and app descriptions use the same wording. Compact phone headers, favicon, Earth mark and home-screen icons omit the tagline so they remain clear; never squeeze the sentence into an icon. In-game logo and text lettering adapt between black on light surfaces and white on dark surfaces. Use the self-contained dark banner for documentation images so the tagline remains readable in either document appearance. Existing tile colours and Earth artwork are unchanged.

Scott approved these assets and placements through ea36619 for release to main after local review. The About and Credits voice stays warm, hopeful and playful, with clear source attribution. See DESIGN.md and docs/DESIGN-AUDIT.md for interaction decisions and verification.

## Type

Letters are Fredoka Bold, white, centred on each tile. In the SVG files the letters are already turned into shapes, so they look right even where Fredoka isn't installed. For words set next to the logo, use Fredoka (headings) and Nunito (body text), both free from Google Fonts.

## Using it well

- **Keep the tile colours in this order:** grey, green, green, grey, green on top; green, Earth, gold, green below. It reads like a game in progress.
- **Give it room.** Leave clear space around the logo of at least half a tile on every side.
- **Mind the size.** Use the full tagline lockup at roughly 270 px wide or more. For smaller placements, use the Earth tile on its own.
- **Light or dark both work.** The tiles carry their own colour, so the logo sits happily on white, on the game's scenes or on deep space blue. Avoid busy photos right behind it.
- **Don't** stretch it, recolour the tiles, swap the order, put Earth in a different tile, add outlines or drop shadows, or set "Earthword" in another font beside it.
- **Do** keep it joyful and hopeful, like the game.

## Responsive use

The A plus C responsive iteration retains the existing logo assets, colours and type. Larger screens keep scenery visible around a centered game card. On phones the header uses the Earth mark beside the name; at widths of 360 px or less, the decorative Earth mark is omitted so the name and four 44 px controls fit. The full logo remains in Help and the existing share and app assets. Those responsive layout changes shipped in the 20 December 2026 release. Scott also approved the medium italic tagline lockup for release after local review. DESIGN.md owns the broader interface direction.

Tablet and desktop headers also use a compact 28 px Earth mark, with the same name typography and 44 px controls, to leave more space for play. Landscape game and dialog panels can widen while keeping scenery around them. Brand assets are unchanged.

## Rebuilding the files

Every file comes from one script, so a change to the design happens in one place.

1. Get Fredoka Bold and Fredoka Medium (`Fredoka-Bold.ttf`, free from Google Fonts) and run `pip install fonttools`.
2. From the repo root, run `python3 brand/build.py path/to/Fredoka-Bold.ttf path/to/Fredoka-Medium.ttf`. This writes the SVGs in `brand/` and the site's `icon.svg`.
3. Run `sh brand/render.sh` to turn the SVGs into PNGs with headless Chrome. It then tells you which site icons to resize from `app-icon-1024.png`.
4. The launcher and How to play logo is inline SVG inside `shell.js` (look for `class="logo"`). If the design changes, paste the new SVG in there too.

Fredoka is by Milena Brandão and Hafontia, used under the SIL Open Font License.
