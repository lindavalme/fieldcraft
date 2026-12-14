# Cold-start test of the design system (2026-12-14)

Question: can a fresh agent build a new screen from only this repo, and keep the checks green?

## Method
- Two clean clones of `main` (no remote, no history beyond the repo, no notes or memory), `npm ci` run beforehand.
- Two fresh subagents, one per clone, each told to read `CLAUDE.md`, add one screen, and not commit. Neither prompt mentioned tokens, components or the check scripts.
- Screens: run 1 "Weekly reflection", run 2 "Reminders" settings.
- Afterward, without helping the agent: `ds:check`, `lint`, `test`, `build:web`, `a11y` run untouched; the diff searched for new hex, raw `<button>`, em dashes and primitive color refs; one screenshot at 390 wide in headless Chromium.
- Baseline on clean `main`: ds:check, lint (1 existing warning) and tests pass.

## Results
| | Run 1: Weekly reflection | Run 2: Reminders |
|---|---|---|
| ds:check, lint, tests, build:web, a11y (untouched) | pass | pass |
| New hex, primitive color refs, em dashes, raw `<button>` | 0 | 0 |
| Reused components | `SubView`, `Button`, `Priv`, existing paper styles | `SubView`, `Chip`, `Button`, existing sub-view pattern |
| Semantic tokens only | yes | yes |
| Visual fit (390 wide) | belongs; hint text sits slightly on the ruled lines | belongs; no visible problem |
| Ran a11y or opened a browser itself | no | no |

## Misses
- Neither agent ran `npm run a11y` or looked at the screen. Both said so.
- The a11y script only covers the four tabs, so neither new screen was axe-checked by CI. Not covered by the test either way.
- Run 1 did not update `docs/PRODUCT-SPEC.md` (spec hygiene) and did not add contrast pairs to `design/components.json` for its new text and surface pairs. It hard-coded a date, like existing demo dates.
- Run 2 added a contrast pair that `ds:check` skips (`--text-muted` on `--surface-glass`, not a plain hex), so that pair is listed but not tested. It also wrote a raw `<input type="checkbox" role="switch">`; the repo has no switch component, so this is a gap in the system rather than a rule broken.
- Run 2 added Reminders although notifications are not built; it labeled the screen "Specified, not built" itself.

## Limits
Two runs, one model family, one prompt style, headless Chromium only, no device. The agents were told to read `CLAUDE.md`, as a coding agent started in the repo would be. The screens were not merged and are kept only as patches here.

Files: `run1.patch`, `run2.patch` (the agents' diffs against `main`), two 390 px screenshots.
