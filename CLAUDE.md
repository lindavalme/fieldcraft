# CLAUDE.md

Working rules for Fieldcraft, a case-study prototype: a mobile coaching and growth app with an adaptive pathway and an AI companion, Kitt (a red panda). Kitt is one entry point into the same content, and everything works with AI off. The app is the React 18 + TypeScript + Vite build at the repo root.

Read `docs/STATUS.md` first and update it at the end of a round; several threads work on this project. `docs/ARCHITECTURE.md` explains the code, `docs/PRODUCT-SPEC.md` holds the product detail, and `docs/DECISIONS.md` is the archived dated history (it describes the removed plain build in places).

## Commands
- `npm ci`, then `npm run dev` to run.
- `npm run lint`, `npm test`, `npm run build` (type-check plus one self-contained `dist/index.html`), `npm run build:web` (hosted build, what Vercel runs), `npm run a11y` (axe on four tabs; run `build:web` first, set `CHROMIUM_PATH` if needed).
- Design-system site: `python3 ds-fieldcraft/build.py .` from the repo root. It reads `design/`. `ds-fieldcraft/dist/` is the published output.
- CI runs lint, tests, build and a11y on every PR. New a11y problems fail it; known ones need a reason in `scripts/a11y-known.json`.

## Layout
`src/` app code (`screens/`, `components/`, `store.tsx` reducer, `model.ts` and `score.ts` pure and tested, `content.data.json` all item details, `data.ts` typed copy, `kitt.ts` the one shared Kitt thread, `styles/` CSS by area). `design/` shared tokens, fonts, icons and art. `docs/`, `ds-fieldcraft/`, `case-study-assets/`. Screens read content from `content.data.json`; do not hard-code item details in screens.

## Process
- Branching: feature branch, then a PR for Valmé to merge. Never push to main, even for small fixes. Vercel redeploys on merge.
- Keep PR text and code comments plain; describe the change, not a review.
- Spec hygiene: when a design decision changes, update `docs/PRODUCT-SPEC.md`, this file and `docs/STATUS.md` in the same pass. Add a dated line to `/mnt/project-files/fieldcraft/case-study/FACTS.md` when something the case study states changes.
- Ask before major framing decisions. Label post-hoc "loosened" decisions as extensions, not shipped work.
- Keep token use low: batch small tweaks, one preview rebuild per round, screenshots only when asked.
- Say plainly when something was checked only in headless Chromium and not on a device.

## Hard rules
- All content, copy and code in this repo is original to Fieldcraft. Don't import text, titles or topics from outside sources, and don't add third-party material without a logged license. Don't name or hint at any past employer or project.
- No em dashes. Plain, readable, warm and grounded language everywhere (app, docs, case study). Personality only in deliberate places (greeting, Kitt's replies, short empty states). Avoid AI-sounding tells: rhetorical question lists, slogan headings, neat aphorisms. Docs use US spelling.
- No Font Awesome, no Google Fonts links, no network requests. Icons are Lucide (`src/icons.ts`, `design/icons-lucide.js`); fonts are local files.
- Do not reintroduce: a palette switcher, a Kitt tab, arrows on primary buttons, a second privacy sheet, daily computed scores on Home, an AI on/off choice for the learner.

## Design rules
- Palette: Spruce #0E2229, Alabaster #FAF9F6, Amber #F59E0B, Eucalyptus #3A5F56, plus terracotta, slate and blush card washes with paper grain. Colors come from variables in `design/tokens.css` and `src/styles/base.css`, not new hex values. Ramps are spruce, amber, eucalyptus, ember, lagoon.
- Amber: one dominant Amber element per viewport, at most 5% of any artwork. Primary CTA is Spruce on light screens and Amber on Spruce zones. Amber as the default CTA was rejected.
- Buttons: stack by default, full width, primary on top. Side by side only for two short labels on one card or row, secondary left and primary right (the Rehearse offer card, Delete for good and Cancel). Below 360 wide the offer card stacks. One primary per surface. A text link never sits beside a button, except the Save to Kept notes and Skip pair. Press scales to 0.98 with a ripple; both off under reduced motion.
- Nav: four tabs, Home, Pathway, Insights, Discover. The top bar (mark left, avatar right) is identical on every tab. Switching tabs does not slide or cross-fade.
- Home: one stable Home. One Kitt check-in topic at a time; check-ins are offers with a skip and Undo. Next up sits on the page surface. Side steps are quiet, never counted in progress, at most two open. Spruce means Kitt or the app's check-in; Alabaster is Sam's own work.
- Scores live on Insights, not Home. No single award above +1, at most +2 per area per week; drops only at reassessment (rules in `src/score.ts`, tested). The overall Resilience number is an estimate, never presented as a validated test.
- Kitt opens in the Ask Kitt sheet (strip above the tab bar, composer on Home). The sheet shows the check-in question already, with no typing delay for it. Not in Rehearse, Reflection or the starting point check.
- Cards: standard cards are grain-textured washes with no SVG illustrations and no lines in the artwork. The Discover Rehearse hero is the one bespoke illustration. Category tags are Sage Mist with Eucalyptus text. Never put text on a raw wash hue or use a wash for an action.
- Privacy: one sheet, "Private to you", opened by every "What does this mean?" link and Settings. Do not claim more than storage really does. The employer sees only combined scores for groups of 7 or more, stated as a design assumption.
- First run: Welcome, Meet Kitt (never scrolls, crisis line visible), Focus (up to three picks), seven statements, results, pathway offer, Home. Skip never jumps past privacy. The organization controls AI on or off; with AI off the intro never mentions Kitt.
- Pathways: "Leading your first team" and "Keeping your head under pressure". Only these have content; other pathways are specified, not built. Keep the hero-flow strings unchanged: "Ask why until the problem is clear", "Dig for the real problem", "Practice a hard conversation", Dana.
- Credits: the screen must list every third-party asset used (Unsplash photographers, Lucide, Instrument Sans, Literata). Kitt and the leaf sprigs are AI-generated; keep the asset log current.
- Embed: `?embed=1` and `?gate=1` are the portfolio iframe modes. Do not set X-Frame-Options; `vercel.json` sets the frame-ancestors for Framer.

## Quality bar
- Motion is intentional, plays once, has no loops, confetti or typewriter text, and has a reduced-motion fallback.
- Tap targets are 44px or more. Contrast is measured: body text 4.5:1, wash text 10:1 or better. Offer only contrast-checked options.
- Include stress-case content (very long names) in any UI mockup.
- Features not built are labeled "specified, not built" (dark mode, error and offline states, re-plan, employer-assigned side steps).
