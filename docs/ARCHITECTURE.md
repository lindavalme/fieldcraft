# Architecture

How the Fieldcraft app (root `src/`) is put together. Product decisions are in `PRODUCT-SPEC.md`; working rules are in `../CLAUDE.md`.

## Stack
React 18, TypeScript (strict), Vite. No router, no UI library, no network calls. Kitt's replies are scripted. Tests use Vitest (pure logic, plus jsdom render tests for the shell and shared components); lint is ESLint with the react-hooks rules.

## Layout (`src`)
| Path | Role |
| --- | --- |
| `main.tsx`, `App.tsx` | Entry and the shell: sheets, sub-screens, the first-run flow, Kitt and Home state |
| `mode.ts`, `useFitToWindow.ts` | URL modes (`?embed`, `?gate`, `?cover`), the tab list, and scaling the phone to the window |
| `store.tsx` | One reducer for app state (tab, open sheet, preferences, saved items, side steps, notes). Actions are a typed union, so a screen can only dispatch what exists |
| `model.ts` | Pure functions: roles, pathways, "what's next", catalog items. No React, so it is easy to test |
| `score.ts` | Score rules (awards, weekly caps, reassessment blend), also pure and tested. Not wired to screens yet |
| `content.ts`, `content.data.json` | All titles, formats, lengths and tags. Screens read from here and hold no item details |
| `data.ts` | Typed copy: check-in text, sample answers, assessment statements |
| `screens/` | One file per screen (Home, Pathway, Insights, Discover, Rehearse, Notes, Settings, Flow for the intro) |
| `components/` | Shared pieces: Button, Sheet, Composer, Thread, Icon, KittFace and the like |
| `kitt.ts` | The one Kitt thread shared by the Home sheet and the Ask Kitt sheet |
| `styles/` | CSS by area, imported in order from `index.css`. Fonts and images are real files in `assets/` |

## Design tokens
`src/styles/base.css` is the one token source. `design/tokens.json` is generated from it, and the design-system site reads it for the color ramps. Colors come from variables, not new hex values. The design-system site (`ds-fieldcraft/`) builds from `design/`.

## Builds
- `npm run build`: type-check, then one self-contained `dist/index.html` for previews and embeds.
- `npm run build:web`: same app with fonts and images as separate cached files. Vercel runs this (`vercel.json`), and the headers there allow Framer to embed the app.
- CI (`.github/workflows/build.yml`) runs lint, tests, the build and an axe accessibility check (`npm run a11y`) on every pull request. The check fails on any new problem; known ones are listed with reasons in `scripts/a11y-known.json`.

## Decisions worth knowing
- One stable Home; Kitt is an entry point, not a tab, and everything works with AI off.
- Scores live on Insights, not Home.
- Motion has a reduced-motion fallback everywhere.
- Checked in headless Chromium, not yet on a real device.
