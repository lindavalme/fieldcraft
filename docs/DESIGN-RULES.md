# Fieldcraft design rules

Written for anyone building a screen, including an AI model that has only this repo. Follow these as written. `design/components.json` holds the component specs, `design/tokens.json` holds every token with its resolved value, and `npm run ds:check` tests the parts that can be tested.

## How to build a screen
1. Read `design/components.json` and reuse a component before writing markup. Use `src/components/` for UI and `src/icons.ts` (Lucide) for icons.
2. Read content from `src/content.data.json` through `src/content.ts`. Do not type item titles, descriptions or lengths in a screen. Fixed screen copy goes in `src/data.ts`.
3. Style with CSS variables from `design/tokens.json`. Use semantic tokens (`--text-body`, `--surface-card`, `--action-primary-bg`, `--space-2`, `--radius-md`, `--fs-md`). Do not use ramp tokens such as `--spruce-900` in component CSS, and do not write hex values, font names or new shadows.
4. Add CSS to the file in `src/styles/` that matches the area. Import order is in `src/styles/index.css`.
5. Run `npm run ds:check`, `npm run lint`, `npm test`, `npm run build`.

## Tokens
- Spacing: `--space-half` (4px), then `--space-1` to `--space-12` (8, 16, 24, 32, 40, 48, 64, 80, 96). Use `--stack-tight`, `--stack` and `--stack-loose` for vertical rhythm.
- Type: sizes `--fs-xs` to `--fs-4xl`, weights `--fw-regular`, `--fw-medium`, `--fw-semibold`, families `--font-sans` (Instrument Sans) and `--font-serif` (Literata). Reading text is serif, interface text is sans.
- Radius: `--radius-sm` 8, `--radius-md` 12, `--radius-lg` 16, `--radius-xl` 24, `--radius-pill` for buttons and composers.
- Controls: `--control-h` (48px), `--control-h-compact` (40px), `--hit-target` (44px minimum).
- Color roles: text `--text-*`, backgrounds `--background-*`, surfaces `--surface-*`, borders `--border-*`, actions `--action-*`, feedback `--error-*`, `--warning-*`, `--info-*`, `--success-*`, card washes `--wash-*`, charts `--viz-*`.
- Motion: durations `--dur-*`, easing `--ease-*`. Motion plays once and has no loops. Every animation needs a `prefers-reduced-motion` fallback.

## Color rules
- Palette: Spruce (ink), Alabaster (page), Amber (the one accent), Eucalyptus (progress, links, tags), plus terracotta, slate and blush card washes with paper grain.
- Amber: one dominant Amber element per viewport, at most 5% of any artwork.
- Primary button is Spruce on light screens (`variant="primary"`) and Amber on Spruce zones (`variant="focal"`). Amber as the default button is rejected.
- Spruce means Kitt or the app's check-in. Alabaster is Sam's own work.
- Category tags are Sage Mist with Eucalyptus text (`--surface-sage-tint`, `--text-eucalyptus`).
- Never put text on a raw wash hue. Use the `-start` wash tokens with Spruce text. Never use a wash for an action.
- Standard cards are grain-textured washes with no SVG illustrations and no lines in the artwork. The Discover Rehearse hero is the only bespoke illustration.

## Accessibility
- Body text 4.5:1 or better. Text on a wash 10:1 or better. `npm run ds:check` tests the token pairs listed in `design/components.json`; add a pair when you add a text and surface combination.
- Tap targets 44px or more. Icon-only buttons need an `aria-label`.
- Visible focus: `--focus-ring`, `--focus-width`, `--focus-offset`. On Spruce use `--focus-ring-inverse`. Do not remove outlines.
- Press scales to `--press-scale` with a ripple. Both are off under reduced motion.
- Test layouts at 320, 360, 390 and 430 wide. Include very long names in any mockup.
- `npm run a11y` runs axe on four tabs. New problems fail CI.

## Layout and components
- Four tabs: Home, Pathway, Insights, Discover. The top bar (mark left, avatar right) is the same on every tab. Switching tabs does not slide or cross-fade.
- Buttons stack, full width, primary on top. Side by side only for two short labels on one card or row, primary left and secondary right (Rehearse offer card, Delete for good and Cancel). Below 360 wide the offer card stacks.
- Pick the component by the kind of action: `Button` for filled or outlined actions, `TextLink` for a quiet underlined action, `IconButton` for an icon only (it requires a `label`). A new raw `<button>` fails `ds:check`. Chips, tabs, rows and keyboard keys are selection controls with their own classes and stay raw.
- One primary button per surface. A text link never sits beside a button, except Save to Kept notes with Skip. No arrows on primary buttons.
- Home is one stable Home. One Kitt check-in topic at a time, offered with a skip and Undo. Next up sits on the page surface, not a card. Side steps are quiet, never counted in progress, at most two open.
- Scores live on Insights, not Home. The overall Resilience number is an estimate and never called a validated test. Score rules are in `src/score.ts` and tested: no single award above +1, at most +2 per area per week, drops only at reassessment.
- Kitt opens in the Ask Kitt sheet (strip above the tab bar, composer on Home). The sheet shows the check-in question already, with no typing delay. Kitt is not in Rehearse, Reflection or the starting point check. Everything works with AI off, and the learner has no AI on/off choice.
- Privacy is one sheet, "Private to you", opened by every "What does this mean?" link and by Settings. Do not claim more than storage does. The employer sees only combined scores for groups of 7 or more, stated as a design assumption.
- Do not add: a palette switcher, a Kitt tab, a second privacy sheet, daily computed scores on Home.
- Features not built are labeled "specified, not built".

## Voice and tone
- Plain, readable, warm and grounded. Short sentences. Say what happens and what the person can do.
- US spelling. No em dashes. Use a comma, a period or a colon.
- Personality only in deliberate places: the greeting, Kitt's replies and short empty states.
- Avoid: lists of rhetorical questions, slogan headings, neat aphorisms, clipped fragments for effect, exclamation marks, and praise that is not tied to something Sam did.
- No judgment labels on scores (no "low", "high" or band names). No streaks, day counts or "due" language. Return after weeks is calm.
- Buttons name the action: "Start practice", "Save for later", "Delete for good". Keep hero-flow strings unchanged: "Ask why until the problem is clear", "Dig for the real problem", "Practice a hard conversation", Dana.
- Kitt is an AI, not a therapist. The crisis line stays visible on the Meet Kitt screen.

## Content and assets
- All content, copy and code is original to Fieldcraft. Do not paste text, titles or topics from outside sources, and do not add third-party material without a logged license. Do not name or hint at a past employer or project.
- No Google Fonts links and no network requests. Fonts are local files. Icons are Lucide only.
- Credits must list every third-party asset used.
