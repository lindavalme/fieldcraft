# Fieldcraft paper visuals: chosen assets (2026-12-01)

Assessment edges are the reprocessed set in fieldcraft/paper-direction/assets/, approved by Valmé 2026-12-01 ("looks good for now"). They replace the earlier strip_beige.webp reservation; all three derive from the same Unsplash blue-over-beige photo (iPOe6QCjD9o), each with a fringe in a lighter tint of its own paper.

All in paper-test/assets/. Sources and licenses are in asset-log.md (Unsplash License).

| Use | File | Size |
|---|---|---|
| Home torn edge (spruce above, alabaster below) | home_edge_final.webp | 9 KB |
| Spruce zone crumple (faint, 65%) | spruce_texture_final.webp | 4 KB |
| Reflection sheet (cream, folded in thirds) | sheet.webp | 19 KB |
| Assessment welcome and result edge | paper-direction/assets/edge_spruce.webp | about 24 KB |
| Assessment question strips | paper-direction/assets/edge_eucalyptus.webp | about 24 KB |
| Assessment edge, fallback only | paper-direction/assets/edge_slate.webp | about 24 KB |

## How the Home screen is layered
1. `.zone` flat Spruce #0E2229 with the content on top.
2. Edge image directly under the zone, full width, `margin-top:-1px`, `display:block`. Its top rows are exactly Spruce and its bottom rows are exactly Alabaster #FAF9F6.
3. Page background Alabaster.
4. Texture overlay: an absolutely positioned layer over the whole screen, `background:url(spruce_texture_final.webp)`, `background-size:100% 100%`, `mix-blend-mode:screen`, `pointer-events:none`, below the text and buttons (give text and buttons `position:relative; z-index:1`). It only lightens Spruce, so it does nothing on Alabaster.

Reference build: paper-test/home-spruce-faint.html (65% phone).

## Notes
- Overlay image is 780x1040 and mirrors vertically for longer screens.
- Optional page crumple (multiply, crumple_soft.webp) was judged busy; not chosen.
- Decorative only: hide from assistive tech; no meaning carried by the texture. Drop the overlay entirely if it costs contrast or performance.
- Contrast: white text on the brightest highlight is well above 7:1 (calculated, not browser-measured).
- Leaves (pending Valmé choice): Vecteezy green set, see asset-log.md for credit wording.
