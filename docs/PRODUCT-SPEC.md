# Product spec: look and feel

Fieldcraft is the product. Kitt is its companion. Reader content is Short Reads. Demo user: Sam.

> **Current state, 2026-12-07 (supersedes older mentions below).** Companion is Kitt (red panda). The starting point is six everyday situations, not seven traits: Giving feedback, Handling disagreements, Handing off work, Dealing with change, Staying calm, Speaking up. Pathways have six parts, one per area (Leading your first team: 28 steps, Part 3 is Handing off work; Keeping your head under pressure: 28 steps). All content is tagged to those six areas. The intro is about eleven screens (Welcome, Meet Kitt with the privacy line, Focus, six statements, gathering screen, results, pathway offer). Results show a personality type, "Resilience score" out of 100 and a radar or bars toggle. Home is one stable screen with one check-in topic at a time. Side steps are Kitt-offered, never counted in pathway progress, at most two open. Cards in Discover and the design system use an inset rounded cover. Older lines that name seven areas or the old factor names describe earlier rounds.


Fieldcraft is a mobile coaching and growth app that helps people navigate work challenges, build resilience, and develop practical skills, guided by an AI companion. The problem it answers: workplace learning tools are usually static course catalogs, so people don't know where to start, lose momentum after a session, and hesitate to open up when privacy feels uncertain. The idea: an adaptive pathway that turns everyday work moments into clear next steps, paired with a companion to think and talk things through. The AI is one entry point into the same core content, and the full experience works with AI off. (Source: BRIEF.md, Product description.)

## Palette: Spruce and amber (locked 2026-11-23)

| Color | Value | Owns |
|---|---|---|
| Deep Midnight Spruce | #0E2229 | Primary ink, the wordmark, inverse hero surfaces, primary buttons on light surfaces (with Warm Alabaster text) |
| Warm Alabaster | #FAF9F6 | The page ground, and text on Spruce buttons. Cards and sheets stay white |
| Luminous Amber | #F59E0B | Scout's companion orb and primary buttons on dark cards (with Spruce text). Also the monogram on dark inverse surfaces |
| Deep Eucalyptus | #3A5F56 | The monogram in the light header, and Pathway: progress tracks, completed milestones, active states. Also links and counts |

Rules:
- Never put an Amber primary button and a Spruce primary button on the same surface elevation.
- Light surfaces (Alabaster page, white cards such as the Pathway step card): primary button is Spruce with Alabaster text (15.6:1).
- Dark inverse cards: primary button is Amber with Spruce text (7.6:1).
- Scout: the Ask Scout button, the Scout tab's send button and the practice chat use Amber, as the focal moments. (Confirm this reading; it extends the dark-card rule.)
- Amber is never used as text. Use the darker amber steps for outlines and small accents.
- One page surface for every screen: the Home glow.
- Category tags and pills (Course, Short Read, Activity, Guided breathing, Skill, and the Home pills) are Soft Sage Mist #E6EFEA with Deep Eucalyptus #3A5F56 text (6.1:1). Do not add other hues.
- Amber budget: one dominant Amber element per viewport. Never two large Amber fills in the same cluster. A dark hero card with a solid Amber button (Continue on Home) stays clean Spruce, with no Amber artwork. A dark hero card with artwork (Discover) also takes the Amber button, so its artwork carries no Amber at all (the spark and dot were removed 2026-11-28). Scout's orb stays Amber on its own screen. Inside other artwork, Amber is one small dot, 5% of the area at most.
- Pathway uses one color set (eucalyptus tint, mid and ink), not one color per part.

Tokens: `src/tokens.css` v0.7.1 (adds `--surface-sage-tint` #E6EFEA, `--text-eucalyptus` #3A5F56, `--surface-stone` #F5F3EC and the `--art-*` set). The ramp names are kept for compatibility: Navy = Spruce, Green = Amber, Cerulean = Eucalyptus. A rename to spruce, amber and eucalyptus is a possible later cleanup.

## Mark
The Fieldcraft monogram is the supplied logomark with the detached corner dot removed (log entry 2026-11-23), set next to the Literata wordmark. Solid Deep Eucalyptus on light surfaces (the wordmark stays Spruce); Luminous Amber or Warm Alabaster on dark inverse cards in light mode. In dark mode the header mark is Sage Eucalyptus (see Dark mode); Amber on Spruce is only for the app icon and splash. Files: `design/assets/logo/` (the original is `fieldcraft-logomark-original.svg`).

## Dark mode (specified 2026-11-23, not built)
Applies under `[data-theme="dark"]`. This is the rule set only; the prototype is light only today.

| Token | Value | Use |
|---|---|---|
| `--bg-page-base` | #0E2229 (Deep Midnight Spruce) | Page canvas |
| surface, card | #152E37 | Cards |
| surface, raised | #1C3B46 | Raised sheets, inputs |
| text primary | #FAF9F6 (Warm Alabaster) | 15.6:1 on page, 11.3:1 on raised |
| text secondary | #B8C7CC (Muted Spruce-Mist) | 9.4:1 on page, 6.9:1 on raised |
| primary CTA | #F59E0B fill, #0E2229 text | Every dark surface, 7.6:1 (6.6:1 on cards) |
| positive progress | #6FA396 (Sage Eucalyptus) | Progress tracks, completed milestones |

Header lockup: the logomark in Sage Eucalyptus #6FA396 beside the Literata "Fieldcraft" wordmark in Warm Alabaster #FAF9F6. Sage measures 5.75:1 on the page and 4.98:1 on cards. On raised surfaces it is 4.17:1, so use it there for graphics (3:1 needed), not for small text.

Do not use solid Luminous Amber for the header mark (too bright at the top edge). Do not use base Deep Eucalyptus #3A5F56 on dark (2.31:1 on the page).

Amber mark on Spruce is for the standalone app icon and the splash screen only.

Notes for the build: the existing token is `--background-page-base`; map `--bg-page-base` to it rather than adding a second name. Cards and raised surfaces sit only 1.2 to 1.4:1 from the surface below, so inputs and cards need a visible border in dark mode.

## Type
Instrument Sans for UI, Literata for text and display headings, self-hosted. Icons: Lucide.

## Home hierarchy
Home shows exactly one inverse (Spruce) card: the "Next up" hero, with the Amber primary button. "Your progress" is a light card matching the metric cards: Spruce ink, muted secondary text, Eucalyptus for the gain pill, track and now marker, and a Spruce primary button. Do not add a second inverse card to Home.

## Top bar
Every top bar on every tab is the same: the dot-free Fieldcraft mark in Eucalyptus #3A5F56 on a 32px Sage Mist tile, with the name at 18px in muted ink with "Fieldcraft" in Literata, Deep Midnight Spruce #0E2229, left-aligned on the 24px page margin, and the circular Spruce "S" avatar on the right. Nothing else sits in the bar, so the lockup never shifts between tabs. There is no waypoint dot and no help icon. Done 2026-11-23.

Scout's conversation history and new-chat buttons moved out of the bar into a row at the top of the Scout screen body (`.chatrow`). The row keeps a fixed height, so the screen does not jump when a chat starts. New chat appears once there is a chat to leave.

## Artwork system
Standard cards carry no illustration. Their headers (Quick starts, Recent thumbnails, Browse, pathway cards) are a soft atmospheric wash with a delicate paper and linen grain, drawn by `src/js/art.js` (`ART.svg`, `artHTML`; there is no `src/components/artwork/`). A header does not describe the title, so a new item needs no new artwork and the library stays calm. Changed 2026-11-28; the earlier format emblems, scenes and contour maps are retired (archived).

Wash by format (item.type): Courses and Skills use Baked Clay Terracotta (milestone, playbook), Short Reads and Guided breathing use Misty Slate Blue (calm focus), Meditation and Activities use Soft Blushed Clay (check-in, reflection). See "Card washes" for the tokens.

Look (settled 2026-11-28): a smooth, soft watercolor bleed with fine paper grain, and no lines of any kind. The pigment is strongest at one edge of the header (full hue at the edge, richer again on 2026-11-28 after two earlier passes read as pale) and fades to bare Warm Alabaster, holding about 68% at 42% of the width and 28% at 74%. One of three very smooth `#flow-a/b/c` filters (in `index.src.html`, picked by title) gently warps the pigment edge and varies its density by only about 4%, so the bleed looks hand-washed rather than mechanical. Wavy marbled lines, fold creases and mottled blotches were all tried the same day and rejected: lines read as wood grain, a topographic map or scratches. Wide cards bleed left to right at a slight title-seeded angle; tall cards bleed from the top-left and keep the lower 40%, where the title sits, pale (Spruce ink 9.8:1 or better measured there, grain included). The grain is whisper-quiet (about 1% mean ink, about a fifth of the strength of a first pass that read as gray static), and it is the same on every card. 48px Recent thumbnails use the same gradient and the same grain filter, so they belong to the same family; only the warp is skipped.

Grain: the shared `#paper-grain` filter in `index.src.html` lays a very fine speckle and a faint horizontal linen thread over the wash, at roughly 1 to 2% average ink opacity. It must read as fine paper, not noise; it is kept light on purpose (a first pass at three times that strength looked streaky and gray and was reduced).

No lines: fold creases were tried on 2026-11-28 and removed, because long straight diagonals read as scratches. Standard cards carry only the wash and the grain. Small thumbnails (Recent, 48px and up) get the wash with no grain, so they stay clean.

Amber: standard cards contain no Amber at all, so the 5% Amber budget is untouched and the primary CTA and Scout's orb stay the only focal points.

Discover hero "Practice a hard conversation" is the one bespoke illustration and keeps its art: the left 62% of the Spruce card is plain for the Literata headline, body and the Amber "Start" pill (Spruce ink, 7.6:1). In the right 38%, with padding and no clipping, sit two overlapping oval speech bubbles (translucent Deep Eucalyptus and Sage Mist, overlap drawn as a darker lens), each one outline with a curved, round-tipped horn tail traced from Valmé's reference, plus one Amber spark and one small Amber dot. Hero art still uses `#riso-grain`.

Carousel rails (`.skrail`): each card is almost the full rail width (`calc(100% - 4px)`), so the next card shows only a sliver of its header and no text, and no title or subtitle is ever cut off mid-word at the edge. Changed 2026-11-28 (cards were 272px, which left 78px of the next card's text visible and clipped).

Quick starts card footer: the duration with the format icon (for example `2 min`). The type is the line above the title.

## Card washes
Three muted gradient washes sit beside the core palette (added to `src/tokens.css` v0.7.2; the file is `src/tokens.css`, not `src/styles/tokens.css`). Each fades into Warm Alabaster, and each has a clear job so they are not decoration.

| Wash | Hue | Start tone (30%) | Use | Spruce ink on start | Eucalyptus text on start |
|---|---|---|---|---|---|
| Baked Clay Terracotta (`--wash-terracotta`) | #C47A5A | #EAD3C7 | Milestone and playbook cards | 11.4:1 | 5.0:1 |
| Misty Slate Blue (`--wash-slate`) | #7B96A4 | #D4DBDD | Focus, planning and analytical cards | 11.7:1 | 5.1:1 |
| Soft Blushed Clay (`--wash-blush`) | #D9A7A0 | #F0E0DC | Check-in and reflection cards | 12.8:1 | 5.6:1 |

The `--wash-*` gradient tokens and `-start` tints are for any surface that carries text (strongest stop a 30% tint, plain Alabaster by 75%). Card header images use the full hue bleed described under Artwork system, which is only safe because those images carry no text. Blush was chosen over a grayer mauve because mauve goes muddy on light surfaces. Helpers: `.wash-terracotta`, `.wash-slate`, `.wash-blush`.

Guardrails: ink stays Deep Midnight Spruce #0E2229. Never set the raw hue behind text (Spruce on the raw hues is only 4.9:1 to 7.8:1, and Alabaster on them is 2.0:1 to 3.2:1). A wash is never an action, so the primary CTA stays Spruce or Amber, and Amber stays at or under 5% of any screen. Standard card headers use them (see Artwork system).

## Pathway (stage 4b, 2026-11-28)
The Pathway page follows the Swaying Rail in `src/reference/pathway-road-directions.html`. Page title: eyebrow "Your pathway", the pathway name in Literata Display, and one line of progress ("Part 3 of 7 · 11 done, 17 to go"); the whole title is the switch-pathway button, with a chevron at the right. Part names sit directly on the page as headings on the rail: an uppercase "Part N" eyebrow in the part's ink, the part title in sans (16/24), and a pill on the right (the part's surface tone with its ink) with the part's state. Only the steps are cards. A part is still a button that opens and closes (chevron after the pill); nothing locks.

Road: a soft translucent Alabaster bed (16px), the travelled stretch in the part's mid tone (7px), the stretch still ahead as a neutral dotted line (3.5px). Nodes: 40px milestones for parts, 44px for steps, a 4px translucent ring on done nodes, an outlined node for steps ahead, and the map pin for the current step. Step cards: solid card surface, 1px card border, 16px padding, level-1 shadow; the current step is white with a 2px ink border and level-2 shadow; done steps take a light wash of the part. Rows rise in 70ms apart and the travelled road draws itself at 140ms per segment.

Kept on purpose, different from the standalone: step titles are 16px (the standalone uses 14px; 16px is the accessibility floor for body text); the Continue and Start button is 44px tall (touch target; the standalone's compact button is 32px); upcoming parts are collapsed headers with a step count, because the real pathways have 7 parts and about 28 steps and the standalone showed a 4-part excerpt; the current step uses the map pin instead of a 56px node; a Finish flag ends the road; the "2 more parts" note is not needed because every part is listed.

## Content model
Content item details live in `src/js/content.js` (`CONTENT`), not in the UI code. Records: `skills` (title, format, minutes; browse skills also carry factor, description and image), `shortReads`, `activities`, `breathing`, `meditations`, `courses`, plus `types`, `typeMeta`, `factors`, `builds` and `pathways`. Each item has one format (Read, Watch, Listen or Practice). To change an item's title, format, length or tag, edit `content.js` only. Progress, saved items and role are learner state and stay in `app.js`. Done 2026-11-23.


Copy rule: all copy uses plain, readable words. Personality is limited to the greeting, Scout's replies and nudges, and short empty-state lines, and stays grounded. Skill titles and descriptions follow the same rule (updated 2026-11-28).

## Next pass (planned, not built)
1. Curated risograph artwork for flagship Courses (see Artwork system).


## Header and hero layout (mockup pass, 2026-11-28)
- Top bar: logomark in Eucalyptus on a 32px Sage Mist rounded square (6.1:1), then "Fieldcraft" at 18px in muted ink (7.9:1). Identical on every tab.
- Discover header: the title on its own row, then a row with the full-width search field and, on Browse and Saved, the filter button (both 48px tall, one centre line), then the tabs. (The title-beside-pill layout from the first mockup pass was retired on 2026-11-28.)
- Rehearse hero: tag pill "Rehearse with Scout", title "Practice a hard conversation", one line "Then get feedback.", then the Amber "Start" pill (Spruce ink). No outline on the card.


## Embed mode (stage 5, 2026-11-28)
`?embed=1` is for the portfolio iframe; without it nothing changes. It hides the notes panel, scales the phone to the frame, and adds a scenario bar of five presets (Leader, Individual contributor, AI off, New learner, Nearly done). Presets press the notes-panel controls, so state rules are unchanged. `?gate=1` adds a "Tap to try the prototype" cover. Frames 520px wide or less go full-bleed with no bar. Chips are 44px tall, Alabaster on Spruce when selected, with `aria-pressed`. No browser storage. Hosting and framing details are in docs/DEPLOY.md.

## Accents (2026-11-28, tokens v0.7.3)
Links, good deltas and the other former teal accents are Deep Eucalyptus #3A5F56 (7.1:1 on white). On dark cards a good delta is Sage `--eucalyptus-300` (11.1:1 on Spruce). The Insights ring runs Sage-Eucalyptus to Eucalyptus with Sage Mist and Stone glows; amber stays reserved for Scout's orb and the Continue button. Short Reads without body text show grey layout bars and no note.

- Pathway page title omits the trailing "pathway" because the eyebrow already says "Your pathway". Card meta lines use muted ink on light cards and inverse colours only on navy cards.

- Sheets (Set the scene, Filters): the sheet's one Spruce button is the CTA. Selected options inside a sheet are Sage Mist with Eucalyptus text and a 2px Eucalyptus border (6.1:1 text, 7.1:1 border), never Spruce. Filter chips outside sheets keep Spruce.

## Rehearse screen header (2026-11-28)
Top row: the persona (40px orb, name, "Role · Level") on the left and a single-word "Finish" button on the right, 44px tall, with the accessible name "Finish rehearsal and get feedback". Under it a hairline and one plain line: a small "SCENARIO" eyebrow and the situation in medium weight. The scenario is context, not a control, so it is no longer a pill. The two chips (persona and scenario) that competed with the button are gone.
- Rehearse screen calm-down: "Finish" is a secondary button: Sage Mist fill, Eucalyptus text and Lucide check icon (6.1:1) and a Eucalyptus hairline border, 44px tall. Replying is the screen's main action, so Finish is never a filled Spruce or Amber button, yet it stays distinct from the white bubbles. The hint is a ruled note (2px left rule, Eucalyptus label and bulb at 6.8:1, no dashed or tinted box). Dana's bubbles have no shadow, and "Get a hint" is a Eucalyptus text button (6.8:1), not a chip. The send button keeps the focal Amber when there is text.
- Rehearse hero height: 228px (it was 296px before the copy was trimmed). The artwork is drawn for 342x228.

## Composers (rule, 2026-11-28)
Every chat composer matches: the Scout chat and the Rehearse reply use the same component, with the same look, shadow and behaviour. Never style one differently. It is 56px tall at rest with a fixed 30px radius, so it reads as a pill at one line and a soft rectangle when taller, with no shape switch. The field is a textarea that grows with the text up to 5 lines (about 148px); the height eases (about the base duration, none under `prefers-reduced-motion`), the mic and send buttons stay at the bottom, and the placeholder hides once there is text. Return sends, Shift+Return adds a line, and sending resets it. The send button is grey until there is text, then the focal Amber.
- Chat bubbles (all kinds) wrap any text, including one long unbroken string: they keep their max width (82% for the person, 84 to 96% for others) and never overflow the phone.
- Discover header: the search field and the filter button share one centre line and the same height (the field height). The search field must have no margin of its own inside the row.
- Discover vertical rhythm: 24px from the title to the search row (matches Home's title-to-search gap, 24px), 16px from the search row to the tabs (proximity: title and search group together). Other page titles keep 32px.
- Personality types (Insights): a Lucide line icon (lighthouse, anchor, mountain-snow, sailboat, compass) in Eucalyptus on a 72px Sage Mist wash tile. No bespoke filled illustrations and no grey disc.

## Bottom nav (2026-11-28)
Superseded by "Home and Kitt (2026-12-04)": four tabs, no Kitt tab.
Order: Home, Insights, Scout, Pathway, Discover. Scout is the centrepiece: a 52px round button raised about 12px above the bar, Eucalyptus at rest and Spruce with a Sage Mist halo when selected (Alabaster icon 6.8:1 and 15.6:1), with its label in line with the other tabs. Not Amber. With AI off the Scout tab is hidden and the bar is four equal tabs (Home, Insights, Pathway, Discover); the centre slot is not replaced, because the app is complete without AI.

- Bottom nav: all labels share one baseline. The Scout circle is lifted 4px (`translateY(-4px)`) so its halo clears the label; never move the label.
- Scout nav centrepiece: inactive = Sage Mist circle, Eucalyptus icon and ring; active = Spruce fill, Alabaster icon. Never use the strong fill when inactive.
- Scout nav circle (supersedes the ring and halo): 42px, flat Sage fill with Eucalyptus icon when inactive, Spruce with Alabaster icon when active; no ring, halo or shadow; label stays on the shared line.
- Bottom nav (final, supersedes the Scout circle notes above): Scout is a standard tab in the centre slot. No circle, raise, halo or special fill. Hidden when AI is off.
- Pathway road nodes: glyphs (numbers, checks) are centred in their circles, verified by measurement (offset 0). The `.rl-node.ms` rule must keep neutralising the course milestone row styles that share the `ms` class.
- Home "Your progress" card: Terracotta wash, the documented linear 160deg token gradient (start #EAD3C7 to the card surface by 75%) with 3% paper grain (`.hmc.fp`). Next up remains the only inverse card.

- Colour ramps (renamed 2026-11-28): navy is spruce, green is amber, cerulean is eucalyptus, orange is ember, teal is lagoon (e.g. `--spruce-900`, `--category-eucalyptus-surface`). Blue, yellow, red, purple and neutral keep their names. The app and ds-casestudy/ use the same names. Archive: _archive/src-2026-11-28-pre-ramp-rename.

## Press feedback (2026-11-29)
Every button scales to 0.98 while pressed (`--press-scale`, 100ms). Pointer devices also get a hover overlay. Buttons (`.btn`) add a subtle click ripple: a soft circle in the label color spreads from the tap point over 450ms at 16% opacity. It runs on pointer and touch, not on disabled buttons, and is off under reduced motion (the scale also stops). Hover and pressed overlays keep label text above 4.5:1.


## Home, paper direction (2026-12-02)
States superseded by "Home and Kitt (2026-12-04)"; the layers and contrast notes still apply.
Layers, top to bottom: flat Spruce zone (#0E2229), crumple texture (assets/paper/spruce-texture.webp, screen blend, so it only lightens Spruce), Vecteezy twig (twig-light.svg, about 16%, rotated 315deg, bleeding off the top and right), content, then the torn edge image (home-edge.webp; top rows exactly Spruce, bottom rows exactly Alabaster #FAF9F6), then an Alabaster page. Decorative layers are pseudo-elements or aria-hidden and carry no meaning.
States: 1 check-in (greeting, Kitt's question, three reply chips, composer, then Next up with the Spruce Continue and the scores); 2 after reply (Kitt's answer stays at the top, Next up moves into the zone with the Amber Continue, composer under it, scores below); 3 back after weeks (two chips and the composer, Next up as "Or pick up where you left off", "Your scores are as you left them", no streak or day count); 4 AI off (greeting, Next up with the Amber Continue, scores, no Kitt, no composer, four tabs). A new learner sees a welcome and "Your scores will show up after your first check-in."
Scores: overall is the rounded mean of the seven factor scores (sample data), with Restraint, Perspective and Composure bars and the line "Resilience. Estimate, based on your last check and your practice."
Kept notes, Reflection, Credits: see CLAUDE.md. Fold-and-keep timeline: sheet folds in thirds (0 to 1.4 s), slides into the envelope (1.5 to 3 s), flap and seal (3 to 4 s), Kept text at 4.1 s. Reduced motion: no fold, 200 ms crossfade.
Measured contrast (headless Chromium pixel sampling, behind the brightest pixel under each text box): Alabaster text on the textured Spruce zone 13.9 to 14.0:1 (flat Alabaster on Spruce is 15.6:1); Spruce on Amber 7.6:1; Spruce on Alabaster 15.6:1; muted #4B5F63 on Alabaster 6.4:1; Eucalyptus on Alabaster 6.8:1; Spruce on the paper sheet 16.0:1.

## Starting point check (2026-12-02)
Welcome (Kitt, Amber Start, privacy line, Skip for now), seven question screens (progress segments, statement, "How true is this for you?", five radio rows of 56 px or more, one tap moves on, Back), result (overall mean as an Estimate, strongest area, a good place to start, "See my first step"). Reduced motion: no slide, 200 ms fade. Measured contrast (headless Chromium): Alabaster on the textured Spruce zones 14.1 to 14.2:1; Alabaster on the Eucalyptus strip 6.85:1; progress track #9FBAB2 on Eucalyptus 3.4:1 (computed).
Wash card texture contrast: no text sits on a wash in Discover (titles are on the paper body). The darkest measured wash pixel (slate, saturated corner) is 120,143,156, which is 4.9:1 for Spruce; terracotta and blush were not measured.


## Microinteractions (2026-12-02, hero flow)
Six moments, from the audit "Fieldcraft: microinteraction audit". All use `--dur-*`, `--ease-*` and `--stagger`, so reduced motion shortens them; each also has its own `prefers-reduced-motion` rule where the time is literal. No libraries, no loops, nothing blocks a task.
1. Starting point check: the statement strip drops in (500 ms, 1 degree tilt) and lifts away on answer (300 ms). The answered row fills Sage Mist and a check draws inside its circle (200 and 300 ms). The next question follows after 450 ms; a second tap in that time replaces the answer. The progress dots stretch the current one (300 ms). Reduced motion: 200 ms crossfade, no draw, no pause.
2. Result: a new "Your seven areas" list (not in the mockup, added so the bars exist) grows each bar from zero, 80 ms apart, 800 ms each. Numbers are in place from the start.
3. Home, after a reply: the follow-up leaves (300 ms), Kitt's answer and Next up come in, Continue last. Reduced motion: 200 ms crossfade, no leave.
4. Home scores: once per session, when the score block is scrolled into view, the Restraint bar grows over 1.1 s after 400 ms, its number ticks (53 to 55), then the one-line reason fades in. The overall number does not tick because it does not change in this sample. Reduced motion: final state at once.
5. Fold and keep: 2.4 s the first time (the audit's pick), 1.2 s after, a tap anywhere skips to the sealed state. Reduced motion unchanged (200 ms crossfade).
6. Pathway step done: kept. The pin bob and ripple now run three times and stop (they looped), and the burst is smaller and fainter (0.6 opacity, scale to 1.8).
Left out per the audit: confetti, typewriter text, streak effects, shared-element moves. Checked only in headless Chromium, not on a device.

## Scores placement (2026-12-02)
- Scores live on Insights, not Home (2026-12-02, Valmé, from the coaching research; archive: _archive/src-2026-12-02-pre-paper-screens, taken before the paper screens stage). This replaces the earlier rule that scores live only on Home. Home keeps Kitt's follow-up, Next up and one plain line after a session ("Your last session moved Perspective +1"; no chip, tick, Why link, Resilience number or Estimate line). Insights shows the Resilience number with its Estimate line, the +1 chip, a tick for the earlier position, the reason line and a Why? link to the "Why this moved" sheet. The score-change microinteraction now plays on Insights. Rule: no single award above +1, at most +2 per area per week. Overall number returns to Home only after a reassessment (state not built). Debrief says "This session moved Perspective +1". Headless check not run: Playwright and a local server were unavailable, so this is built but not viewed.

- Onboarding (2026-12-02, Valmé): the starting point check is required before a new learner first reaches Home (welcome, seven questions, result, then Home). No skip link and no Settings prompt to take it for the first time. The Settings row is now "Your starting point", a view of the last result with a way to check again when due. ?user=new and the New learner preset open the check first; ?assess=1 stays as a demo shortcut. Not viewed in a browser yet.

## Paper screens (2026-12-02)
Mockups: docs/mockups/paper-direction and paper-direction-2. Styles: src/css/paper.css.
- Zone rule: Spruce zone and torn edge only on one-priority screens (Home, Pathway, Insights, starting point check). Everything else is light.
- Pathway (replaces "Pathway" rail above): zone (eyebrow, name with switch, "Part N of 7 · done, to go"), done parts as lines on a dotted trail, current part as a ruled cream sheet with its steps, one Spruce Continue, later parts as one line plus "+N parts". Nothing locks. A finished step shows the toast "Step done. X is next."; finishing a part opens the Part done sheet. Sample: Part 3 at 3 of 5, 14 of 28 steps.
- Insights: zone with Resilience, Estimate pill, reason line, Why? link ("Why these moved" folded-paper sheet: what counted, why only a little, what brings it down). Seven areas as 6px tracks; mark = last check, filled stretch = practice since; "+1 new" chip on the area that moved, listed first. Personality type, list or card view and quarter milestones stay below.
- Rehearse: Back, scene title, Finish; taped scene note at the top of the chat; character bubbles on cream paper labeled "(played by Kitt)"; own replies Spruce; hints on Sage Mist with the Kitt orb. Debrief: ruled page (What worked, Try next time, Take into the real one), score line, Back to your pathway, Write a short reflection, Run it again.
- Kitt chat: cream bubbles with a "Kitt" label, Spruce replies, offers "Practice it with me" and "Help me write the opener", chats as paper slips with delete.
- Walkthrough (AI off): pick a reply or write your own, then what Dana might say, a "Listen for" note and private, deletable notes. Prototype keeps notes in memory only; the short tag "Private to you." now sits with the employer-visibility sentence; no on-device claim is made.
- Failure states: specified in docs/mockups/paper-direction-2/ai-off-and-states.html, not built.
- Motion: current step ring pulses three times; finished check pops; Insights score change unchanged in timing. Reduced motion: no tilt on the sheet, no pulse, 200 ms fade for the pop, final score state at once.
- Contrast (headless Chromium, text hidden, worst pixel under each text box): Home zone 14.2:1 lowest; Pathway zone 9.8:1; Pathway sheet and trail 5.3:1; Insights zone 10.0:1; Insights page 6.1:1; folded Why sheet 6.4:1; chats list 6.6:1; Set the scene 6.1:1; Rehearse chat 6.4:1; Debrief 5.8:1; Walkthrough 6.3:1 (disabled button 4.1:1, exempt). Kitt chat bubbles 15.6:1 and 16:1; one 1:1 reading came from a bubble scrolled partly under the chat title row. Not measured on a device.


## Discover, paper look (2026-12-03)
Discover keeps the light top (no spruce zone: it has no single priority). The Rehearse card is the one heavy element: a Spruce sheet with a torn lower edge over a cream lip, faint paper grain, Amber Start. Standard cards are cream paper (#FFFCF5) with the shared paper shadow and 6% grain; the photo-wash tops keep their crumple texture. With AI off, the Rehearse card is replaced in the same position by a cream Walkthrough row (eyebrow, title, one plain line, Start) that opens the Walkthrough; it no longer falls back to a Skill. Title on its own row with a 24px gap above search is unchanged. Contrast: Spruce on cream 16.0:1; secondary #4A4F52 on cream 8.1:1; Eucalyptus on cream 6.9:1; #4B5F63 on cream 6.6:1. Reduced motion: no motion was added. Styles: src/css/paper.css. Reference: docs/mockups/paper-direction/2-discover.html (option A).

## UX audit fixes (2026-12-04)
- Superseded the same day by "Privacy sheet (final)" under "Home and Kitt".
- Privacy wording (Valmé): the employer can't see conversations, reflections or answers to check-ins; they only see combined scores for groups of 7 or more. One sentence, shown only in the shared "How your privacy works" sheet: "Your employer can't see your conversations, reflections, or your answers to check-ins. They only see combined scores for groups of 7 or more people." In context (Kept notes, its empty state, Reflection, the Kept confirmation, the Walkthrough notes, the starting point check result, and under the Kitt and Rehearse composers) only the short tag "Private to you." shows, with a "What does this mean?" link (44px tap area) that opens that one sheet. "Only you can see" and "Saved on this device" are removed. The privacy sheet's "Fieldcraft may review some conversations" row is removed until Valmé decides on it.
- Home, Insights, Pathway and the check use an Alabaster 2px focus ring (offset 2px, about 14:1) on Spruce zones; the Home composer gets a double ring.
- Rehearse: "A former peer" is the first persona and the default (Dana). The scene brief and debrief use Dana.
- Discover search (built 2026-12-04; archive: _archive/src-2026-12-04-pre-discover-search): a real "Search Discover" field above the tabs, with the filter button beside it on Browse and Saved. It filters the whole catalog (titles, descriptions, topics, tags such as Read, Watch, Listen, Audio) as you type, from two letters; the word still being typed matches by its start, and related words count ("overwhelmed" finds stress content). While a search is on, the tabs and shelves step aside and results take their place; the clear button (or Escape) brings them back. Same with AI on or off, and it never goes to Kitt. Empty state: "No results for “x”", "Check the spelling, or try a different word, like stress, feedback or focus.", Browse everything, and with AI on also Ask Kitt instead. Accessibility: label "Search Discover", role="search", visible two-ring focus, count announced through a polite live region half a second after typing stops. Field edge 4.1:1, placeholder 6.6:1, text 16:1.
- Screen readers: Kitt thread and Rehearse thread are role=log, aria-live polite; the toast is role=status; sheets have aria-modal. Not yet built: moving focus into a sheet on open and back on close.

## Home and Kitt (2026-12-04)
Supersedes "Bottom nav (2026-11-28)", the Home states in "Home, paper direction", the rule that Home carries the Spruce Continue under a check-in, and Kitt chat as its own tab. Mockups: docs/mockups/home-checkin-flow (its Option A with a Kitt tab is superseded) and the private "Torn Edge Motion" page. Code: src/js/kit.js and src/css/kit.css.

**Rule:** green (Spruce) is Kitt or the app's check-in. Alabaster is Sam's own work. The torn edge never changes shape; it moves with its sheet. Motion is 360ms, cubic-bezier(.2,.8,.2,1); reduced motion is a 120ms fade.

**Tabs:** four, with AI on or off: Home, Pathway, Insights, Discover (order changed 2026-12-05). There is no Kitt tab.

**Home states**
- Rest: Kitt dot and name, "You had the feedback conversation with Dana. How did it go?", two answer pills, the shared composer ("Reply to Kitt"), "Skip for now"; Next up below the edge with the one-line session note.
- Chat: after Sam replies, the sheet slides down to nearly full height and Next up shrinks to a one-row strip. Kitt offers "Talk it through / Later". "Talk it through" leads to a "Kitt suggests · Reflection" card, and the strip is hidden while that card is up so there are never two next steps.
- Band: after skip or save the sheet is a short band with the greeting. Skip shows "No problem. Tell me whenever you would like to come back to it." and "Skipped. Undo" for 8 seconds (longer while focused or hovered). Afterward "Talk to Kitt" brings the sheet back.
- Away: opening Next up leaves a thin band ("Kitt · pick up the chat") and the step on Alabaster. The step itself is a placeholder in this prototype.
- A skipped check-in leaves two prompts above the composer: "Pick up the Dana check-in" and "Plan my next conversation".
- Return: "Pick up" or "Start new". Kitt starts a conversation only on Home.

**Ask Kitt (Pathway, Discover, Insights, and the foot of the debrief):** a light strip above the tab bar (Alabaster, level torn top edge, soft shadow, 48px Sage Mist composer with a Eucalyptus border) that rises into a Spruce bottom sheet (top at 127px, about 85%). Changed 2026-12-05 from a Spruce strip (Valmé picked option C2). The paper crossfades to Spruce as it opens and the tear keeps its shape. Top row: "Back to [place]", chats, new chat. Closes by Back, tapping the peek above it, swiping down, or Escape; focus returns to the strip (or the debrief button). The page behind is inert. Opening focuses Back, not the field, so the keyboard does not cover the chat. The strip is not shown on Home, Rehearse, Reflection, the starting point check, Settings, Kept notes or articles, and steps aside while another field has the keyboard. Home and the sheet share one conversation.

**AI off:** no Kitt and no strip. Home shows the app's own check-in (leaf, "Check-in"), the same question, "Write a note instead", then "What is one thing you said that you would say again?" with "Save to Kept notes", a "Private to you" tag and "What does this mean?". A new learner with AI off has nothing to check in about and sees the welcome band.

**Privacy sheet (final, 2026-12-04, Valmé):** there is one privacy sheet, "Private to you", with rows: "Your employer cannot see your conversations, notes, reflections or check-in answers." / "They only see combined Resilience scores, overall and for the seven areas, for groups of 7 or more people." / "Details that could identify you are removed before your messages reach Kitt." (hidden with AI off) / "You can delete your conversations and notes at any time." Then Got it, with Privacy policy under it. Regular weight. Every "What does this mean?" link and "How your privacy works" in Settings open it, and focus returns to the link. This replaces the separate check-in sheet and the earlier shared sheet. The prototype holds notes in memory, so the claims must be matched by real storage and reporting before it ships. Open: Pathway notes say employers see totals for required training; confirm that fits "only see combined Resilience scores".

**Contrast (computed against the zone and a lighter texture sample):** Alabaster text 13.2:1 or better; muted text 9.1:1; placeholder on white 6.7:1; Next up eyebrow 6.4:1; outline pills 7.3:1; tag outline 5.1:1; grab handle 4.5:1.

**Specified, not built:** the before-conversation "Ready / Nervous" check-in, the offer after "Nervous", the five-step Walkthrough, the AI-off "nothing left" state, and Kitt raising a skipped item later.

On Pathway the spacing is a little tighter above the Ask Kitt strip so Continue clears it at 390x844; smaller phones scroll to it on arrival.

## Shared styles (2026-12-04)
Shared markup (composer, trust line, privacy line) is in js/ui.js; scripts are split by screen. Text links with a 44px tap area use .tlink. The Home sheet uses assets/paper/home-edge-cut.webp. The Ask Kitt strip and sheet use assets/paper/strip-edge.webp, a leveled version of the same tear, flipped (2026-12-05). Bottom nav (2026-12-05): solid Alabaster, a faint 1px top line (--nav-line #CFD3D0), and a 32 by 3px active indicator centered on that line.
Repeated color values in components.css, paper.css and kit.css now use variables (--ink-soft, --on-zone-muted, --on-zone-soft, --paper-line, --zone-spruce, plus existing tokens). The Spruce paper texture and the small uppercase eyebrow each have one rule. Add new users to those rules; do not copy the declarations.

## Pathway, one road (2026-12-05)
Replaces the ruled-sheet Pathway under "Paper screens" and the earlier rail. Valmé asked to keep the trail and the paper direction and approved this from docs/mockups/pathway-round3/pathway-new.png.
- Header: Spruce zone with the top bar, the pathway name (28px; 22px for names over 30 characters) as the switch control, and one line: "Part 3 of 7 · 14 of 28 steps done". No eyebrow. The torn edge is unchanged.
- One road in one 32px column runs through every stop to Finish (fern). Travelled stretches are solid Eucalyptus, what is ahead is dotted (--road-ahead #7D8B88, 3.4:1 on Alabaster).
- Finished parts: 26px check stop and the title in muted serif. Finished steps: 14px filled stop and a muted title, no time. Coming steps: ring, title, format and time.
- Current part: eyebrow and title on the page. Only the current step is on paper (cream, slight tilt, grain): the pin's tip is on the road beside it; title, format and time, progress bar if started, then Continue (Start on a fresh pathway).
- The first later part shows; the others fold into "N more parts, Show". Any part row opens its steps on the same road. Nothing locks.
- Motion is unchanged: pin drop and ripple on arrival, road draws, pin hops when a step is finished; all off with reduced motion.
- With very long names the page scrolls on arrival so Continue clears the Ask Kitt strip, which moves part of the header out of view.
- Every row is at least 44px.

### Pathway spacing and road (2026-12-05, later the same day)
- More space around parts, the current part and the paper note; page margins 24px to line up with the header.
- The road is straight between the stops of one part (a part row and its steps count as one part) and makes one soft S between parts.
- Fit: if Continue would not clear the Ask Kitt strip (or the nav with AI off), the current part's finished steps fold into one "3 steps done, Show" row; if that is not enough the spacing closes up; only very long names still scroll. At 390x844 with small safe areas nothing folds; in the phone frame with iPhone safe areas the finished steps fold.

## Top bar across tabs (2026-12-05)
The mark and avatar are at the same position on Home, Pathway, Insights and Discover. Tab to tab, the view swaps at once and only the content under the bar fades in (200ms, none with reduced motion); the dark tabs open scrolled to the top. Color still differs: Home, Pathway and Insights are Spruce, Discover is light. Sheets and sub-screens keep their earlier transitions.

### Current part number (2026-12-05)
The current part is a numbered stop on the road (26px, Eucalyptus ring) beside its title. The "Part 3 · 3 of 5 done" line above the title is removed; screen readers still hear "Part 3, 3 of 5 done". This replaces the eyebrow described above.

## First-run intro (2026-12-05)
Runs before the starting point statements, in the check's own view. Code: src/js/intro.js, src/css/intro.css. Archives: _archive/src-2026-12-05-pre-intro (before the first build), _archive/src-2026-12-05-pre-intro-motion (the first build, before this revision). Shots: docs/images/intro-2026-12-05/.

**Direction of travel (Valmé, same day):** one move from Spruce to paper. The first version alternated Spruce and Alabaster screens and read as jarring. The welcome is all Spruce; a torn Alabaster page slides up and stays, with a strip of Spruce above the tear, for every page after it.

**Welcome:** mark, "Welcome, Sam.", "Fieldcraft helps you build confidence for the moments that matter, one small step at a time." (the same for every role, so it never implies a leadership path; chosen with Valmé 2026-12-06 after dropping "craft", which read as vague or technical), "A short intro, then a few questions to find where to start." (was "A quick look around, then seven questions. About three minutes."), Amber "Get started", "Skip intro".

**Meet Kitt (center stage, Valmé, same day):** the first version gave Kitt one small line. Now the page rises only partway and Kitt holds the Spruce above it: a large amber orb with two rings, "Meet Kitt", "Your AI companion for the conversations on your mind.", and an example offer ("Got a tough conversation coming up? We can practice it first.", hidden on screens 640px tall or less). The paper holds three one-line items (Talk through what happened, Practice a hard conversation, Carry momentum between sessions) and "Kitt is AI, not a therapist. In crisis, call or text 988." The page must not scroll (Valmé): measured with no overflow and the crisis line visible from 320x568 to 430x932, including 375x553. On Next the page climbs to just under the top row. The orb is the page's one Amber element. Archive: _archive/src-2026-12-05-pre-intro-kit-stage.

**Top row:** Back, Skip intro and progress sit on Spruce above the tear on every page, and do not move.

**Pages:** 1 Meet Kitt (above). 2 Private to you (rows copied from the one privacy sheet when it renders, so wording cannot differ; Privacy policy). 3 Your starting point (seven statements, the seven area names, "You can take it again later.", Start). Then the seven statements, the result ("Your scores live on Insights.") and Home.

**AI off:** the organization controls it (Valmé). The learner is not offered a choice and Settings has no Kitt switch. With AI off there is no Kitt page, no mention of Kitt and no Kitt privacy row; progress has two steps.

**Skip and back:** "Skip intro" (welcome and Kitt page) goes to the privacy page, never past it. Back works on every page; from the first statement it returns to the starting point page; from the Kitt page (or privacy, with AI off) it returns to the welcome. The check stays required.

**Motion, once each, no loops:** welcome: the twig swings in (1.6s) and the lines rise in turn (620ms, 180 to 620ms delays). Welcome to first page: the torn page slides up (720ms, cubic-bezier(.2,.8,.2,1)) while the welcome drifts up and fades; back reverses it. Between pages: contents arrive from the side of travel, 60 to 80ms apart; the progress segment stretches; the Kitt orb grows in and sends out two rings, its name, line and example rise in turn; the lock pops; the area names appear one by one. Into the first statement and into the result, the zone drops in from above. Reduced motion: no movement, 200ms fade.

**First run:** opens from ?user=new, ?intro=1, the New learner preset, the "First-run intro" jump and Settings, "See the intro again". ?assess=1 and Settings, "Your starting point", still open the check alone with its original welcome. A new learner starts at Part 1 of the pathway.

**Accessibility:** progress reads "Step N of M"; focus moves to the heading on each change; the hidden layer is inert; no button measured under 44px; lowest measured text contrast 6.1:1; light progress track #7C918C about 3.2:1 (computed). No page scrolls at 640px tall or more (390 and 375 wide checked); on shorter screens the privacy page scrolls, because its wording is fixed. Screens 700px tall or less drop the lock icon on the privacy page.

Checked only in headless Chromium, not on a device or with a screen reader.

**Specified, not built:** resuming after leaving midway, saving the result into the sample scores, a notification permission step.

## Slimmer Ask Kitt strip (2026-12-05)
Replaces the earlier strip sizes. The closed strip is 64px tall (was 80px). The pill is 40px tall (was 48px) with a 48px tap area, sits on the 24px page gutter, and has a 1px Eucalyptus edge (6.8:1 on Alabaster) on Sage Mist; Spruce label 14:1; Kitt dot 16px. Same pill on the debrief. Drag and tap behavior unchanged.

## Pathway, second pass (2026-12-05)
Replaces the header, folding, road shape and current-step styling in "Pathway, one road".
- **Header:** name 19px (was 28px), then one segment per part (Sage Mist filled, 14:1 on Spruce and 3.9:1 against the empty track; track 3.6:1 on Spruce) and "Part N of M". Step count stays in the screen reader text. Finished: "All parts done".
- **Trail:** one continuous sway over the whole pathway, about 13px either side of center, sampled for every stretch, so stops close together read as nearly straight and longer gaps show the curve. Redrawn when anything folds or opens.
- **Folded rows:** "Show N finished parts", "Show N finished steps" (both toggle to "Hide"), "Show N more parts". Each is one 48px row with a chevron after the words. Shown folded on arrival, when there are two or more.
- **Current part:** 30px filled number, 20px serif title, one line: Perspective "Understand how others see it before you respond." Composure "Stay steady when a conversation gets tense." Root-cause thinking "Find what is really causing a problem." Self-belief "Say yes to work that stretches you." Restraint "Take a moment, then reply calmly." Outlook "Focus on what you can still change." Openness "Treat something new as a chance to learn." (Draft copy, awaiting Valmé.)
- **Current step card:** white, wash top, "Up next · type · time", 22px serif title, one line (Practice "Try it with Kitt before the real one." or with AI off "Walk through it before the real one."; Check-in "A few quick questions on this part."; Skills use their catalog description when they have one), Continue or Start. The line is dropped when spacing tightens.
- **Fit:** checked at 390x844, 375x667, the framed desktop view, very long names, new learner, finished, AI off and reduced motion in headless Chromium only.

## Pathway sway restored (2026-12-05)
Replaces the "Trail" line above and the straight-within-a-part rule. The road uses the pre-paper rail's wave: 12px either side, about 290px from one swing to the next, through every stop. The road's color and weight are unchanged.

## Pathway road and type (2026-12-05)
Replaces the road weight and the part title styles in the second pass. Road: 16px white edge, 7px Eucalyptus travelled line, 3.5px dotted road ahead; stops grew to match (14 to 18px, 30px current part) with a 3px white ring. Type: serif only for the wordmark, pathway name and current step title. Current part title 19px bold sans, other parts and Finish 15.5px semibold sans, org rows 16px sans. Other screens are unchanged.

## Focus picks and pathway offer (2026-12-05 mocked, built 2026-12-06)
Mockups: docs/mockups/intake/ (made by make-mockups.js, which injects drafts into the built prototype; src is unchanged).
Decided (Valmé): the direction works when the org assigned a pathway before onboarding; assignment after onboarding must be designed too; the employer cannot see focus picks; pathway names are to be reworked (an organization's program name need not be the name shown).
Proposed, awaiting review: focus picks (up to three) between Private to you and the statements; after the result, one suggested pathway and one other, or the org's pathway first with an optional second; assigned later: a one-row "New from your org" notice on Home that opens the switch sheet, never switching on the learner's behalf, with a one-time tip about tapping the pathway name. Privacy sheet row would read "Your employer cannot see your conversations, notes, reflections, check-in answers or focus areas."
Name ideas: Leading your team (for Lead with clarity), Keeping your footing (for Steady under pressure), Hard conversations, Handing off well, When plans change, Getting heard. Only the two existing pathways have content.

## Pathway stops and step card (2026-12-05)
- **Stops:** finished = Sage Mist fill, Eucalyptus ring and check (6.1:1); current part = solid Eucalyptus number; upcoming = grey ring. Replaces solid finished stops.
- **From your org:** the shelf below the pathway is removed for now. Required courses outside the pathway are reached through Discover. The Pathway tab badge counts only org steps on the pathway.
- **Current step card:** 16px padding and radius, a wash that fades down the whole card, "Up next · type · time", 19px serif title, one line, 44px Continue; lighter shadow. The pin tip sits level with the title.

Plain-language pass (2026-12-06, Valmé): focus options are Giving feedback, Handling disagreements, Handing off work, Dealing with change, Staying calm, Speaking up. The org tag reads "From your employer" and the notice "New from your employer". Pathway name ideas to match: Leading your team, Hard conversations, Keeping your head under pressure, Handing off work, Dealing with change, Speaking up. Still mocked, not built.

### Update 2026-12-06 (UX pass)
Default Home check-in is before the talk (Ready / Nervous, offers Practice); the after-the-talk check-in is a second state. Practice steps from Next up open Set the scene directly. Home and Pathway use the same part name. See docs/CASE-STUDY-LOG.md.

Follow-up (2026-12-06, Valmé): "first team" was wrong because it may not be the learner's first, so the pathway is "Leading your first team" (Valmé chose it). Pathway intro line: "A pathway is a guided plan for building a skill, one short step at a time." Still mocked, not built.
Alternative card copy: "Covers feedback, handing off work and dealing with change."

Built (2026-12-06): src/js/focus.js and src/css/orgpath.css. Final names: Leading your first team (alternative line "Builds the habits good managers rely on.") and Keeping your head under pressure. Intro order: Meet Kitt, Private to you, Focus picks, Your starting point. The privacy sheet row now reads "Your employer cannot see your conversations, notes, reflections, check-in answers or focus areas." Focus options map to pathways in CONTENT.focus; the pathway with more matching picks is Suggested, a tie goes to the role's own. Not built: "See all pathways" (only two pathways have content), assessment-based suggestions, and the mocked "Hard conversations" placeholder pathway. Checked in headless Chromium only; AI-off flow checked at 360x640.

Welcome underline (2026-12-06): a hand-drawn Sage stroke under "one small step at a time", drawn once, still under reduced motion. Chosen over underlining "moments that matter" because the small-step promise is what makes the line feel doable.

Welcome trimmed (2026-12-06, Valmé): the line "A short intro, then a few questions to find where to start." is removed; the welcome is the greeting, the promise line and Get started. The underline draws over 1.2 s, starting 1.1 s after the text.

Welcome hierarchy (2026-12-06): promise line larger than the greeting, text above centre, sprig grows in once. Checked at 320, 360, 390 and 430 wide in headless Chromium: no horizontal overflow, underlined phrase on one line.

Intro small print (2026-12-06): moved above the Next button on Meet Kitt, Focus and Your starting point; "That is three" removed from Focus.

- 2026-12-06 (Valmé): Meet Kitt drops the example bubble and uses a larger orb; Focus header reads "What would you like to focus on?". Archive: _archive/src-2026-12-06-pre-kit-bubble. Headless Chromium only.

## Kitt's art (2026-12-06, Valmé)
Kitt is a red panda in an amber hooded cape. Valmé supplied six AI-generated images (avatar, calm, listening, thinking, encouraging, full body), cut out to transparent WebP in `src/assets/kitt/` (script `_work/kitt_cutout.py`; originals kept off-repo). Archive: _archive/src-2026-12-06-pre-kitt-art.
- Small spots (Ask Kitt strip at 24px, "Practice it with me" offers and Rehearse hints at 24 to 26px, the assessment Kitt row) use the simple avatar head, which holds up at 24px. The expression poses are busier (cape, paw) and are used from 32px up.
- Faces that follow Kitt's mood (`.k-live`: the Kitt row on Home at 34px and the face in the Ask Kitt sheet top row): Calm by default; Listening while Sam types in the Kitt composer; Thinking while the typing dots show; Encouraging for 3.2 s after a reply that starts with Good, Thanks, Nice, Well done or Great. Code: `kittMood()` at the end of js/chat.js. The swap is a 220 ms scale pop; with reduced motion it is an instant swap. The art is decorative (aria-hidden); "Kitt" is always written beside it.
- Meet Kitt page: the full-body pose replaces the orb, 150 to 230 px tall by screen height (108 px under 700 px tall), one fade-and-rise on arrival, no loop. Checked in headless Chromium at 320x568, 375x667, 390x844 and 430x932: the page does not scroll and the crisis line stays above Next. Not checked on a device.
- Remaining orbs elsewhere in the app (nudges, live cards, feature card) are not Kitt's face and were left alone.
- Leaf sprigs behind Kitt on Meet Kitt (2026-12-06, Valmé, from the character sheet's backdrop): two sprigs drawn as our own SVG (`inSprig()` in js/intro.js), Sage #8CA89E at 34% opacity, one each side of the figure, stems draw in over 1.1 s and leaves fade in one after another, once. Reduced motion: shown, no animation. Not copied from the sheet. Archive: _archive/src-2026-12-06-pre-kitt-sprigs. Checked in headless Chromium at 320, 390 and 430 wide: no scroll, crisis line visible.
- Home chat layout (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-kb-nextup): with the keyboard open the docked Next up row is hidden and the chat fills down to the torn edge; the grab handle sits 5px above the zone bottom, closer to the torn edge; the docked row is 54px (was 64) and the zone 10px taller, so there is less cream between the edge and "Next up". Checked in headless Chromium at 390x844 and 320x568.
- Meet Kitt, round 2 (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-sprigs-v2): sprigs redrawn with wider alternating leaves on a long bowed stem, tucked behind the cloak; Kitt smaller (132 to 196 px tall) with more space above, and the group (Kitt, title, line) is centered in the Spruce above the page, measured by `inFit()` in js/intro.js. Third row now reads "Carry momentum between sessions" (history icon), replacing "Skip any check-in". Still no scroll at 320x568, 390x844 and 430x932 in headless Chromium.
- Meet Kitt, round 3 (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-kitt-center): Kitt's body (head and torso, not the tail) is centered horizontally on the screen's center line, with the sprigs symmetric about that line (the picture is nudged left by 15.6% of its height because the tail widens the left side). Vertical space above and below the group is tighter. Measured at 320, 390 and 430 wide: body center equals half the screen width.
- Meet Kitt, round 4 (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-sprigs-v3): the backdrop is now six sprigs, three each side (tall outer, nearer one behind the cloak, short low one), each stem bowed outward with its tip curling back toward Kitt, like the character sheet. Code: `inSprigs()` in js/intro.js. The third row reads "Carry momentum between sessions", about Kitt keeping continuity from one session to the next. It makes no claim about what Kitt stores; keep it that way until the product decision on memory is made.
- Meet Kitt sprigs, round 5 (2026-12-06, Valmé, from the full character sheet; archive: _archive/src-2026-12-06-pre-sprigs-v4): outlined leaves in the sheet's warm grey-olive (about #5D5B50 fill at 50%, #78776A line) instead of Sage; larger, more widely spaced leaves; three sprigs each side (tall outer, a low one, a short one). Our own drawing, composed after the sheet. Rendered in headless Chromium at 320, 390 and 430 wide, still no scroll.
- Meet Kitt backdrop, round 6 (2026-12-06, Valmé): the drawn sprigs are replaced by Valmé's own AI-generated leaf backdrop (original kept off-repo), cut to transparent WebP at `src/assets/kitt/kitt-backdrop.webp` (about 119 KB, leaves in the sheet's warm grey-olive, built from the picture's brightness so the empty middle stays clear). It sits behind Kitt, 1.6 times his height wide, centered on his body, and fades in slowly once (2 s, with a small settle from 94%); reduced motion shows it still. Archive: _archive/src-2026-12-06-pre-backdrop-image. No scroll at 320x568, 390x844 and 430x932.
- Meet Kitt, round 7 (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-backdrop-shrink): backdrop shrunk from 1.6 to 1.36, then 1.16, then 0.99 (Valmé, later), times Kitt's height wide; Kitt gets a subtle shadow (a soft ground ellipse under his body, black at 34% fading out, plus a faint drop shadow of 3px, 28%). No scroll at 320x568, 390x844 and 430x932.
- Assessment statements in serif (2026-12-06, Valmé): the seven statements are Literata Display Regular 27px on a 1.32 line, Alabaster on the Eucalyptus strip (contrast unchanged, 6.85:1). Patrick Hand and its font-face are removed from the build and the Credits screen. At 320x568 the longest statement takes five lines, so the answer rows run below the fold and scroll, as they did before (the old font ran longer).

## Leaf sprig set (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-sprig-set)
Valmé supplied two AI-generated foliage sheets (grey-green on white, and on Spruce). Cut from the Spruce sheet by brightness (each piece keeps its largest connected group of strokes; script `_work/sprig_cutout.py`) into 11 transparent WebPs in `src/assets/sprigs/` (about 5 to 30 KB each, colour about #6C7967): branch-left, branch-right, fern, berry-stem, berries, grass-tall, grass-small, olive-a, olive-b, olive-c (the three olive pieces are dividers) and leaf-pair. The white sheet is kept off-repo for light-surface versions if needed.
- Applied now: the fern replaces the Vecteezy twig on the Home zone (24%, top right) and on the intro welcome; the fern also replaces the Vecteezy fern in the Kept empty state (on the sage wash) and the small Pathway mark; Credits gets an olive-a rule under its intro and now says "Kitt and the leaf and plant drawings were made with AI image tools." No Vecteezy asset ships any more, so its credit is removed.
- Proposed, not built: berry-stem or berries beside a completed step or a reflection saved note; grass-small as a base under Insights' empty state; leaf-pair beside "Good morning" on Home when AI is off; olive-b or olive-c as a section divider on Discover. Rule: decorative only, never under text, at most one per screen, 25% opacity or less on Spruce, and none on Rehearse or the assessment.
- Assessment questions on Spruce, with a slide (2026-12-06, Valmé; archive: _archive/src-2026-12-06-pre-assess-spruce): the question zone is now Spruce (#0F2129, `.az-zone.sp`, same texture as the welcome) over `edge-spruce.webp`, replacing the Eucalyptus strip and `edge-eucalyptus.webp` for questions (the Eucalyptus asset is still used by the intro). Alabaster text on Spruce is about 14:1. An answered statement slides 56px left while fading (320 ms); the next comes in from 44px to the right (`azo` and `azd` in components.css). Reduced motion: no slide, a 200 ms fade, no wait. Taps and the progress state are unchanged. Checked in headless Chromium at 390 wide.
- Assessment hint (2026-12-06, Valmé): the line under the answers shows on the first statement only and reads "Go with your first instinct. You move on as soon as you tap." (was "One tap moves you on." on all seven).

- Assessment hint (question 1 only) reworded to "Pick what feels closest. There are no wrong answers."
- Assessment options: slide out left with the statement on answer (60ms behind), and rise in with a 40ms stagger on the next statement. Reduced motion: none.
- Past chats sheet (paper pass): cream sheet, white cards with a hairline and no drop shadow, eyebrow date groups, Kitt face on the current chat, 44px close and bin, 64px rows, fern empty state ("No chats yet"). AI-off unchanged (drawer still needs S.ai).
- Skip then Talk to Kitt: one set of replies at a time. After a skip, "Pick up the Dana check-in" is the first opening reply; the separate chip row above the composer shows only when no reply set is showing and nothing has been sent, and clears when Sam sends a message.

## Side steps (built 2026-12-06, hero flow only)
- Home starts at 11 done: Next up is the read "Ask why until the problem is clear" on the page surface. Finishing it gives 12 done, 16 to go (the Pathway header shows "Part 3 of 7 · N done, M to go").
- Kitt's check-in reply (Ready or Nervous) offers a side step on a paper card: Add it, Not now, No thanks. Add it puts a quiet row under Next up (branch icon, "Side step", plain time text "Talk is tomorrow, 10:00 AM"). Start on that row swaps it into Next up and the pathway step becomes the quiet row. No Add it again after No thanks.
- Pathway: a dashed branch under the current step with the side step's name and "Side step" tag; no number, count unchanged.
- The Dana rehearsal is the side step practice: Start opens Set the scene prefilled (feedback, former peer, guarded) and editable. Finishing the rehearsal removes the side step and adds nothing to progress.
- Part 3 "Practice a hard conversation" is a fixed scenario (Find the real cause, a teammate keeps missing handoffs), no setup, not editable; opens from Home Next up or Pathway Start.
- Rules: two open side steps at most; one still open after the talk (Home "after" state) leaves quietly. Specified, not built: re-plan, employer-assigned side steps, AI-off add from Discover.
- Code: SIDE in js/home.js; offer in js/kit.js (sideOffer); setup helpers in js/rehearse.js (sideRehearse, openFixed); psSide in js/pathway.js; styles at the end of css/paper.css. Lead pathway midAt is now 11.
- Read steps open as a short read (READS in js/kit.js: four plain paragraphs, Mark as done, no fields). Cause of the earlier look: the step page was a placeholder with three ruled lines. Only "Ask why until the problem is clear" has written content so far; other steps keep the one-line placeholder.
- Kitt scripts (2026-12-06): replies now say what to do or why, with one concrete example or next move. Why this step is built per step (WHY and whyStep in js/kit.js, fallback uses the part goal). Rewrote: opener help, not-sure, debrief and Insights replies, seven areas, Ready, Nervous and after-the-talk replies. Voice: plain, one idea per reply, a question at the end, a light touch of warmth.
- Sheets: tapping the grab handle closes any bottom sheet (all eight), same result as the scrim. The handle is a 96 by 44 button with aria-label Close and a visible focus ring. The Home check-in sheet and the Ask Kitt sheet already worked this way.
- Home: collapsing the check-in chat brings back the whole Home view (Next up on the surface, side steps, the moved line) under the "Kitt · pick up the chat" handle. Start on a Read step opens the Short Read reader with the step text and a Mark as done button (openStepRead in js/article.js); Back returns to Home. Steps with no written text keep the stub page.

- Home, simplified (2026-12-06, Valmé): one stable Home. The Spruce zone holds one Kitt check-in topic at a time (Dana check-in, or the Insights update "Your last session moved Perspective up by 1" with See Insights / Got it). Pills and the composer open the Ask Kitt sheet (same sheet as other tabs; Back, handle, scrim and drag close it). Nothing happens on Home while the sheet is open; on close Home updates: answered or skipped shows one check-mark line ("Thanks for checking in.") with Next up moved into the zone (Amber Continue), and the Ask Kitt strip appears. The strip is not on Home before the check-in is resolved (composer is the only way in). No Insights row, no progress bar on Home (pathway count lives on Pathway). Side step row sits under the edge. Chat no longer lives inside the Home zone (old 'chat' state is unused).


## Content
All content in the prototype (titles, descriptions, the Short Read article, activity, breathing and meditation items, chat history topics, pathway names) is original to Fieldcraft and written for a first-time people leader. It lives in src/js/content.js, with chat history in src/js/data.js and the article in src/index.src.html.
- Rehearse offer in Kitt's chat (2026-12-06, Valmé): the Dana offer is a Rehearse card ("Kitt suggests · Rehearse", "Practice the talk with Dana", "15 min · Kitt plays Dana") with Start practice (opens Rehearse with the Dana scenario filled in), Save for later (becomes the side step row under Next up) and No thanks. No "Side step" label or explanation on the card; a side step is only what a saved offer becomes.
- Home check-in, round 2 (2026-12-06, Valmé): the Spruce zone is about 65% of the Home page (top: Kitt, one line of context, the question in Literata Display; bottom: answer pills, composer, Skip). Opening reads "Hi Sam. Your 1:1 with Dana is tomorrow. How are you feeling about it?" (after the talk: "Your 1:1 with Dana was today. How did it go?"). Tapping the composer opens the Ask Kitt sheet at once with the keyboard up. Skip shows Undo for 8 seconds, then a "Resume check-in" link; Resume opens the sheet with the question and reply chips, and closing it unanswered brings the offer back. "Pick up the Dana check-in" offers the reply chips again. The Ask Kitt strip appears on Home once the check-in is answered or skipped. After the check-in: a small check-mark line, Next up in the zone, then the side step row or one "If you have 5 minutes" short step, with a faint fern. The Dana offer in chat is a Rehearse card (Start practice / Save for later / No thanks). Kitt's replies in the sheet sit on the surface with no bubble; the avatar stays calm and the typing indicator cycles Kitt's expressions (Thinking, Listening). The device frame outline matches the bezel and a thin dark ring covers the screen's anti-aliased edge.

- Intro shortened (2026-12-07, Valmé): Welcome, then Meet Kitt (privacy line and "What does this mean?" link merged in; no AI: the Private to you page), then Focus, then the seven statements. The "Your starting point" factor-list page is cut (first statement carries "Seven short questions, about two minutes"; the seven areas show on the results). Results then Pathway offer unchanged. About 11 screens, down from 14.

- Results page (2026-12-07, Valmé): the seven area scores can be a radar (default) or bars, with a Bars/Radar toggle. Radar is an SVG on a 0 to 100 scale with aria-label listing every score. Intro now: Welcome, Meet Kitt (with privacy), Focus, statements; Ask Kitt sheet top bar has no avatar; reply pills right-aligned.

- Results page rework (2026-12-07, Valmé): spruce zone reads "Your Resilience score", big number with a small Estimate pill, one line "Your starting point, based on seven answers. Not a validated test."; radar (default, first toggle) comes first with the start-here area marked in amber, then Strongest and A good place to start, then the button; the private line was removed from this page.

- Results (2026-12-07, Valmé): Estimate pill removed, the starting-point line is smaller; a "Putting your starting point together." screen with Kitt (thinking/listening faces, dots) shows about 2.6 s between the last statement and the results (no AI: the logo mark instead; not shown when reopening results from Settings).

- Results top (2026-12-07, Valmé): score and personality type side by side in the Spruce zone (number with "Resilience score" label, divider, type icon + "Today you are" + type name, one-line description). The type comes from the highest area: Perspective to Harbor, Openness and Outlook to Trailblazer, Root-cause thinking to Navigator, Self-belief to Lighthouse, Composure and Restraint to Anchor; it is saved as the Insights type right after the intro (invented mapping, labeled as such in the case study).

- Results polish (2026-12-07, Valmé): bigger radar with 13.5px labels; strongest area ringed in Eucalyptus and start-here in amber, with matching key dots on the two cards; band word under the score (Just starting under 45, Building 45 to 59, Steady 60 to 74, Strong 75 and up); "Why this type?" link explains the type comes from the strongest area; score counts up on arrival; intro button reads "Choose your pathway". The pathway offer is based on focus picks, so no "your pathway starts here" line.

- Results (2026-12-07): the score band word was removed (not designed); the count-up keeps its width (final number laid out invisibly), runs 1.5 s ease-out, and the radar draws in after it.

- Six situation areas (2026-12-07, Valmé): the seven trait-style factors are replaced for everything Sam sees by six situations that match the Focus picks: Giving feedback, Handling disagreements, Handing off work, Dealing with change, Staying calm, Speaking up. The check is six statements (our own wording), the radar is a hexagon, Insights lists the six with sample scores, and the type comes from the highest area (Harbor: feedback and disagreements; Lighthouse: handing off work; Navigator: change; Anchor: staying calm; Trailblazer: speaking up). Pathway parts and content tags keep their seven skill names internally; AREA_F in js/data.js maps each area to the skills that feed it. Reason: the old seven closely matched a published resilience model, and a coach starts from the situation the client brings. Pathway parts and content tags still need a later remap. Archive: _archive/src-2026-12-07-pre-six-areas.

- Insights polish (2026-12-07, Valmé): top reads "Resilience score" with 61 /100 (no Estimate pill), and a tappable "Today you are" type row in the Spruce zone (the old type card is gone). Areas default to a radar with a dashed outline of the first check, strongest ringed and the area to work on in amber; toggle is Radar | List (card grid removed). Area sheet shows a then-and-now bar and a "Practice this with Kitt" action for AI users. Results: more space above the bars view.

- Area sheet (2026-12-07, Valmé): hand-picked "Build it" items per area (AREA_PICKS in js/data.js; Handing off work has only one fitting item so far, a content gap), a Strongest / A good place to start chip, a labeled then-and-now bar, a "What you told us" block with the check statement and the answer, rewritten two-sentence why-it-matters copy, a smaller title, and "Practice this with Kitt" opens the setup with a scene, person and difficulty chosen for the area (AREA_PRACTICE).

- Settings no longer lists "Your starting point" (the check is a required part of onboarding). Kept notes now open: tapping a note shows the folded-paper sheet read-only (date, title, the three answers) with a two-step "Delete this note"; new kept notes store their answers (2026-12-07, Valmé).
- 2026-12-07 Cards: catalog cards (Discover skill and quick-start cards, design-system "Washed card") now show the cover as an inset rounded rectangle: 12px padding around it, 16px cover radius, 24px card radius on a white card with a hairline border and soft shadow, text below. Wash and grain unchanged.
- 2026-12-07 React port: `react/` holds a typed React and TypeScript port of the whole prototype (Home and all variants, Kitt chat and sheet with drag and past chats, Pathway with pin hop, Insights, Discover, Settings, Kept notes, reflection fold, Credits, Rehearse and debrief, Walkthrough, Short Reads reader, intro, Focus, statements, results and pathway offer), reusing the prototype's CSS. It is a second build; the plain build stays the main one until a real-phone pass. Not ported: employer-assigned pathway states, the demo panel, retake of the check from Settings. See react/README.md.

## Intro cut to seven screens (2026-12-07, Valmé)
The separate Welcome screen and its "Get started" tap are gone. The intro now opens on Kitt's page, which rises once on opening: Kitt, "Hi Sam, I'm Kitt.", one line of welcome, then on the paper "About two minutes to your starting point" with the three steps ahead (pick a focus, answer six short statements, see your starting point and first pathway) and the private-to-you line. With AI off the same page opens on "Welcome, Sam." and the Fieldcraft line, with no Kitt and no mention of Kitt. The separate "Private to you" page for AI off is removed (one line on the first page instead). Back is hidden on the first page. The six statements now come three to a page as a 1 to 5 scale ("Never true" to "Always true", the chosen label shows under the row), so all six areas are still scored and the baseline stays honest. Flow: first page, Focus, two statement pages, gathering, results, pathway offer (seven screens, down from twelve). Code: js/intro.js (inFirst), js/assess.js (AZP, az-rate, az-next), css/intro.css; React: src/screens/Flow.tsx. Superseded by this: the Welcome and Skip intro lines above, and the one-statement-per-screen flow.

### Intro polish (2026-12-07, later, Valmé, after a first-time-user read)
First page: Kitt says what Fieldcraft is for ("Fieldcraft helps you prepare for the conversations that matter. I'm here to think them through with you and let you practice."); the paper says "You're about two minutes from your starting point" with plain steps (pick a focus, rate six short statements, get a picture of where you are and a plan to begin); the button reads "Let's start". The progress dots are gone from the intro pages (the statement pages keep "1 of 2"). Focus says what picking does ("They help suggest where to start") and the repeated "Next, six statements" line is removed. Statement page 1 brings back "There are no wrong answers"; the Never true / Always true labels are larger. The gathering pause is 1.6 s (was 2.6 s). Results: "Based on your answers. It moves as you practice." under the score, and "You picked X and Y. They help suggest your pathway next." above the button. Pathway offer: each card shows parts, steps and total time ("28 short steps, about 11 hours total", computed from the steps). Not done: Back on results, a first-step preview and "decide later" on the offer. On a 360 x 640 phone the first page's paper scrolls slightly (the privacy line sits just below the fold).

### Intro polish 3 (2026-12-07)
- First intro page fits without scrolling (figure shrinks, then stage height is set). Primary onboarding buttons end with a right arrow (Lucide move-right). Not applied app-wide yet.
- Statements: items other than the current one dim to 70% opacity (contrast about 6:1, still tappable). Page 2 keeps "How true is each of these for you?" with a quiet "Last three." line.
- Pathway offer: focus picks shown as pills on each card, "Another option" tag removed, only "Suggested" remains.
- After onboarding, Home uses the new-learner check-in ("Your pathway is ready, Sam. What's on your mind at work right now?"), not a second welcome. Plain build sets the new-learner state when the intro opens; React sets it when the pathway starts. Both builds match.

### Intro polish 4 (2026-12-07)
- Every primary and focal button ends with a right arrow (Lucide move-right), drawn in CSS so it applies app-wide. Back uses Lucide chevron-left with a 6px gap to the label.
- First page: divider and privacy bullet removed, shorter Kitt copy, Kitt larger, steps joined by a path line.
- Focus picks are full-width rows with Lucide icons (message, scale, swap, rotate, breath, mic) and a check ring, replacing chips.
- One standard privacy line, "Private to you. What does this mean?", sits just above the main button on every intro page and statement page. The 988 note sits under the first-page button.

### First-visit Home (2026-12-07)
- After onboarding, Home has one entry to the pathway. The Spruce zone holds Kitt's "Your pathway is ready, Sam.", the first step's title and meta, an Amber "Start reading" button, and the composer ("Or tell me what's on your mind"). The "what's on your mind" pills are gone. With AI off this state is not built in the React port; the plain build shows the greeting and Next up card.
- The paper holds one quiet second step: "Practice a hard conversation" (opens Rehearse setup). From the next visit Home returns to the normal check-in plus Next up.

### Home and onboarding polish (2026-12-07, later)
- Privacy line sits tighter above the button. First-visit Home has 16px between "Start reading" and the composer. The line above the first step reads "Your pathway is ready, Sam. First up:".
- Tapping the Home composer opens Kitt's sheet with the check-in question as Kitt's first message and the pills as quick replies; for a first visit it asks only "What's on your mind at work right now?" with no repeat of the greeting. The React port now does the same (it did not open the chat on tap before).

### First read (2026-12-07, later)
- "Start reading" on first-visit Home opens the Short Read for that step ("Notice when someone on your team is running low", original text, five short paragraphs). The React preview artifact serves index.html, so both files must be republished together.

### Intro footer and underline (2026-12-07, later)
- The intro button keeps one position on every page: the button first, then "Private to you. What does this mean?", then the Kitt-is-AI line (space reserved on pages without it). A hand-drawn underline animates under "conversations that matter" on the Kitt page.

### Privacy line placement (2026-12-07, later)
- On every onboarding screen with a button (first page, focus, statements, results, pathway offer) the button comes first and "Private to you. What does this mean?" sits just below it. The Kitt-is-AI line follows on the first page only.

### Composer to chat continuity (2026-12-07, later)
- Tapping "Or tell me what's on your mind" opens the chat with the keyboard up and Kitt's first message "Tell me what's on your mind." The three quick replies sit above the keyboard. The React build now has the prototype keyboard (components/Keyboard.tsx) and focuses the chat field on open. Closing the chat without replying restores the first-visit Home.

### AI-off Home (2026-12-07, later)
- First visit with AI off matches AI on: the first step and Amber "Start reading" sit in the Spruce, with a note field ("Or write what's on your mind") where the composer would be. The paper holds one quiet row, "Walk through a hard conversation" (the non-AI walkthrough).
- "Write a note instead" is now a note field in the check-in. Tapping it opens the note view with the keyboard up. The prompt follows the check-in: before the talk it asks "What do you want to remember going into the talk with Dana?", after it keeps "What is one thing you said that you would say again?", and a new user sees "What's on your mind at work right now?". The privacy line is the standard one, below the buttons. With AI off, the check-in pills also open the note view.

### Notes discoverability (2026-12-07, later)
- The first note Sam saves from Home says "Saved to Kept notes. You can find all your notes in Settings." with both names as links (Kept notes opens the Kept notes page, Settings opens Settings). Later saves use "Saved to Kept notes. Private to you." with Kept notes still a link.
- The privacy sheet now says "You can delete your conversations and notes at any time, in Settings under Kept notes." The Kept notes empty state says what the page holds. The fold-and-keep confirmation also mentions Settings.
- The fern on Home's resting paper area is removed; Home always has a Next up or first-step action there.

### Keep from a Kitt chat (2026-12-07; specified, not built)
- Sam keeps one message, not the whole chat. Long-press or "⋯" on any Kitt message offers "Keep as note". Kitt may also show a quiet "Keep this" chip under a message worth keeping (a line to say, a plan); it never saves on its own.
- The note stores the chosen text, the date and a small "From a chat with Kitt" label, and appears in Kept notes, where Sam can edit or delete it. The confirmation reuses the first-save wording and links. The message stays in the chat.
- AI off: not applicable. Open questions: editable titles, sending a note back to Kitt, searching notes.

### Readiness pass (2026-12-07)
- Full hero flow run in the plain build (first visit through to Home; established flow from the check-in through Rehearse and the debrief to Insights) with no errors. Layout checked at 320, 360, 390 and 430 wide with no horizontal overflow; a clipped composer placeholder at 320 was fixed (placeholder shows one line with an ellipsis).

### Kitt check-in replies (2026-12-07)
Scripted in FLOWS (js/kit.js) and FLOW (react/src/data.ts): reflect, optional open question with two answers plus "Something else", then one card. Every decline wraps up with one line and "Back to Home". Mood callback after rehearsal is per visit only. Typed text matches keywords, else Kitt asks which path is closest.

## Rehearse offer card buttons
Kitt's Rehearse card buttons (2026-12-07, Valmé: one outline button plus two links was weak): one filled Spruce Start practice, one outline Save for later, and a close button in the card's corner for No thanks (44px, labeled). Buttons stack under about 360 wide. Checked at 320, 360, 390 and 430 in headless Chromium only. Ported to react/ on 2026-12-08. Archives: _archive/src-2026-12-07-pre-offer-buttons and _archive/react-2026-12-08-pre-offer-buttons.

- No arrows on primary buttons (2026-12-08, Valmé via the coordinator): the CSS right arrow on .btn.primary and .btn.focal is gone from both builds; it did not fit buttons like "Got it" or "Back to your pathway". Do not add it back. Archives: _archive/src-2026-12-08-pre-no-arrow and _archive/react-2026-12-08-pre-no-arrow. Headless Chromium only.

## 2026-12-08 React build additions
- Scenario panel (React only): "Follow Sam's story" side panel on desktop, a dark "Try a scenario" pill with a bottom sheet on phones. Seven story steps plus Also try (employer adds a pathway, employer sets it first, Ask Kitt from Pathway) and a Kitt on/off switch. Options are bordered cards with a chevron; the current one is a green-tinted card with a numbered badge, never a filled button. `?embed=1` hides it, `?gate=1` adds a tap-to-try cover.
- "See a starting point" runs the onboarding results, then the pathway offer, then the new-user Home.
- A saved check-in note on Home folds into Kept notes with the same animation as reflection.

- Button placement (2026-12-08, Valmé): stack by default, full width, primary on top, secondary below. Side by side only for two short labels on one card or row (the Rehearse offer card, Delete for good and Cancel in Kept notes): primary on the left, secondary on the right (changed 2026-12-09, Valmé: primary on the right read wrong). Below 360 wide the offer card stacks again with the primary on top. A text link never sits beside a button in a row (the Save to Kept notes and Skip pair is the one existing exception, kept). One primary per surface. Built in react/ (legacy.css, Notes.tsx) and src/ (paper.css, notes.js); the DOM keeps primary first, so reading and tab order match. Archives are on the Mac only; this change was made from a cloud copy. Headless Chromium only.

- Composer to sheet handoff (2026-12-08, Valmé via the coordinator; react/ only): tapping the Home composer renders the Kitt sheet and moves focus into its composer inside the same tap (`flushSync` in `openChat`, App.tsx), no delayed focus, so a real iOS keyboard rises with the sheet. The prototype keyboard uses the sheet's 560 ms curve (`.screen.kopen .kbd`). The sheet composer sits just above the keyboard (existing `.screen.kb` padding). Back puts the keyboard away first, then closes the sheet (`backOrClose`). Not built: a measured morph of the Home pill into the sheet composer, and visualViewport sizing for a real device keyboard (the prototype draws its own). Typecheck and build pass; not tested on a device or in a browser run. The plain HTML build in src/ is unchanged.

- Composer to sheet, continuity (2026-12-08, Valmé; react/ only): opening from the Home check-in composer shows the question Sam just saw as the first message at once (no typing, no arrival delay) with the reply chips; Kitt's typing and arrival still play for replies and the Ask Kitt strip. Not built: a measured pill-to-input morph; the sheet rising with the keyboard is the continuity. Also fixed: the sheet no longer moves focus to Back if focus is already inside it. Not tested on a device.

## Score rules in code (2026-12-09)
The score rules are written as pure functions in `react/src/score.ts` with tests in `react/src/__tests__/score.test.ts`: answers 1 to 5 map to 30, 45, 60, 75, 90; no single award above +1; at most +2 per area in any 7 days; activity never lowers a score; a reassessment blends 60% new and 40% old. The prototype screens still show sample scores and do not call these functions yet, so the live score change on Insights is a scripted example, not computed.

- Rehearse from the Dana check-in (2026-12-09, Valmé): skips the Set the scene sheet; the scene note shows one line "Your first feedback talk with Dana, a former peer" with a Change link. Cold starts keep the sheet.
