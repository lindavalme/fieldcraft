# Fieldcraft: designing a coaching app that always knows what's next

*Case study 1 of 2: the mobile app. A portfolio prototype. Details are changed and proprietary elements are removed.*

Fieldcraft is a mobile coaching and conversation-rehearsal app that I designed and built in code. It grows out of 0-to-1 prototyping work I led as Senior UI/UX Designer at a workplace-wellbeing company, where I first explored how guided pathways and an AI companion could help people prepare for high-stakes workplace conversations. To share that thinking without exposing anything proprietary, I rebuilt the concept from scratch with a new name, brand, token system and design system, new product decisions and new content, as a working prototype in plain HTML, CSS and JavaScript.

**My role:** Designer, working solo with Claude Chat and Claude Code
**What I made:** An interactive mobile prototype, plus the design system behind it (case study 2)
**Try it:** The prototype is embedded on my portfolio site (link to add once it's live)

---

## Overview

Most workplace learning apps are a shelf of courses. You open one, you're not sure where to start, you finish a session, and nothing tells you what to do next. I designed Fieldcraft around a different question: what's my next step?

The app has an adaptive pathway, a Home screen that shows one next step, and a companion called Kitt for talking things through. One principle ran through every decision: Kitt is one way into the app, not the whole app. Turn the AI off and every screen still works.

I also set the design system up so an AI agent can build with it: tokens and component specs as data, the rules in plain text, and one command, `npm run ds:check`, that fails when a change breaks them. That work is in [case study 2](02-fieldcraft-design-system.md).

![Home on a first visit](../images/stage8-2026-12-07b/home-first.png)
*Home on a first visit: the first step and one Start button sit in the green zone, and one quieter row waits below the torn edge. With AI off, only Kitt's part of the screen changes.*

---

## What we kept hearing

Three things came up again and again in conversations with users, clients and colleagues about learning at work.

"I don't know where to start." A big catalog leaves the planning to you, and most people don't have time for that.

"I did one session and then it fizzled." A good session doesn't become a habit when nothing says what comes next.

"Who can see this?" If you're not sure whether your employer can read what you type, you type less. Coaching depends on honesty, so trust had to be part of the first screens, not something added later.

## The idea

A short, ordered route through six everyday situations: giving feedback, handling disagreements, handing off work, dealing with change, staying calm and speaking up. Home shows the one next step on that route. When you'd rather talk than read, Kitt is on Home and one tap away from every other screen.

I designed for two situations from the start. The app works the same with AI on or off, and it has two roles, a leader and an individual contributor, each with their own pathway.

## The app

Home shows one check-in from Kitt and one next step. Pathway lays the six parts out as a road that sways down the page, and finished parts fold away. Kitt answers with result cards inside the chat and can start a practice session. Rehearse lets you practice a hard conversation with a character and then get a debrief. Discover has three views, For you, Browse and Saved, and every item is labeled Read, Watch, Listen or Practice. Insights shows a Resilience score, a personality type, and a radar and list of the six areas, with a sheet for each area. The scores, people and content are all invented.

![The pathway](../images/stage8-2026-12-07b/pathway.png)
*The pathway. Part names sit on the road, and only the steps are cards.*

## Decisions

### Kitt is one way in

It would have been easy to build a chatbot and hang an app off it. I wanted the AI to be a way into the same content. Everything is reachable from Home, the pathway or Discover, so switching AI off takes nothing away, and the four tabs stay the same either way. Where Kitt sits on screen changed several times, and the next section covers that.

### What Home shows

Home has one job, which is to show what to do next, so it needs an answer in every state. I wrote the rules down. It checks for a step on your pathway first, then something your organization assigned, then something you've already started, then a suggestion for your role. The first one that applies wins. A few special cases sit on top: AI off, a brand-new learner, no pathway. With the rules written down, I could check each state one by one.

Home went through a simplification. An earlier version had two dark cards and a progress bar, and they competed. Home is now one stable screen with one check-in topic at a time: Kitt's question on the green sheet, and below the torn edge, Sam's next step with no card around it. After Sam answers or skips, the question collapses to a single check-mark line and the Ask Kitt strip appears. Scores moved to Insights, because the coaching research found no support for a daily computed score.

A first visit is different. Sam has just picked a pathway, so asking a new question on Home would be a second front door to the same thing. Instead, Kitt says "Your pathway is ready, Sam. First up:" and the first step, a short read, sits in the green zone with one Amber button. The text field underneath says "Or tell me what's on your mind". Tapping it opens Kitt's sheet with the keyboard already up, and Kitt's first message uses the same words as the field. Below the torn edge there is one quieter row for when Sam would rather do something than read: practice a hard conversation, or a walkthrough when AI is off. From the next visit, Home goes back to the check-in and Next up.

![Kitt's sheet from the text field](../images/stage8-2026-12-07b/kitt-chat-first.png) ![The first read](../images/stage8-2026-12-07b/read-first.png)
*Tap the text field and the sheet opens with the keyboard up. The first step opens as a short read.*

*Picture:* `docs/images/stage6/v-state.png`

### The pathway

The pathway is a road that sways down the screen, with the steps hanging off it. I kept the text and buttons larger than a tighter layout would allow, at 16px step titles and 44px buttons, because small text and small touch targets are hard to use. Parts you haven't reached are collapsed. A real pathway is six parts and about 28 steps, and showing all of it at once is too much.

I tested the awkward cases too. A 100-character pathway name and long step titles wrap without breaking the layout.

*Pictures:* `docs/images/stage6/s-pathway-ai-on.png`, `docs/images/stage6/s-pathway-ai-off.png`

### Color

The palette is Spruce (a deep blue-green), Alabaster (a warm off-white), Amber and Eucalyptus. Amber is kept for the most important action on a screen and for Kitt's orb. Routine buttons are Spruce, and Amber is never used for text.

I built a second palette, pine with lilac, and compared the two side by side on a phone. Lilac lost for three reasons. Blending it into dark green turned cold gray in the middle. The cool violet clashed with the warm serif type and the paper-colored background. And a purple glow is what people already expect from an AI assistant, which was the opposite of what I wanted Kitt to feel like.

*Pictures:* `docs/images/palette-spruce-amber.png`, `docs/images/palette-pine-lilac.png`, `docs/images/stage6/v-contrast.png`

### Card art

Cards need pictures, but a growing library can't have a hand-drawn illustration for each item. My first approach was code that drew a scene for each topic. It looked rich, but every new kind of item needed a new scene, and a screen full of them competed with the text.

I replaced it with one soft color wash that fades into the page, with a fine paper grain on top. The color follows the format: terracotta for Courses and Skills, slate for Short Reads and breathing, blush for Meditation and Activities. A new item needs no new art. In Discover the cover is a rounded rectangle set inside a white card with padding around it, so each card reads as a card and the wash stays a picture, not a header.

Along the way I tried fold lines, mottled patches and marbled lines. They looked like scratches, wood grain and a topographic map. What I kept came from taking texture away. The Rehearse card is the one exception and keeps a pair of hand-drawn speech bubbles, since it's the one flagship moment.

Text never sits on the strongest color. Dark ink on the paler part of the wash measures at least 9.8 to 1, well above the 4.5 to 1 accessibility minimum.

*Pictures:* `docs/images/artwork-emblems.png` (the earlier system), `docs/images/stage6/s-discover-ai-on.png` (the washes in use)

### Rehearse

On the Rehearse screen the main action is replying, so Finish is a quiet secondary button, not a filled one competing with the conversation. The reply box is the same component as the Kitt chat box. It's a pill when empty and grows into a soft rectangle as you type, up to five lines.

I once pasted a 160-character string with no spaces into a chat bubble and it ran off the edge of the phone. Every bubble now wraps, whatever you type.

### Privacy

Where it matters, the app says in plain words that what you share is private from your employer. I treated this as a design principle. It's a prototype with invented data, so I'm not making claims about any real system.

The line is the same everywhere: "Private to you. What does this mean?", with a lock, in one place just under the main button. It opens one short explanation, and that explanation also says where notes live: "You can delete your conversations and notes at any time, in Settings under Kept notes."

### Notes

Notes were the part of the app nobody had introduced. The first note Sam saves says where it went: "Saved to Kept notes. You can find all your notes in Settings." Both names are links, one to the Kept notes page and one to Settings. Later saves shorten to "Saved to Kept notes. Private to you." The empty Kept notes page explains what belongs there. I decided against adding a tab or a Home entry for something Sam uses occasionally.

Saving a note from a Kitt chat is specified and not built. Sam keeps one message, not the whole chat, from a long-press menu or a quiet "Keep this" chip that Kitt offers under something worth keeping. Kitt never saves on its own.

![Kept notes](../images/stage8-2026-12-07b/kept-notes.png)

## Starting point and results

### Six situations, not seven traits

My first baseline was seven short statements, one per trait: Perspective, Restraint, Openness and so on. The names read like psychology terms Sam wouldn't use at work, and a set of traits felt borrowed from somewhere else. I replaced them with six situations a new manager meets: giving feedback, handling disagreements, handing off work, dealing with change, staying calm and speaking up. Each has one statement in plain words, answered on a five-point scale from "Never true" to "Always true". The pathway has one part for each situation, and every item in the catalog is tagged to one of them, so a low score leads straight to something Sam can do about it. The statements are written for this prototype and the scores are invented. This is not a validated measure.

### A shorter first run

The first run was long, and asking seven questions up front made it feel longer. It went through three cuts. It began as about eleven screens, with a welcome screen that felt like an extra tap before anything useful. It is now seven: Meet Kitt, Focus, two pages of three statements, a gathering screen, results and the pathway offer. The first page does the work of a welcome. Kitt introduces the app in one sentence, with a hand-drawn line drawing itself under "conversations that matter", and the paper below shows the three steps joined by a path, under "You're about two minutes from your starting point".

A few smaller choices came out of reading each page as a first-time user:

- The statements come three to a page. The one being answered stays at full strength and the others dim to 70%, which keeps contrast above 4.5 to 1 and leaves them tappable. The second page keeps the same heading and adds a quiet "Last three."
- Focus picks are full-width rows with an icon and a check ring, up to three, in place of wrapping chips. They only help suggest a pathway, and the page says so.
- On the pathway offer, Sam's picks show as small pills on each card, and only the suggested pathway carries a tag.
- Every primary button ends with a right arrow. One privacy line, "Private to you. What does this mean?", sits under the main button on every screen of the flow, so the button stays in one place from page to page.

![The first screen of the intro](../images/stage8-2026-12-07b/intro-first.png) ![Focus](../images/stage8-2026-12-07b/intro-focus.png) ![Statements](../images/stage8-2026-12-07b/intro-statements.png) ![The pathway offer](../images/stage8-2026-12-07b/offer.png)
*The first screen, Focus, the first statements page and the pathway offer.*

### Results

Between the last answer and the results there is a short "gathering" screen with Kitt, so the result feels worked out, not instant. The results page leads with a personality type on the left (Anchor, Harbor, Lighthouse, Navigator or Trailblazer, chosen from Sam's strongest area) and a "Resilience score" out of 100 on the right. Below the torn edge, a radar of the six areas draws in after the score finishes counting up, with a Bars view one tap away. Two cards follow: the area Sam is strongest in, and a good place to start. I dropped the "estimate" caveat and any word like "good" or "low" for the score. Nothing else in the app is designed to react to a judgment label, and a label would invite the question of what it means.

![Results](../images/stage8-2026-12-07b/results.png)
*Results: type, score, radar, and the first step.*

Insights uses the same score, type and radar, plus a List view. Tapping an area opens a sheet that shows then and now, what Sam said about that situation, and a few hand-picked items. Practice is offered there only when AI is on.

![Insights](../images/stage8-2026-12-07b/insights.png) ![An area sheet](../images/stage8-2026-12-07/area-sheet.png)
*Insights and the sheet for one area.*

## Side steps

The pathway stays stable, but a real week doesn't. Sam's talk with Dana is tomorrow, and nothing on a six-part pathway covers that. I added "side steps": things Kitt offers for a specific moment, such as rehearsing the Dana conversation. A side step is never counted in pathway progress and never changes the pathway. Sam chooses what is shown on Next up, at most two are open at once, and a time is shown as plain information ("Talk is tomorrow, 10:00 AM") with no "due", no clock and no red. An expired one leaves quietly and is never marked missed. Employers may assign side steps, but re-planning an employer-assigned pathway is a design problem I've left open.

The hero flow has two parts. A first visit runs from the first screen through Focus, the statements, results and the pathway offer to Home with the first read. A few weeks later, the flow runs: Kitt's check-in about the talk with Dana, the offer to practice, the side step on Home, Rehearse, the debrief, and then the Insights score moving by one. Part 3 of the pathway keeps a fixed practice scenario of its own: a teammate who keeps missing handoffs, where the job is to find the real cause.

![The check-in](../images/stage8-2026-12-07b/home-checkin.png) ![Kitt's reply and the offer](../images/stage8-2026-12-07b/kitt-chat.png) ![The side step on Home](../images/stage8-2026-12-07b/home-sidestep.png)
![Set the scene](../images/stage8-2026-12-07b/rehearse-setup.png) ![Rehearse](../images/stage8-2026-12-07b/rehearse.png) ![The debrief](../images/stage8-2026-12-07b/debrief.png)
*The established flow: the check-in, Kitt's offer, the side step on Home, Rehearse and the debrief.*

## Where Kitt lives

Where to put Kitt took longer than any other layout question in the app. The version I ended up with has four tabs, no Kitt tab, a green torn-paper sheet on Home, and an "Ask Kitt" strip on every other screen. Getting there took four rounds, and a few of the corrections came from me.

I designed around one person, Sam, a first-time people leader. The hard moment in the prototype is Sam's first feedback conversation with Dana, who used to be a peer. Most of the examples below use that moment.

![Kitt's green sheet on Home and the Ask Kitt strip on another screen](../images/kit-where/PLACEHOLDER-overview.png)
*Placeholder: Home with Kitt's sheet open, next to Pathway with the Ask Kitt strip.*

### Round one: a tab in the middle

Kitt started as the center tab of the bottom bar. It was easy to find, and I liked that it was visible. Two things bothered me once Home had a Kitt check-in at the top. A tab leads to the same conversation Home was already showing, so there were two doors to one room. And a tab makes Kitt a place you go to, when I wanted it to feel closer to a coach sitting next to you. The tab bar also changed shape whenever AI was switched off.

### What the coaching research changed

Before reworking this, I read about how human coaches run sessions. This was desk research from public sources, not interviews with coaches, and I haven't tested any of it with users. Three ideas shaped the rules:

- The client sets the agenda. A coach offers, and the client decides what to talk about.
- A session often opens with the last thing the client said they would do, and a good coach takes a mixed answer as readily as a good one.
- Numbers are used now and then, usually when looking back over a few months, and not as a daily reading.

From those I wrote rules for Kitt. Every Kitt item is an offer, never a gate. Kitt starts a conversation only on Home, at the start of a session, and never with a badge or a nudge on another screen. Skipping is allowed everywhere and is never recorded against Sam. Kitt stays out of the way during Rehearse, the baseline assessment and private reflection.

### What other apps do

I looked at how other products place an AI companion, using screens from Mobbin. I judged from screenshots, so anything I say about behavior beyond what is on the screen is my inference.

| Pattern | Seen in | Why it did or didn't fit |
| --- | --- | --- |
| A tab of its own | Headspace (Ebb, center tab), Cleo | Easy to find, but it treats the companion as a destination and changes the tab bar when AI is off. |
| Home that leads into the chat | Cleo (greeting with reply pills and a pull-up composer), Wysa (a "Start a chat" card and a "Continue conversation" banner) | Closest to what I wanted for Home. |
| A bar or sheet over the content | Zesty ("Ask Zesty" bar), monday (a sheet over the board) | Works for one-off questions. I wanted the same conversation to continue between screens. |
| A floating button | Only one example, and it wasn't an AI | Usually means "add something", can cover content, and sits awkwardly in screen reader order. |
| A full chat screen | Fitbit's coach, Mindvalley's Eve | The plain chatbot I was trying to move past. |

### The floating button I didn't build

I wondered whether Kitt should be a floating button that is absent from Home, where Kitt is already on the surface. I ruled it out for the reasons in the table before drawing it. I never mocked it up, so it is a rejected idea and was never part of the design.

### Round two: a docked bar

The next version dropped the tab and put a docked "Ask Kitt" bar above the tabs on every screen except Home. The four tabs stay put whether AI is on or off, and with AI off the bar isn't there. The bar is a labeled text field in normal reading order, not a circle floating over the page. The cost is that it is easier to miss than a tab. If testing shows people miss it, bringing the tab back is the fallback.

### Round three: one sheet, always green

On Home I had pictured the torn edge between the spruce zone and the alabaster page as a divider between Kitt's check-in and the Next up card. When I tried to animate it, the first idea was for the sheet to shrink into a band after you answered, and that didn't feel right.

What I settled on is simpler. Kitt's conversation always lives on the green sheet. When Sam replies, the sheet slides down to hold the chat. When Sam taps the Next up button, the sheet slides up and the chosen step fades in on alabaster. Green is always Kitt, and alabaster is always Sam's own page.

That gave me one rule for the torn edge: it always faces Sam's own page. How far down the screen the edge sits shows how much room Kitt is taking.

On other screens the same sheet rises from the bottom. The Ask Kitt strip is its collapsed edge. Tapping or swiping it opens the sheet to about 85 percent of the height, with a sliver of the page above still visible and a "Back to Pathway" row near the top. Swiping down, tapping the sliver, tapping the Back row or pressing Escape all close it. With reduced motion on, nothing slides and the sheet fades in 120 ms.

The sheet comes down from the top on Home and up from the bottom everywhere else, which looks inconsistent. I kept both. On Home the green zone is part of the page, so it grows downward. Elsewhere it is a layer over the page, so it rises. It is the same conversation in both places. If people find the change of direction confusing, the fallback is to make Home rise from the bottom too.

Two costs I know about. The strip takes up roughly 100 px on every screen. And on Pathway it covers part of the Continue button until you scroll.

![The torn edge on Home: at rest, after a reply, and after tapping Next up](../images/kit-where/PLACEHOLDER-home-sheet-states.png)
*Placeholder: three frames of the Home sheet.*

![The Ask Kitt strip and the bottom sheet](../images/kit-where/PLACEHOLDER-ask-kit-sheet.png)
*Placeholder: the strip at rest, the sheet open, and the Back row.*

### The check-in is an offer

The check-in on Home went through more wording changes than anything else in this section. The first pills were "It went well", "It was hard" and "Not yet", and a "Tell me more" pill before that. The current version has two answers that pull in different directions, a text field, and a plain "Skip for now" link.

Wording has to match the time. If Sam's conversation with Dana is tomorrow, Kitt asks how Sam is feeling about it, with "Ready" and "Nervous". "Nervous" leads to an offer to practice in Rehearse. If the conversation has already happened, Kitt asks how it went, with "Better than I expected" and "Not what I hoped". That leads to a short reflection, not practice.

Skipping is built to be reversible without becoming a to-do list. When Sam skips, Kitt says how to come back to it. For a few seconds there is an Undo. For about three days, opening the text field shows a suggested prompt such as "Pick up the Dana check-in". Kitt mentions a skipped item once in a later check-in and then drops it. I chose not to add a tray of skipped items, because even without a count it would sit on Home as a list of things left undone.

![The check-in: question, two answers, skip, and the Undo line](../images/kit-where/PLACEHOLDER-checkin-skip.png)
*Placeholder: the check-in at rest and just after Skip.*

### When AI is off

With AI off, the green sheet is still there and still holds one thing at a time. It holds the app's own check-in, marked with a leaf and the word "Check-in" in place of Kitt's dot. The answers are the same two. A note field replaces the text field. Tapping it opens a note view with the keyboard up, and the prompt follows the check-in: before the talk it asks what Sam wants to remember going into it, and after the talk it asks for one thing said that Sam would say again. The note is saved to Kept notes, with the standard privacy line under the buttons. A first visit looks like AI on, with a note field where the text field would be and a walkthrough row where Rehearse would be. When there is nothing left, Home says "That is everything for today." and shows two quiet rows, the Walkthrough with Dana and Kept notes. After weeks away there is no streak and no day count, just one calm question.

The Walkthrough is the way to practice the conversation without AI. It has one step per screen, each step can be skipped, the example stays hidden until Sam asks, and the last screen shows Sam's own four lines with an option to save them to Kept notes.

![Home with AI off](../images/stage8-2026-12-07b/home-ai-off-checkin.png) ![A first visit with AI off](../images/stage8-2026-12-07b/home-ai-off-first.png) ![The note view](../images/stage8-2026-12-07b/note-ai-off.png)
*AI off: the check-in with a note field, a first visit, and the note view. The Walkthrough screens themselves are specified, not built.*

### Where I had to step in

Claude proposed, mocked up and built most of this. These are the points where I stopped it and changed direction.

| What came first | What I did |
| --- | --- |
| After tapping a pill, Home showed Kitt's reply, then the Next up card, then the text field for replying to Kitt. | Pointed out that a card sat between Kitt's question and the place to answer, and asked for the whole top section to be reworked. It is now one conversation, and Next up changes only when Sam moves on. |
| A "Tell me more" pill under the check-in, which an audit had also flagged. | Agreed it was misleading. It reads as Sam asking Kitt for information, and Kitt's reply didn't follow from it. |
| Kitt as a tab. | Questioned whether a tab was right once Home held Kitt's check-in, which started the search described above. |
| Three answer pills for "how did it go", then four. | Asked for two strong, contrasting answers plus the text field and a skip. Later asked for "harder" to be reworded, since it put the blame on the situation. It is now "Not what I hoped". |
| A check-in that asked how the conversation went and then offered to practice it. | Asked why. Practice only makes sense before the conversation. Kitt now chooses between a before and an after check-in based on the date. |
| Skipped items recoverable only by asking Kitt. | Worried that people wouldn't know they could. That produced Kitt saying how to return at the moment of the skip, the Undo, and the suggested prompt. |
| Motion where the sheet shrank into a band. | Said it didn't feel right and described the model I wanted: Kitt always on the green sheet, which slides down when Sam interacts and up when Sam taps Next up. |
| Sheet on other screens opening from the top. | Asked for it to rise from the bottom, so the text field is where the thumb is. |
| A first shorter intro that left out the pathway offer, and called Focus a preference. | Asked whether the pathway selection was missing and pointed out that Focus helps decide the suggested pathway. I re-read the flow, and the offer and Focus both stayed in. |
| Seven trait statements. | Said I didn't want the areas connected to an existing resilience model and asked what coaching frameworks use. That produced the six situations. |
| A results page with an "estimate" label and a "not a validated test" line. | Said the prototype should represent the real concept, so those lines came out, and later the judgment label on the score too. |
| Detecting the phone's own keyboard so the prototype keyboard would hide. | Tested it on my phone: it didn't work reliably. I asked to revert, and the prototype keyboard stays. |
| A welcome screen followed by Meet Kitt. | Said the first screen felt half-baked and was an extra tap, and that I would rather make the page worth it than keep it. It became Kitt's introduction with the three steps. |
| The privacy and 988 lines above the button on the first page only. | Noticed the button jumped between the first and second screens and asked for one position. The lines now sit below it, with room kept for both. |
| "Welcome, I'm Kitt" again on Home after the intro. | Pointed out that Kitt had already been introduced. Home now says the pathway is ready. |
| Home asking "What's on your mind?" with a pathway card below, right after Sam picked a pathway. | Said it felt disconnected and that two entries to the pathway were redundant. The first step now lives in the green zone, and the paper holds one different, quieter step. |
| The sheet opening with a repeated greeting and no keyboard. | Asked for more continuity from tapping the field to the sheet. It now opens with the keyboard up and a first message that matches the field. |
| Notes saved with no sign of where they went. | Noticed that nothing in the flow introduced notes. The first save now says where they live. |
| "Saved on this device" in the privacy line for AI-off notes. | Had it removed. It claimed something I can't promise in a prototype. The line is now "Private to you", with a link to a short explanation. I also asked why it said "employer", and the second line of the sheet now reads "Your employer cannot." |

![The first and current version of the check-in](../images/kit-where/PLACEHOLDER-stepin-checkin.png)
*Placeholder: before and after.*

### Status

Built and working in the browser prototype: the seven-screen intro with the six-statement baseline and results, a first-visit Home, one standard privacy line, side steps, a simplified Home, Insights with an area sheet, openable Kept notes, four tabs, the check-in on Home with skip and Undo, Kitt on the green sheet, the Ask Kitt strip and bottom sheet on the other screens, the AI-off check-in with Save to Kept notes, and a Walkthrough row on Discover.

Specified, not built: saving a note from a Kitt chat, the Walkthrough screens themselves, the suggested prompt in the text field after a skip, the return-after-weeks check-in, and hiding the strip during Rehearse, the assessment and private reflection. I have only checked the built parts in a headless browser, not on a phone, and no one outside this project has tried them.

---

## How I worked

I used Claude Chat for thinking and review and Claude Code for the build. Moving fast with AI makes it easy to lose track of why things look the way they do, so I kept a log of every change with the reason, including the ones I reversed. The product spec, the project rules and the log were updated together whenever a decision changed. I saved a copy of the project before each round of edits so any change could be undone, and I checked everything in a headless browser and noted that no check was done on a real phone. Anything I loosened or added after the fact is labeled as an extension, not as shipped work.

## Where it stands

Built: a working prototype that runs in a browser, a second build of the main screens in React and TypeScript that matches it, an embed mode with scenario presets (leader, individual contributor, AI off, new learner, nearly done), measured contrast on the main text and button pairs, and a design system site.

Still to come: a real backend and a real model behind Kitt, whose replies are scripted for now, and a real scoring model, since the scores are fixed sample numbers. Dark mode, which is written down but not built, and the error and offline states, which are specified and not built.

![Discover, with the cover set inside each card](../images/stage8-2026-12-07/discover-browse.png)

## Next

- Try it on real phones, starting with whether the Next up card makes the next step obvious.
- Check type sizes, touch targets and the washes under different screen settings.
- Build dark mode, including a dark version of the washes.
- Test the privacy wording with people, and whether they find where notes live without being told.
- Build saving a note from a Kitt chat.
- Connect Kitt to a real model and see what breaks.
- Run a full accessibility review beyond the contrast checks.

---

*Fieldcraft and Kitt are working names for this portfolio piece. People, scores and content are invented. Details are changed, and proprietary elements are removed.*
