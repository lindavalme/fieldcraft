# Fieldcraft

A mobile coaching and growth app prototype: an adaptive pathway, plus an AI companion (Kitt) that is one entry point into the same content. Everything works with AI off. It is a design and design-engineering case study.

Live prototype: https://fieldcraft-app-henna.vercel.app/ (add `?embed=1` for the framed version)

## Which build to open

- The app is at the repo root: React 18, TypeScript (strict), Vite, one typed reducer store. Source is in `src/`.
- `design/` holds the design sources the app and the design-system site share: the Lucide icon subset, fonts, Kitt art, paper textures and sprigs.
- `ds-fieldcraft/` is the design-system site, built from the app.

## Run it

```
npm ci
npm run dev      # local
npm run build    # type-check, then one file in dist/
```

## Folder map

| Folder | What it holds |
| --- | --- |
| `src` | App code: `screens/`, `components/`, `store.tsx`, `model.ts` (pathway and score logic), `content.ts` (all copy and items) |
| `design` | Tokens, fonts, icons and artwork shared by the app and the design-system site |
| `ds-fieldcraft` | Design-system site |
| `docs` | Product spec, status notes, case-study drafts |
| `case-study-assets` | Images for the case study |

## How it is built

- Design tokens live in `src/styles/base.css` (the one source; `npm run ds:tokens` generates `design/tokens.json` from it); colors come from variables, not new hex values.
- Content is data (`content.ts`), screens only read from it.
- Motion has reduced-motion fallbacks. Kitt's replies are scripted; there is no network call.
- Checked in headless Chromium only, not yet on a real device.

See `docs/PRODUCT-SPEC.md` for decisions and `CLAUDE.md` for working rules.

## Credits and license

All rights reserved; see `LICENSE`. Fonts: Instrument Sans and Literata (SIL Open Font License, texts in `design/assets/fonts`). Icons: Lucide (license in `design/assets/icons`). Paper textures are processed from Unsplash photographs, listed in `docs/mockups/visuals/asset-log.md`. Kitt and the leaf set are AI-generated.
