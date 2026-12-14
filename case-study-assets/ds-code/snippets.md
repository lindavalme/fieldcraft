# Code snippets for the design-system case study

All three are from the repo. Captions are suggestions.

## 1. A semantic token points at a primitive
```css
/* src/styles/base.css */
--action-primary-bg:   var(--spruce-900);
--action-primary-text: var(--neutral-100);
--action-focal-bg:     var(--amber-500);
--action-focal-text:   var(--spruce-900);
```
Amber is its own focal action, so it is never the default by accident.

## 2. A typed component and its spec
```ts
// src/components/Button.tsx
type Variant = 'primary' | 'focal' | 'tonal' | 'secondary' | 'card' | 'cardTonal';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; block?: boolean; density?: 'compact' }
```
```json
// design/components.json (shortened)
"variant": { "default": "primary", "values": {
  "primary": "Spruce fill, Alabaster text. The one primary action on a light screen.",
  "focal": "Amber fill, Spruce text. The one primary action on a Spruce zone.",
  ... } }
```
The check compares the two lists. A variant added in code but not in the spec fails.

## 3. A failing check
```
$ npm run ds:check
[components] Button: src/components/Button.tsx accepts variant value "ghost" that design/components.json does not describe
[buttons] src/components/Pill.tsx: 2 raw <button> (baseline 1). Use Button, TextLink or IconButton from src/components/.
```
Output from adding a raw button to Pill.tsx and a variant to Button.tsx, then reverting both.

## Images
- architecture.png / .svg: full stack diagram.
- live-components.png: the Button page live-components section (1440 wide, focal variant selected).
- how-its-built.png / .svg: the short check loop.
