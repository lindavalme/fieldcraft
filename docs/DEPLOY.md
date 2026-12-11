# Deploy notes

Two Vercel projects deploy from `main`; every merge redeploys both.

| Project | Root Directory | What it serves | Config |
| --- | --- | --- | --- |
| fieldcraft-app | repo root | The app. Vercel runs `npm run build:web` and serves `dist/` | `vercel.json` at the root |
| fieldcraft-design-system | `ds-fieldcraft/dist` | The prebuilt design-system page, no build step | `ds-fieldcraft/dist/vercel.json` |

- The app's `vercel.json` sets security headers and `frame-ancestors` for Framer. Do not add `X-Frame-Options`; it would block the portfolio embed.
- Embed modes: `?embed=1` (framed, hides the scenario panel) and `?gate=1`.
- Cover: the hosted prototype opens behind a "Load prototype" button and starts at the first intro page after the click, so its animation plays on click. `?cover=0` skips the cover and opens on Home (used by `scripts/a11y.mjs`).
- Rebuild the design-system page with `python3 ds-fieldcraft/build.py .` from the repo root and commit `ds-fieldcraft/dist/index.html`.
- Preview deployments are created for every pull request branch.
