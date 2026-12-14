# DS case study: code cards, placement and text edits (2026-12-14)

## Images (in this folder, also in /mnt/project-files/fieldcraft/ds-code/)
| File | Where | Caption | Alt text |
|---|---|---|---|
| code-1-token-layer.png | Tokens section | Semantic tokens point at raw values. Amber is its own focal action, so it is never the default by accident. | Four lines of CSS: primary and focal action background and text tokens, each pointing at a Spruce, Neutral or Amber ramp value |
| code-2-typed-component.png | Tokens section, after card 1 | A typed component and its spec. The check compares the two lists, so a variant added in code but not in the spec fails. | The Button variant type in TypeScript above the matching variant entries in components.json |
| code-3-failing-check.png | Built for AI agents | The check failing on a raw button and an undocumented variant. Two real messages from npm run ds:check, shown together. | Terminal output of npm run ds:check with two problems named by file |
| architecture.png | "What lives where" | How the parts of Fieldcraft relate: sources, tokens, specs, the app, checks and deploys. | Diagram of the architecture, in five rows from design sources to deploys |
| how-its-built.png | Built for AI agents (Image 2) | Tokens feed specs, specs describe components, checks compare them. | Five boxes in a row, Tokens to Specs to Components to Checks to This site, with a dashed loop from Checks back to Components |
| live-components.png | Components and patterns, beside the Button page | The Button page, with the real components and live props. | Button page of the design-system site showing live Button, TextLink and IconButton with prop controls |

The code in card 2 is wrapped across three lines; the content matches `src/components/Button.tsx`.

## Text edits for docs/case-study/02-fieldcraft-design-system.md and the Framer copy

1. **Tokens section.** After the three-layer list (or after the paragraph that starts "When I changed a button color"), add:
   "All 445 tokens live in one stylesheet, `src/styles/base.css`. `design/tokens.json` is generated from it, and the documentation site reads its color ramps from the same file, so there is one source and no second copy to keep in step."

2. **Components and patterns.** After the sentence ending "...do and don't, a..." paragraph (the one that starts "The 23 components"), add:
   "On the Button page the demos are the real React components from the app, mounted with the app's own CSS, with controls for their props. The page can't show something the app doesn't do."

3. **Built for AI agents, the paragraph "Actions come from three components".** Replace the last sentence with the same text and add after it:
   "Chips, tabs and selectable rows have shared components too (`Chip`, `TabButton`, `Row`), added in a second pass. I compared the rendered markup of the four tabs before and after, and it matched."

4. **Same section, the "Some of this is still open" paragraph.** Replace "83 raw buttons remain, mostly chips, tabs, rows and keyboard keys that have their own styles and no shared component yet." with:
   "73 raw buttons remain, mostly keyboard keys, sheet and drawer rows, and card controls that have no shared component yet."
   Keep "About 115 hard-coded hex values and 257 direct color references" as is (unchanged).

5. **Where it stands, Built.** Add "Live React components on the documentation site." and "Render tests for the app shell and the shared components." (28 tests in total, including the score and pathway rules.)

6. **Where it stands, Still to come.** Replace "Chips, tabs and rows as shared components." with "Shared components for keys, sheet and drawer rows, and card controls."

Not changed: the 115 hex and 257 primitive-reference counts, the 22 contrast pairs, the 445 token count, "23 components" (the docs site count).
Checked in headless Chromium only; no device testing.
