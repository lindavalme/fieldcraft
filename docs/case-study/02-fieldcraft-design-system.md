# FieldcraftDS, the design system

*Case study 2 of 2. Fieldcraft is a portfolio prototype. People, scores and content are invented.*

**Role:** Designer, working solo with Claude
**Scope:** FieldcraftDS, a code-first design system and documentation site for the Fieldcraft app (case study 1)

---

## Overview

Fieldcraft is a coaching app for the hard parts of work: giving feedback, setting a boundary, getting through a tense conversation. It has a learning pathway, short reads, a place to rehearse difficult talks, and an optional AI companion called Kitt.

An app like this changes every week. Left alone, buttons end up in slightly different shapes, colors get picked by eye, and the same component gets styled twice. I built FieldcraftDS alongside the app, in code first, so there is one set of rules and one place to change them. It has foundations, 23 components, a set of patterns and a short section on voice and tone.

![The design system home page](../images/ds/home-light-1440.png)

## What it protects

A few rules matter more than any single screen. Amber is scarce: one dominant Amber element per screen, and no more than 5 percent of any artwork. Text is readable on every color. The two chat boxes look and behave the same. Everything works with AI off, and the copy stays plain.

Two things about the people using the app shaped those rules. Kitt is optional, so every flow has to stand on its own. And people open the app when they are tired or stressed, so it has to stay quiet and easy to read.

## Tokens

A token is a named value, like a color. I organized them in three layers.

1. **Raw values.** The color ramps: Spruce, Amber, Eucalyptus, Ember and Lagoon.
2. **Roles.** Names such as "heading text", "primary action" and "progress". This is the layer a dark mode would remap.
3. **Components.** A button asks for "primary action" and never for a specific color.

When I changed a button color or the card art, I changed one role in one place and the rest followed. The same structure means dark mode is a remapping of roles, so the components would not need to change. Dark mode is specified but not built.

## Components and patterns

The 23 components run from Button, Chip and Washed card through Composer, Bottom nav, Pathway step and Bottom sheet to Toast, Empty state and Banner. Each page covers when to use it, the specification, do and don't, and its states. I included the don'ts and the states because those answer the questions that come up when a component is used somewhere it wasn't designed for.

![Components overview](../images/ds/components-light-1440.png)

Patterns show how components work together in the places that are easy to get wrong, such as the pathway, Rehearse, Kitt chat, first run, search and filter, and the states a screen goes through. The AI on and off pattern matters most. It says what changes when AI is off (Kitt's entry points go away) and what must not change (every screen and every piece of content).

## Color, type and texture

Every color pair in the documentation shows its contrast ratio, calculated in the page from the real values. Alabaster text on Spruce is 15.6 to 1. Eucalyptus on white is 7.1 to 1. Amber on Alabaster is only 2.0 to 1, so the rule against Amber as text is written down with a failing example next to it.

Card washes (terracotta, slate and blush) fade into the page color with a fine paper grain on top. They tell you what format an item is and never mark an action. Text sits on the paler part of a wash and is held to 10 to 1 or better.

Type is Instrument Sans for the interface and Literata for reading text and large headings. Icons are Lucide. Fonts and icons are stored with the project, so neither the app nor the documentation makes a network request.

![Voice and tone](../images/ds/v-tone-light-1440.png)

## Voice and tone

Copy is part of the system, with three short pages: voice, tone by moment, and writing in the interface. The voice is a colleague who has done this before, calm and practical. Personality shows up in a few chosen places, such as the greeting, Kitt's replies and short empty-state lines. Where someone has to act or decide, the words are literal: a button says what it will do, and privacy text says who can and can't see what you share. Hard moments, like a failed save or a tough practice conversation, get a calmer and more direct tone than good ones.

## Decisions along the way

**Selected state in sheets.** Every selected chip used the shared Spruce token, so a sheet showed three or four Spruce pills beside its one Spruce button. Sheets now have their own selected style, a light Eucalyptus tint with a Eucalyptus border, so the button is the only filled Spruce shape.

**One composer.** The Kitt chat box and the Rehearse reply box had drifted apart in shadow and shape. They are now one component with a fixed corner radius and a field that grows with the text, so there is no switch from pill to rectangle.

**Amber on the Rehearse hero.** I first gave hero cards an Alabaster button because the artwork already carried the Amber. Using an Amber button instead meant moving that color out of the artwork, so the button is the card's one Amber element and the one-per-screen rule still holds.

**Washes that start from color.** The first washes were a flat, pale tint. They now start close to full color at one edge and fade into the page color, which reads more like paper.

**Palette.** I compared a second palette, pine with lilac, on a phone. Lilac on green went cold and gray in the middle, so I kept Spruce, Alabaster, Amber and Eucalyptus.

**Components.** The first set had 9 components. Working through real screens showed what was missing, and the set grew to 23, grouped by job.

**Empty and error states.** Each empty state has an icon, a short line that says what is true, and one next step. Error and offline states are in the documentation and marked "specified, not built".

## Built for AI agents as well as people

Much of this project was built with Claude. An AI agent follows rules only if it can find them and gets told when it breaks one, and a style guide written for people does neither. So I added a layer made for agents and made the rules something a command can check.

- **Tokens as data.** `design/tokens.json` lists all 445 CSS variables with their values and whether each is a raw color or a role. It is generated from the stylesheet, so it can't drift from it.
- **Component specs.** `design/components.json` describes each component: props, variants, the tokens it uses, and when to use it and when not to.
- **Written rules.** `docs/DESIGN-RULES.md` and `CLAUDE.md` hold the rules in plain text, and `llms.txt` says what to read first.
- **A check that runs.** `npm run ds:check` fails when a screen uses a token that doesn't exist, adds a new hard-coded color or font value, ships a component that isn't in the spec, uses a button variant the spec doesn't describe, or fails one of 22 contrast pairs. It runs in CI on every pull request.

I tested the check by breaking things on purpose. A new hard-coded hex, an undefined variable, an em dash and an undocumented button variant each failed it with a message naming the file. Lint, tests, the build and the accessibility run pass.

Actions come from three components: `Button`, `TextLink` and `IconButton`, which requires a label. A new raw `<button>` fails the check. I moved the real actions over without changing how any screen looks, and compared the class names, labels, text and sizes of every button on the four tabs before and after.

Some of this is still open. About 115 hard-coded hex values and 257 direct color references from before this work are counted and can only go down, but they aren't fixed. 83 raw buttons remain, mostly chips, tabs, rows and keyboard keys that have their own styles and no shared component yet. It is a set of files and a check, not a tool server an agent can query.

## Accessibility

Beyond contrast, the system sets tap targets of at least 44, text of at least 16, a visible focus ring and a reduced-motion setting. An automated check (axe) runs on four tabs in CI. These checks ran in a headless browser. They are not a full accessibility audit, and I haven't tested on a real phone or with a screen reader yet.

## Where it stands

**Built:** A documentation site with foundations, 23 components, patterns, and voice and tone. Contrast ratios calculated in the page. A single-file build that works offline. Agent-readable tokens, component specs and rules, with a check in CI.

**Still to come:** Dark mode, including dark versions of the washes. The error and offline states that are only specified. Chips, tabs and rows as shared components. A package an app can import instead of copying the tokens. Testing on devices and with a screen reader, then fixing what turns up. A change history on the site, so someone joining later can see why a rule exists. The next real test is to have a developer build one new screen from the documentation alone and watch where they get stuck.
