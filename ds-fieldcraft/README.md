# Fieldcraft design system site

Source values: src/styles/base.css, design/icons-lucide.js, design/assets/fonts and the logomark.
Build: `python3 build.py [APP_ROOT]` writes dist/index.html (single file, no network, fonts inlined).
Pages: Foundations (color, type, space and radius, elevation, motion, wash and grain, paper and texture, torn edges, sprigs, Kitt, statement type), 23 components, 19 patterns (including side steps, the Ask Kitt strip and sheet, Home, the starting point check, settings and Kept notes, fold and keep, and microinteractions), 5 principles, voice and tone.
Contrast badges are computed in the page from the hex values.
Open item: washes in dark mode are not specified, so wash cards keep a paper surface in dark.

Page sources: build.py (components, principles, voice), paper_pages.py (paper, settings, fold, motion) and current_pages.py (screens as they are now). Screenshots in shots/ come from dist at 390 px wide, headless Chromium.
Pushing to main redeploys the site from dist/, so rebuild before committing.

Live components: `npm run ds:site` bundles `live/entry.tsx` (real components from `src/components`) and then runs `build.py`. `live/dist/` is not committed; `dist/index.html` is.
