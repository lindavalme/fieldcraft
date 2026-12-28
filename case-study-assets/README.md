# Case-study images

Copies of the images made for the case study, saved 2026-12-08.

- hero/: cover images (the bezel cover is fieldcraft-cover-bezel-3x2.png), before and after pairs, and large screens.
- screens-2026-12-07/: app screens from 2026-12-07.

Many were taken before the arrows were removed from primary buttons on 2026-12-08, so retake those before publishing them as current.

Update 2026-12-08: retaken from the React build at 390x844 (hero screens at 3x) with no arrow on primary buttons: screens-2026-12-07/ intro-first, intro-focus, home-first, home-checkin, home-ai-off-first, home-ai-off-checkin, pathway, offer, rehearse-setup, debrief, home-sidestep, note-ai-off, home-note-saved; hero/screen-home@3x and screen-pathway@3x. Still showing the old arrow: hero/screen-privacy@2x, both covers (fieldcraft-cover-bezel-3x2, fieldcraft-cover-3x2, hero-cover), and the "before" images (those show the earlier design on purpose). The covers are composites and need re-composing from the new screens. Headless Chromium only.

2026-12-08 (later): hero-v2/ holds new three-phone covers rebuilt from the React build (upright phones, no arrows, rim light on dark): hero-universal.png (dark panel with rounded corners on a transparent margin, works on light and dark pages), hero-dark.png and hero-light.png (full-bleed fallbacks), all 2400x1600. hero/screen-privacy@3x.png replaces the @2x with the arrow. Original covers left untouched.

## blocks/ (2026-12-09)

Retaken images for the case study, named by decision block, from the React build with no arrows on primary buttons. Headless Chromium only. The three 00-hero files are copies of hero-v2/.

- 00-hero-*: cover (dark, light, universal with transparent margin)
- 01-next-step-home-*: Home check-in, first day, check-in at 390
- 02-where-kitt-lives-*: chat sheet, Ask Kitt strip, AI off Home
- 03-help-in-the-moment-*: Rehearse offer, offer in chat, side step on Home, Private to you sheet
- 04-scores-insights-*: Insights, results
- 05-practice-card-*: before, after, Set the scene
- 06-mascot-*: Kitt expressions and full body
- 07-design-system-button-page: design-system Button page

Older folders: screens-2026-12-07/ and hero/ are earlier shots. Some still show old button arrows (see the notes above), so prefer blocks/ for anything published.

## mockup-comps/ (2026-12-09)

Images from the approved case-study mockup, named by section, with a README mapping each file to its slot. Retaken ones come from the build after PR 3 and PR 4 (no arrows, primary on the left in pairs). Headless Chromium only.

## ds/ (2026-12-13)

Images for the design-system case study, numbered in section order. Retaken from the current design-system site (ds-fieldcraft/dist, built from main) in headless Chromium only: 1440x900 desktop at 1x, 390x844 mobile at 2x. The 320, 360, 390 and 430 width check ran first with no horizontal overflow on nine pages. Diagrams (03, 09, 10) are 1600 wide at 2x, built from design/tokens.json, design/components.json and scripts/ds-baseline.json; diagrams-gen.py makes them and shoot.js takes the screenshots. The baseline counts in 10 are as of 2026-12-13.

## 2026-12-15: FieldcraftDS rename
ds/ screenshots (01, 02, 04, 05, 06, 07, 08, 11, 13) and ds/ds-overview-browser-spruce.png were retaken from the rebuilt site so the sidebar brand and Overview heading read FieldcraftDS. Headless Chromium, 1440x900 and 390x844 at 2x. The 07 and 13 Button pages also show the current live demos. Composite covers and mockups (DS cover, browser and laptop mockups, contact sheet) were patched at the heading and brand only and live in the shared case-study folder. Diagrams 03, 09, 10 and 12 show no name and are unchanged.

2026-12-16: ds/09b-rules-an-agent-can-read-and-check.png is a combined image for the "Rules an agent can read" section: lines 5 to 17 of design/components.json (the Button entry) beside the real `npm run ds:check` output after a deliberate break (an undocumented `'ghost'` variant added to Button.tsx in a scratch copy, not committed). rules-comp-gen.py draws it from saved text.
