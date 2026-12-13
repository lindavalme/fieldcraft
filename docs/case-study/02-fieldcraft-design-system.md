# The Fieldcraft design system

*Case study 2 of 2: the design system. A portfolio prototype. Details are changed and proprietary elements are removed.*

**My role:** Designer, working solo with Claude Chat and Claude Code
**What I made:** A code-first design system and a documentation site for the Fieldcraft app (case study 1)
**Try it:** The documentation site is a single page that works offline (link to add once it's live)

---

## The short version

When an app changes every day, small differences pile up. Buttons end up in slightly different shapes, colors get picked by eye, and the same component gets styled twice. I built the Fieldcraft design system, in code first, so the product has one set of rules to follow as it moves from concept toward production.

It has foundations, 23 components, 12 patterns and a short section on voice and tone.

![The design system home page](../images/ds/home-light-1440.png)

---

## The rules behind it

Fieldcraft has a handful of rules that matter more than any one screen. Amber stays scarce. Text stays readable on every color. The two chat boxes never look different. Every line of copy sounds like a colleague talking, in everyday words.

If a rule only lives in my head, it gets broken the first time I'm tired or someone new joins. So I wrote the rules down and built them into the tokens and components.

## Making it AI-ready

Most of my work on this project was done with Claude, and an AI agent follows rules only if it can find them and gets told when it breaks one. A style guide written for people doesn't do that. So I added a layer made for agents, and I made the rules something a command can check.

- **Tokens as data.** `design/tokens.json` lists all 445 CSS variables with their values and whether each is a raw color or a role. It is generated from the stylesheet, so it can't drift from it.
- **Component specs.** `design/components.json` describes each component: props, variants, which tokens it uses, when to use it and when not to.
- **Rules in plain text.** `docs/DESIGN-RULES.md` and `CLAUDE.md` hold the rules, and `llms.txt` is the front door that says what to read first.
- **A check that runs.** `npm run ds:check` fails when a screen uses a token that doesn't exist, adds a new hard-coded color or font value, ships a component that isn't in the spec, uses an em dash, or fails one of 22 contrast pairs. It runs in CI on every pull request.

I tried the check by breaking things on purpose. A new hard-coded hex, an undefined variable, an em dash and a button variant the spec doesn't describe each failed it with a message naming the file. Lint, tests, the build and the accessibility run also pass.

Buttons come from three components: `Button` for actions, `TextLink` for quiet text actions and `IconButton` for icon-only buttons, which requires a label. A new raw `<button>` fails the check. I moved the real actions over without changing how any screen looks, and compared the class names, labels, text and sizes of every button on the four tabs before and after.

What's still open: about 115 hard-coded hex values and 257 direct color references from before this work are counted and can only go down, they aren't fixed. 83 raw buttons remain, mostly chips, tabs, rows and keyboard keys that have their own styles and no shared component yet. It is a set of files and a check, not a tool server an agent can query.

## How it's put together

### Three layers of tokens

A token is just a named value, like a color. I split them into three layers:

1. **Raw values.** The color ramps: Spruce, Amber, Eucalyptus, Ember and Lagoon.
2. **Roles.** Names like "heading text", "primary action" and "progress". This is the layer a dark mode would swap.
3. **Components.** A button asks for "primary action". It never asks for a specific color.

When I changed a button color or the card art, I changed one role in one place and everything followed.

*Picture:* `docs/images/stage6/v-tokens.png`. **Note: this image still shows the old ramp names and needs a redraw before it's used (see the notes file).**

### Contrast ratios in the docs

Every color pair in the docs shows its contrast ratio, worked out in the page from the real values. For example, the washes behind card headers are only used where no text sits on them, and dark ink on the paler part holds at least 9.8 to 1.

*Pictures:* `docs/images/stage6/v-contrast.png`, `docs/images/ds/color-light-390.png`

### Type and icons

Instrument Sans for the interface and Literata for reading text and large headings, both stored with the project. Icons are Lucide, in one consistent line style. There are no external fonts or network requests, so both the app and the docs work offline.

### Washes and grain

Three muted washes (terracotta, slate and blush) fade into the page color, with a fine paper grain on top. They tell you what format an item is. They never mark an action. The docs state this as a rule, with the numbers next to it.

## Components and patterns

**23 components,** from Button, Chip and tag, Washed card and Hero card, through Composer, Bottom nav, Pathway step, Bottom sheet and Chat bubbles, to Toast, Loading, Empty state and Banner.

Each page has four parts: when to use it, the specification, do and don't, and its states. I included the don'ts and the states so the page answers the questions that come up when a component is used in a spot it wasn't designed for.

![Components overview](../images/ds/components-light-1440.png)

**12 patterns** show how components work together in the places that are easy to get wrong: Pathway, Rehearse, Kitt chat, AI on and off, First run, Set the scene, Search and filter, Hints and nudges, Progress and completion, Privacy and consent, Empty and no results, and Beyond the happy path.

The AI on and off pattern is the most important one. It spells out what changes when AI is off (the Kitt tab goes and the bar becomes four tabs) and what mustn't change (every screen and every piece of content).

![A pattern page showing states](../images/ds/p-states-light-1440.png)

## Voice and tone

Copy is part of the system, so it has three short pages: voice, tone by moment, and writing in the UI.

The rule is plain, readable words everywhere. Personality shows up in a few chosen places, like the greeting, Kitt's replies and nudges, and short empty-state lines. It stays grounded, the way a colleague would talk. Hard moments, like a failed save or a tough practice conversation, get a calmer and more direct tone than good ones.

![Voice and tone](../images/ds/v-tone-light-1440.png)

## Decisions worth noting

- **Dark mode.** Raw colors sit at the bottom, roles like "heading text" and "primary action" in the middle, and components only read roles. I wrote the dark mode rules as role values, so building it later means remapping roles and leaving the components alone. Moving links and positive changes from teal to Eucalyptus started as a change to two role tokens.
- **Washes.** The wash tokens used behind text are a 30 percent tint, which keeps dark ink at 11 to 1 or better. Card header images use the full color, and only where no text sits on top.
- **Amber.** One dominant amber element per screen, and at most 5 percent of any artwork. Because it is a number, I could check it on every screen, and that caught the places where it had crept in.
- **Selected state in sheets.** Every selected chip used the shared Spruce token, so a sheet showed three or four Spruce pills next to its one Spruce button. I gave sheets their own selected style, a light Eucalyptus tint with a Eucalyptus border, so the button is the only filled Spruce shape.
- **Composer.** The Kitt chat box and the Rehearse reply box had drifted apart in shadow and shape. They are now a single component with a fixed corner radius, so there is no switch from pill to rectangle as the text grows.
- **Class names.** A class called `ms` was used for milestone nodes and also for course rows, which pushed the numbers and checks 3 to 4px off center. I fixed the override, and components now get specific names.
- **Content.** Titles, formats and lengths live in one content file, and the components only read from it. A new item needs no new art and no new component code.
- **Ramp names.** I renamed them to spruce, amber, eucalyptus, ember and lagoon so the code reads like the design. Before and after screenshots of every tab matched apart from animation frames.
- **Mood colors.** An early idea tied the background to the mode you were in. I removed it. The app works out the mode from what you type, and a color shift would suggest it knew more than it does.
- **Unfinished work.** Error states, offline states and dark mode are in the docs and marked "specified, not built".

## Where I had to step in

Most of this system came from working with Claude. These are the places where the first version was wrong for the project, or for me, and I changed it.

| What came first | What I did |
| --- | --- |
| One shared "selected" color, which put three or four Spruce chips next to the Spruce Start button in sheets. | Asked whether that was intended. It wasn't, it was inherited. Sheets now have their own selected style, so the button is the only filled Spruce shape. |
| Two composers that had drifted apart, with a switch from pill to rectangle as the text grew. | Said they should always match and that the switch felt clunky. It is now one component with a fixed radius and a field that grows with the text. |
| Kitt as a raised round button in the middle of the nav. | Said it looked out of place, then that the filled circle drew more attention than the active tab. Kitt is now an ordinary tab in the center. With AI off it disappears and the other four stay equal. |
| Hero cards with artwork get an Alabaster button, because the artwork already carries the Amber. | Chose an Amber button for the Rehearse hero anyway. The Amber came out of the artwork, so the button is the card's one Amber element and the one-per-screen rule still holds. |
| Card washes as a flat, pale tint. | Found them flat and shared a swatch of a watercolor bleed. The washes now start close to full color at one edge and fade into the page color. |
| New names for the color ramps. | Approved them and had them renamed in the app too, so the design and the code use the same words. |
| A second palette, pine with lilac. | Compared both on a phone and chose the other. Lilac on green went cold gray in the middle, and a purple glow is what every AI assistant looks like. |
| An intro that explained how the rules were made. | Said it read like process notes, not an intro. It is now a plain description of the product. |
| 9 components. | Said that felt thin and asked what else belonged. The set grew to 23, grouped by job. |
| Empty states described in words. | Asked to see them. Each now shows an icon, a short line and one next step. |
| A completed state on the page about things going wrong. | Had it removed. |
| Copy in a clever, figurative style. | Set the plain-language rule for the app and the docs, and limited personality to a few chosen places. |
| Error and offline states suggested. | Said yes. They are marked "specified, not built" because the app doesn't have them yet. |

![Kitt in the bottom bar, before and after](../images/ds/stepin-scout-nav.png)

![The Rehearse hero button, before and after](../images/ds/stepin-hero-amber.png)

![The Kitt chat and Rehearse reply boxes, before and after](../images/ds/stepin-composers.png)

![Selected chips in a sheet, before and after](../images/ds/stepin-sheet-chips.png)

![The two palettes I compared, on the same screen](../images/ds/stepin-palette.png)

## How I worked

The same habits as case study 1: a log with reasons, one spec kept in step with the code, a copy before every edit, and notes on what was checked and where. The documentation site is generated from the app's real token and icon files, so the docs and the app can't quietly disagree.

## Where it stands

**What exists:** A documentation site with foundations, 23 components, 12 patterns and voice and tone. Contrast ratios worked out in the page. A single-file build that works offline.

**Still to come:** A package you could install. Dark mode, which is specified but not built, along with dark versions of the washes. Error and offline states, also specified and not built. Everything was checked in a headless browser, not on devices.

## What I'd do next

1. **Move it into production.** Ask a developer to build one new screen from the docs alone, and watch where they get stuck. Then pay down the baselined hard-coded values and give chips and rows their own components.
2. **Package the tokens** so an app can import them instead of copying them.
3. **Build dark mode,** including the washes.
4. **Build the error and offline states** that are only specified today.
5. **Add a change history to the site,** so someone joining later can see why a rule exists.

---

*Fieldcraft and Kitt are working names for this portfolio piece. People, scores and content are invented. Details are changed, and proprietary elements are removed.*
