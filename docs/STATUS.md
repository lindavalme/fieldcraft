# Where things stand (read first, update when you finish a round)

Last updated 2026-12-14 (cold-start test added below).

## Flow video and composer glass (2026-12-15)
- `case-study-assets/video/`: 19 s hero video (MP4, looping WebM, poster) recorded by `scripts/video/record-flow.js` from the local build. Four short callouts, no speed ramps.
- The composer row in the Kitt thread and in Rehearse is now glass (blur plus a fade), so cards scroll under it instead of stopping at a hard edge. Kitt's reply to "Nervous" and the "How Dana will react" answer are shorter. Headless Chromium only.

## Gap fixes (2026-12-14, stacked on the upgrade below)
- One token source: `src/styles/base.css`. `design/tokens.css` and the three mobile token files were subsets of it and are removed; the docs site reads ramps from base.css. `npm run ds:tokens` still writes `design/tokens.json` (445 tokens).
- New shared components `Chip`, `TabButton` (bottom bar and segment tabs), `Row` (goal, focus, scenario, step) and `TabBar`, all in `design/components.json`. Raw buttons 83 to 73 (ratchet lowered). Class output matches before and after on the four tabs; Rehearse, Settings and sheets were not compared. Still without a shared component: keys, sheet and drawer rows, card buttons.
- Demo guide (the old Try a scenario panel) reworded: button reads Explore the demo, the panel opens with what the prototype is and what a tap does, shows a Started from line (step n of 7), Next moment is Spruce, restart is a full button, AI switch says it restarts at Home. Buttons are 44px; the button is now a tab hanging from the top edge (44px tall, truncates at 62vw), including in the iframe strip. Checked in headless Chromium at 390 only, not on a device.
- `App.tsx` split: `mode.ts` (URL modes, tab list), `TabBar`, `Cover`, `FrameBar`, `useFitToWindow`. The Shell function still holds the Kitt and Home state.
- Tests: jsdom render tests for the shell (four tabs, each tab shows one screen, Discover segment tabs) and the shared components. 28 tests.
- Headless Chromium only.

## Design-system upgrade (2026-12-14)
- Docs site shows real components: `ds-fieldcraft/live/` bundles `Button`, `TextLink`, `IconButton` and `Pill` from `src/components` with the app CSS in a shadow root, with prop controls from `design/components.json`. Build with `npm run ds:site` (bundle, then `build.py`). Without the bundle the site still builds and the demo areas stay empty.
- "How it is built" page now has the architecture diagram, the check loop and three code blocks from the repo. Standalone images and snippet text are in `case-study-assets/ds-code/`.
- Checked in headless Chromium only. Not on a device.

## AI-ready design system (2026-12-13)
- Added `llms.txt`, `docs/DESIGN-RULES.md`, `design/tokens.json` (generated, `npm run ds:tokens`), `design/components.json` (props, states, tokens, use and avoid, contrast pairs) and `npm run ds:check` (in CI). Existing hard-coded values are counted in `scripts/ds-baseline.json` and can only go down; three undefined variables are listed in `scripts/ds-known.json`.
- Cold-start test run 2026-12-14 (see `docs/cold-start-test/`): two fresh agents, each given a clean clone, built a Weekly reflection screen and a Reminders screen. Both passed ds:check, lint, tests, build:web and a11y untouched, with no new hex or raw buttons, and both looked at home in the app. Partial misses: neither ran a11y or opened a browser, one skipped spec and contrast-pair updates, one listed an untested contrast pair. The earlier 2026-12-13 note that a fresh agent had done this was not independently verified.
- Independent check 2026-12-13: ds:check, lint, tests, build:web and a11y pass; a new hex, undefined variable and em dash each fail ds:check. Case study sections added in `docs/case-study/`.
- Gaps closed 2026-12-13: `ds:check` now compares each spec'd prop's values (for example `Button` variants) with the code's type union, and counts raw `<button>` per file (83 left, baselined, ratchet). Added `TextLink` and `IconButton`; real actions use `Button` (new `card` and `cardTonal` variants for offer cards). The decorative `.fbar` status strip is excluded from axe, so `a11y-known.json` is empty. Class names, labels and sizes of every button on the four tabs matched before and after; Rehearse, Settings and sheets were not compared. Still open: chips, tabs, rows and keys have no shared component.
- Open: `Priv` in `Notes.tsx` is a second privacy line.

## Design-system site, publish pass (2026-12-12)
- Screens retaken from the live app. "How it is built" now describes the one React build. Rehearse shows the direct start from Kitt's offer. Slogan-style headings rewritten in plain words. Small-phone overflow and two unlabeled demo buttons fixed.
- Overview cover: the single Home screenshot is now a board of the system's colors, type, Kitt and live components.
- Checked in headless Chromium only: no former-employer terms, broken links or images; all 61 pages fit at 320, 360, 390 and 430.
- Open (nice to have): a few color swatch labels and demo tiles are under 4.5:1 contrast; heading order and landmark notes from axe.
- Open (Valmé's call): the site is still behind Vercel sign-in. The repo is public.

## Cover (2026-12-11, Valmé)
- The prototype opens behind a cover with one "Load prototype" button and defaults to the intro; the intro mounts on click. `?cover=0` skips both. Picking a scenario also removes the cover. Headless Chromium only.

## Case study
- Working draft is the mockup: docs/case-study/template-mockup-v10.html, private link https://claude.ai/artifact/7W7pDbs1BzGrCAzaYxgiQJ
- The Framer draft and a new case-study template were built on Dec 8; the Framer thread owns them.
- docs/case-study/01-fieldcraft-mobile-app.md is the older long write-up and is behind the mockup.
- Highlights Valmé chose: Kitt out of the tab bar, scores off Home, Rehearse card buttons, the red panda and Kitt rename, code cleanup. Also: coaching research (desk research) and the React build.
- Voice: plain and natural. No slogans or clipped lines.
- Cover: docs/images/hero/fieldcraft-cover-bezel-3x2.png

## App
- Plain build in src, React and TypeScript build in react. Valmé has tried the React build on their phone and is iterating on it in another thread.
- 2026-12-07/08 from this thread: Rehearse offer card is now filled Start practice, outline Save for later, close icon. Changed in both builds (react/src/App.tsx, react/src/legacy.css). Carry this into any newer copy of react/.

## Needed from the other React thread
- What changed since the files on this Mac, whether its copy is newer, and what the phone testing found.

## Primary button arrow
- Done and final (Valmé, 2026-12-08): the right arrow on primary buttons is removed in both builds. Do not add it back.

## 2026-12-08, intro thread
- Removed the primary button arrow in both builds (src/css/intro.css, react/src/legacy.css); rebuilt both and republished the plain preview. Carry this into any newer copy of react/.

## 2026-12-08, build thread: React copy is current
- react/ on this Mac now holds the latest React build: the Try a scenario panel (restyled as a demo control, selected row is a quiet tint), employer-assigned pathway, "See a starting point" going results then pathway offer then new-user Home, Home check-in note folding into Kept notes, smoother fold-and-keep, page transitions, Why-this-type sheet, stepped score count-up (slow start, jumps of three, then single ticks easing to a trickle, about 3.9 s), plus the other threads' Rehearse card and no-arrow changes. It was merged and checked (tsc, build, scenario flow) before this note. Private preview https://claude.ai/artifact/59Ls1BuiAbAd4Nati3mgPG matches it.
- Earlier today react/src was behind the cloud copy; that is fixed. If another thread edits react/src, edit in place, do not overwrite from a copy.

## 2026-12-08, repo thread: the project is in git (pushed)
- Private GitHub repo lindavalme/fieldcraft (Valmé approved the push), branch main. react/ is the main build; the plain build is in src/. This Mac folder is the checkout. Pull before you edit, commit when you finish a round.
- Kept out of the repo on purpose (.gitignore): old archives, original art files, scratch files, planning and case-study log notes, local check scripts, ds-casestudy/, screenshots and videos under docs/, older case-study mockups. They stay on the Mac.
- Pre-publish scan of committed files on 2026-12-08: no third-party names, old titles, local paths or secrets found. Images were not read for text.
- Vercel: https://fieldcraft-app-henna.vercel.app (react/) and https://fieldcraft-design-system.vercel.app (ds-fieldcraft/dist). Both require Valmé's Vercel sign-in; do not turn that off without their OK. Deployed by CLI (vercel deploy --prod); pushing to GitHub does not redeploy.
- 2026-12-08: Git is connected to both Vercel projects (roots react and ds-fieldcraft/dist); this line is the first auto-redeploy test.
- 2026-12-08: set each Vercel project's root folder; deploy by pushing to main, not with the CLI from a subfolder.

## 2026-12-08, repo thread: design-system site matches the app
- ds-fieldcraft rebuilt from the React build: Home, intro, six areas and results, Kitt, Ask Kitt, side steps, Rehearse card, privacy sheet, no button arrows, the two builds. New source file ds-fieldcraft/current_pages.py. Live at https://fieldcraft-design-system.vercel.app (sign-in required).
- Specified, not built: side step re-plan, employer-assigned side steps, AI-off add from Discover, keep a Kitt message as a note, privacy storage and policy page, dark mode, offline and failure states.

## 2026-12-08, buttons thread: placement rule
- Dana side step (2026-12-09, Valmé): from Kitt (offer card, Practice it, Home side-step Start) Rehearse opens directly with the scene line "Your first feedback talk with Dana, a former peer" and a Change link that opens Set the scene. Cold starts (Pathway, Discover, Home Practice) keep the full sheet. Headless Chromium only.
- Embed and phone scroll (2026-12-09): the tab bar stays pinned and only screen content scrolls; chat auto-scroll no longer uses scrollIntoView, so an embedding page does not scroll with the composer or Kitt sheet. Headless Chromium only.
- Stack by default, primary first; side by side only for two short labels, primary left and secondary right. Applied to the Rehearse offer card and Kept notes delete pair in both builds; rule added to CLAUDE.md, PRODUCT-SPEC and the design-system Button page (dist edited directly; build.py updated too, but it cannot be rebuilt from the repo because assets/logo is not committed).

## 2026-12-08, repo thread: the app link is public (Valmé asked)
- https://fieldcraft-app-henna.vercel.app (use ?embed=1 in Framer). Pushing to main now publishes straight to this public link, so scan before pushing. Previews and the design-system site stay behind sign-in.

## 2026-12-09, repo cleanup
- The plain build (`src/`, `deploy/`) is removed from main; it lives at commit `4ff5081`. Shared tokens, fonts, icons and art moved to `design/`; ds-fieldcraft reads from there; the logo files in `design/assets/logo/` are now named `fieldcraft-logomark*`, which the design-system build expects.
- React build: lint, tests and build run in CI (`.github/workflows/build.yml`); styles are in `react/src/styles`; `npm run build:web` is what Vercel runs.
- The app link is public. Earlier lines here that say it needs sign-in are out of date.
- 2026-12-09, layout: the `react/` folder was flattened into the repo root (standard layout: `src/`, `package.json`, `vite.config.ts` at the top). Vercel's app project must use the repo root as its Root Directory (was `react`). `react/README.md` is now `docs/REACT-PORT.md`.

## 2026-12-13, design-system case study images
- New set in `case-study-assets/ds/` (13 images in section order: 10 retaken screenshots of the design-system site at 1440 and 390, 3 diagrams). Headless Chromium only. Width checks at 320, 360, 390 and 430 passed first.
- The design-system site's Rehearse button and the Voice and tone nav item used an icon name that does not exist ("chats"), so they showed no icon. Both now use "message"; `ds-fieldcraft/dist` rebuilt.
- 2026-12-15: The design system is now named FieldcraftDS (site title, header, Overview heading, case study 02 title, DS images). The app is still Fieldcraft. Image patches are listed in case-study-assets/README.md.


## 2026-12-16, case study image
- Added `case-study-assets/ds/09b-rules-an-agent-can-read-and-check.png` (real components.json crop and real ds:check failure). No app or design-system changes.
