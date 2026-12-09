# Fieldcraft: React and TypeScript port (phases 1 to 7)

The typed React and TypeScript build of the prototype. It was ported from an earlier plain HTML/CSS/JS prototype, which was removed from the repo on 2026-12-09 and is kept at commit `4ff5081` (use `git checkout 4ff5081`).

**Ported:** content and state (typed model, reducer store), shell and navigation, Pathway (parts, switch sheet, part-done sheet, side-step rows, pin hop, arrival replay), Insights, Discover (search, filters, cards, saved), Settings, Kept notes, reflection with the fold-and-keep animation, Credits, Rehearse (set the scene, role-play, debrief, run it again), the AI-off Walkthrough, the Short Reads reader and pathway Read steps, the first-run intro, Focus picks, the six statements, results, the pathway offer, full Kitt chat on Home and the Ask Kitt sheet (with drag-to-open and drag-to-close, past chats drawer), all Home variants and the side-step offer flow.

**Also in this build only:** a "Try a scenario" panel (`?embed=1` hides it), employer-assigned pathway states, and the Home note that folds into Kept notes. **Not ported or not checked:** the plain build's keyboard-detection helper, the Next up focus swap for side steps on Home, retake of the check from Settings. Touch behavior (drag, keyboard, safe areas) is written to match the plain build but has not been tested on a real phone: that is phase 8.

**Checked:** model output matches the plain build (0 diffs); screenshots at 390x844 differ by 0 to 1% of pixels on intro, statements, offer, Rehearse, debrief, reflection, Kept notes, Credits, article, Pathway, Insights and Discover; every flow was walked through with no console errors.

**How styling works.** Styles live in `src/styles/` (imported in order from `index.css`), split by area: base and tokens, app shell, pathway, rehearse and reader, home and settings, paper screens, discover, Kitt. Fonts and images are real files in `src/assets/`. They began as the prototype's CSS from `../src` and kept its class names, so the two builds can be compared side by side.

**Data.** `src/data.ts` holds typed copies of the six areas, sample answers, types and check-in copy. Kitt's replies are scripted, as in the plain build.

```
npm install
npm run dev      # local
npm run build    # type-check, then one file: dist/index.html (previews, embeds)
npm run build:web  # separate cached font and image files (hosting)
npm test         # unit tests
npm run lint
```
