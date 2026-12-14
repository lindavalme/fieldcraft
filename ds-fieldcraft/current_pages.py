# Pages that describe the app as it is now. Run by build.py after paper_pages.py.
# Screenshots in shots/ come from the React build (dist) at 390 x 844, headless Chromium.
PAPER_CSS += """
.vis td:nth-child(2){white-space:nowrap}
.faces figure{max-width:100%%;min-width:0}.faces img{max-width:100%%;object-fit:contain}
@media (max-width:370px){.mdemo{flex-basis:200px;padding:20px 14px}}
.orb{background:url(%s) center/cover no-repeat}
.faces{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-end;background:#0F2129;border-radius:var(--r-xl);padding:28px}
.faces figure{margin:0;text-align:center;color:#FAF9F6;font:400 13px/20px var(--font-sans)}.faces img{display:block;margin:0 auto 8px;height:96px;width:auto}.faces .full img{height:180px}
""" % _b64(app('design/assets/kitt/kitt-avatar-96.webp'), 'image/webp')

import html as _h
CODE_TOKEN = _h.escape("""/* src/styles/base.css */
--action-primary-bg:   var(--spruce-900);
--action-primary-text: var(--neutral-100);
--action-focal-bg:     var(--amber-500);
--action-focal-text:   var(--spruce-900);""")
CODE_COMP = _h.escape("""// src/components/Button.tsx
type Variant = 'primary' | 'focal' | 'tonal' | 'secondary' | 'card' | 'cardTonal';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; block?: boolean; density?: 'compact' }

// design/components.json (shortened)
"variant": { "default": "primary", "values": {
  "primary": "Spruce fill, Alabaster text. The one primary action on a light screen.",
  "focal": "Amber fill, Spruce text. The one primary action on a Spruce zone.",
  ... } }""")
CODE_FAIL = _h.escape("""$ npm run ds:check
[components] Button: src/components/Button.tsx accepts variant value "ghost" that design/components.json does not describe
[buttons] src/components/Pill.tsx: 2 raw <button> (baseline 1). Use Button, TextLink or IconButton from src/components/.""")

SPB = ' <span class="spb">Specified, not built</span>'
def ktable(head, rows):
    return ('<div style="overflow-x:auto;margin-bottom:24px"><table class="ctab"><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>'
            % (''.join('<th>%s</th>' % h for h in head), ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % c for c in r) for r in rows)))
def uses(*items): return '<h2>Uses</h2><div class="row">%s</div>' % ''.join('<a class="fc-chip soft" href="#%s">%s</a>' % x for x in items)
def grid3(title, rows): return '<h2>%s</h2><div class="grid g3">%s</div>' % (title, ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % x for x in rows))
def now(pid, title, lede, body, prev, nxt, eyebrow='Pattern'):
    PAGES.append(page(pid, eyebrow, title, lede, body, prev=prev, nxt=nxt))

# ---------- start ----------
now('builds', 'How it is built', 'The app is React 18 and TypeScript, built with Vite. This site is made from the same tokens, icons, fonts and art.',
    ktable(['Part', 'What it holds', 'Where'], [
        ('App', 'Screens, components, one typed store and all copy as data.', 'src/'),
        ('Design sources', 'Color and type tokens, the icon set, fonts, Kitt art, paper textures and leaf drawings. The app and this site share them.', 'design/'),
        ('This site', 'Built by a small Python script into one HTML file.', 'ds-fieldcraft/')]) +
    grid3('How it is checked', [('On every change', 'Lint, tests for the score and pathway rules, a type check and an accessibility scan of the four tabs.'), ('Screens', 'Checked in headless Chromium.'), ('On a phone', 'The Ask Kitt sheet drag, keyboard and safe areas were tried on a real phone. Later changes have not been.')]) +
    '<h2 style="margin-top:40px">Architecture</h2><figure class="loopfig"><img alt="Fieldcraft architecture: design sources, generated tokens and component specs, the React app, checks on every pull request, and what Vercel deploys." src="%s"></figure>' % _b64(os.path.join(HERE, 'architecture.svg'), 'image/svg+xml') +
    '<h2 style="margin-top:40px">The loop</h2><figure class="loopfig"><img alt="Tokens feed generated specs, specs describe components, checks compare components with specs on every change, and this site mounts the same components." src="%s"></figure>' % _b64(os.path.join(HERE, 'how-built.svg'), 'image/svg+xml') +
    '<h2 style="margin-top:40px">Three pieces of it</h2>' +
    '<h3 style="margin:16px 0 0;font:600 17px var(--font-sans)">A semantic token points at a primitive</h3><pre class="cb">%s</pre><p class="cap">Amber is its own focal action, so it is never the default by accident.</p>' % CODE_TOKEN +
    '<h3 style="margin:16px 0 0;font:600 17px var(--font-sans)">A typed component and its spec</h3><pre class="cb">%s</pre><p class="cap">The check compares the two lists. A variant added in code but not in the spec fails.</p>' % CODE_COMP +
    '<h3 style="margin:16px 0 0;font:600 17px var(--font-sans)">A failing check</h3><pre class="cb">%s</pre><p class="cap">Output from running npm run ds:check after adding a raw button to Pill.tsx and a variant to Button.tsx.</p>' % CODE_FAIL +
    '<p class="note" style="margin-top:28px">An earlier plain HTML, CSS and JavaScript version came first. The React app was ported from it and it has since been removed.</p>',
    ('use', 'Using the system'), ('colour', 'Color'), eyebrow='Start')

# ---------- foundations ----------
def kimg(fn, label, cls=''): return '<figure class="%s"><img src="%s" alt="Kitt, %s">%s</figure>' % (cls, _b64(app('design/assets/kitt/' + fn), 'image/webp'), label.lower(), label)
now('kitt', 'Kitt', 'Kitt is a red panda in an amber hooded cape. The name is always written beside the picture, so the art is never the only cue.',
    '<div class="faces">%s</div>' % (kimg('kitt-full-body.webp', 'Full body', 'full') + kimg('kitt-avatar.webp', 'Avatar') + kimg('kitt-calm.webp', 'Calm') + kimg('kitt-listening.webp', 'Listening') + kimg('kitt-thinking.webp', 'Thinking') + kimg('kitt-encouraging.webp', 'Encouraging')) +
    spec([('Small sizes', 'The simple avatar head at 24 to 26px: the Ask Kitt strip, offers and hints.'), ('Expressions', 'From 32px up. Calm by default, Listening while the person types, Thinking while a reply is on the way, Encouraging for a moment after good news.'), ('Full body', 'Only on the first page of the intro.'), ('Source', 'AI-generated art supplied by the designer. Credited in Settings.')]) +
    grid3('Guardrails', [('No loop', 'A face changes with a short pop, or instantly under reduced motion. Kitt never moves on its own.'), ('Not a therapist', 'Under the composer: Kitt is AI, not a therapist. In crisis, call or text 988.'), ('Gone with AI off', 'No face, no name and no mention of Kitt.')]),
    ('handwriting', 'Statement type'), ('components', 'Components'), eyebrow='Foundations')

now('sprig', 'Sprigs', 'Small leaf drawings add warmth without taking attention. They are decoration only.',
    '<div class="faces" style="background:#0E2229">%s</div>' % ''.join('<figure><img src="%s" alt="%s sprig">%s</figure>' % (_b64(app('design/assets/sprigs/sprig-%s.webp' % n), 'image/webp'), l, l) for n, l in [('fern', 'Fern'), ('branch-left', 'Branch'), ('berry-stem', 'Berry stem'), ('grass-tall', 'Grass'), ('leaf-pair', 'Leaf pair'), ('olive-a', 'Olive rule')]) +
    spec([('Source', 'AI-generated leaf and plant drawings supplied by the designer, cut out as transparent images. Credited in Settings.'), ('In use', 'The fern in a corner of Spruce areas and in the empty Kept notes state, and an olive rule on Credits.'), ('Other pieces', 'Cut and ready, not placed yet.')]) +
    grid3('Guardrails', [('Never behind text', 'Keep leaves in a corner or an empty area, clear of every line of text.'), ('Once per screen', 'One piece, at low opacity.'), ('Stay still', 'Sprigs do not sway.')]),
    ('edges', 'Torn edges'), ('handwriting', 'Statement type'), eyebrow='Foundations')

now('handwriting', 'Statement type', 'The starting point check sets its statements in Literata, the same serif as the headings. A handwriting face was tried and dropped.',
    shots(shotimg('statements', 'Three statements to a page, each with a 1 to 5 row')) +
    spec([('Face', 'Literata, SIL Open Font License, shipped as a local file.'), ('Ground', 'Spruce for the question header, Alabaster for the statements.'), ('Labels', 'Never true to Always true. The chosen label shows under its row.')]),
    ('sprig', 'Sprigs'), ('kitt', 'Kitt'), eyebrow='Foundations')

# ---------- patterns ----------
now('p-pathway', 'Pathway', 'One road from the first part to Finish. Only the current step is a card, and nothing is locked.',
    shots(shotimg('pathway', 'Finished parts fold into one line, the current step is the only card'), shotimg('pathway-sidestep', 'A side step hangs off the current step on a dashed branch')) +
    spec([('Header', 'Pathway name on Spruce, one segment per part, then Part 3 of 6 with steps done and to go.'), ('Road', '7px Eucalyptus where travelled, 3.5px dots ahead, on a 16px white edge with a gentle sway.'), ('Stops', 'Finished: Sage Mist with a check. Current part: the one solid number. Ahead: grey ring.'), ('Folded lines', 'Show 2 finished parts, and the like. The line is its own button.'), ('Step card', 'Up next, type and time, a serif title and one Continue button, on a soft wash by type.')]) +
    uses(('c-step', 'Pathway step'), ('p-sidesteps', 'Side steps'), ('c-button', 'Button')),
    ('c-step', 'Pathway step'), ('p-sidesteps', 'Side steps'))

now('p-sidesteps', 'Side steps', 'A side step is a short practice for something coming up. It sits beside the pathway and does not change the count.',
    shots(shotimg('rehearse-card', 'Kitt offers one card'), shotimg('home-sidestep', 'Saved: a quiet row under Next up'), shotimg('pathway-sidestep', 'On the pathway: a dashed branch, no number')) +
    grid3('Rules', [('An offer, never added', 'It appears only after the person saves it. Declining is one tap and it is not offered again.'), ('Two at most', 'No more than two are open at once. One left open after the talk leaves quietly.'), ('No progress points', 'Finishing it removes it and adds nothing to the pathway count.')]) +
    '<h2>Not built yet</h2>' + ktable(['Item', 'What it does'], [('Re-plan' + SPB, 'Move or drop side steps when the date changes.'), ('Employer-assigned side steps' + SPB, 'An employer adds a side step.'), ('Add from Discover with AI off' + SPB, 'The same row, added by hand.')]) +
    uses(('p-rehearse', 'Rehearse'), ('p-pathway', 'Pathway'), ('p-homestates', 'Home')),
    ('p-pathway', 'Pathway'), ('p-rehearse', 'Rehearse'))

now('p-rehearse', 'Rehearse', 'Practice a hard conversation with Kitt playing the other person, then see what worked and what to try.',
    shots(shotimg('rehearse-card', '1 The offer in chat'), shotimg('rehearse-chat', '2 Practice opens with the scene line'), shotimg('debrief', '3 Debrief'), shotimg('rehearse-setup', 'Change, or a cold start, opens Set the scene')) +
    '<h2>Starting</h2>' + spec([('From a Kitt offer', 'Opens straight into practice with one scene line, Your first feedback talk with Dana, a former peer, and a Change link.'), ('From Pathway, Discover or Home', 'Opens Set the scene first.')]) + '<h2>The offer card</h2>' + spec([('Primary', 'Start practice, filled Spruce.'), ('Secondary', 'Save for later, tonal: a Sage Mist fill with a thin border. It becomes a side step.'), ('Decline', 'A close button in the corner, 44px, labeled No thanks.'), ('Narrow screens', 'The two buttons stack under about 360 wide.')]) +
    '<p class="note">An earlier version had one outline button and two links, which gave no clear first choice.</p>' +
    uses(('c-composer', 'Composer'), ('c-button', 'Button'), ('p-scene', 'Set the scene'), ('p-sidesteps', 'Side steps')),
    ('p-sidesteps', 'Side steps'), ('p-scout', 'Kitt chat'))

now('p-scout', 'Kitt chat', 'Kitt is one way into the same content. There is one conversation, opened from Home or from the Ask Kitt strip.',
    shots(shotimg('kitt-sheet-empty', 'Opened from Pathway'), shotimg('kitt-sheet-chat', 'After a check-in reply')) +
    grid3('Rules', [('One thread', 'Opening Kitt from another screen never starts a new chat.'), ('Kitt is plain text', 'Kitt\'s words are serif with no bubble. The person\'s words sit in a raised bubble.'), ('One question at a time', 'A reply says what to do or why, then asks one thing, with up to three quick answers.')]) +
    '<h2>Not built yet</h2>' + ktable(['Item', 'What it does'], [('Keep one message as a note' + SPB, 'Saves a line from the chat to Kept notes. Kitt never saves on its own.')]) +
    uses(('p-askkit', 'Ask Kitt strip and sheet'), ('c-composer', 'Composer'), ('p-privacy', 'Privacy and consent')),
    ('p-rehearse', 'Rehearse'), ('p-askkit', 'Ask Kitt strip and sheet'))

_vis = [('Home', 'After the check-in', 'Before that, the composer in the check-in is the way in'), ('Pathway, Discover, Insights, debrief', 'Yes', 'Above the tab bar'),
        ('Rehearse, reflection, starting point check', 'No', 'Practice and private writing stay uninterrupted'), ('AI off', 'No', 'No strip and no sheet')]
now('p-askkit', 'Ask Kitt strip and sheet', 'A slim paper strip above the tab bar. Tap it or pull it up and Kitt\'s Spruce sheet rises. Kitt has no tab.',
    shots(shotimg('pathway', 'Collapsed on Pathway'), shotimg('kitt-sheet-empty', 'Open')) +
    spec([('Strip', '64 tall, light paper with a torn edge. A 40px Sage Mist pill with a 1px Eucalyptus border, a 48px tap area and Kitt\'s avatar.'), ('Sheet', 'Top at 127px. Spruce with paper texture. Grab handle, Back to [place], past chats and New chat.'), ('Close', 'Back, the handle, the dimmed page, a swipe down, or Escape.'), ('Focus', 'Opening from the strip focuses Back. The sheet is a labeled dialog.'), ('Motion', '460 ms, cubic-bezier(.32,.72,0,1). No slide under reduced motion.')]) +
    '<h2>Where it shows</h2><div class="vis">' + ktable(['Screen', 'Strip', 'Why'], _vis) + '</div>' +
    '<p class="note">An earlier strip was a tall Spruce band. It competed with the screen above it, so Spruce now appears only once the sheet opens.</p>',
    ('p-scout', 'Kitt chat'), ('p-ai', 'AI on and off'))

now('p-ai', 'AI on and off', 'The organization turns AI on or off. With it off Kitt leaves and everything else still works.',
    shots(shotimg('home-checkin', 'AI on: Kitt\'s check-in'), shotimg('home-aioff', 'AI off: the app\'s own check-in with a note field')) +
    grid3('What changes', [('Same four tabs', 'Kitt was never a tab, so the bar does not move.'), ('The app asks', 'A leaf and Check-in replace Kitt. A note field replaces the composer.'), ('No strip, no sheet', 'Practice becomes the written Walkthrough.'), ('Privacy sheet', 'The row about messages reaching Kitt is hidden.'), ('Intro', 'Never mentions Kitt, and never offers the person the choice.')]),
    ('p-askkit', 'Ask Kitt strip and sheet'), ('p-onboarding', 'First run'))

now('p-homestates', 'Home', 'One stable Home. The Spruce area holds one check-in at a time, and the person\'s own work sits below the torn edge.',
    shots(shotimg('home-new', 'First day: one step to read'), shotimg('home-checkin', 'Before a talk'), shotimg('home-after', 'After the talk'), shotimg('home-skip', 'Skipped, with Undo'), shotimg('home-sidestep', 'Answered: Next up moves up, side step below'), shotimg('home-employer', 'An employer adds a pathway')) +
    spec([('Check-in', 'Kitt, one line of context, one question, two answers, the composer and Skip for now.'), ('Where replies happen', 'Answers and the composer open the Ask Kitt sheet. Home does not change until it closes.'), ('After', 'A small check-mark line, Next up with the Amber button, and the strip appears.'), ('Scores', 'None on Home. The Resilience score and the reason for a change live on Insights.'), ('Employer pathway', 'A one-row notice that never switches by itself.')]) +
    grid3('Rules', [('Every check-in is an offer', 'There is always a skip, with Undo.'), ('One Amber button', 'The main action of the moment, and nothing else.'), ('No pressure', 'No streaks and no count of days away.')]),
    ('p-states', 'Beyond the happy path'), ('p-assess', 'Starting point check'))

now('p-assess', 'Starting point check', 'Six statements, one for each work situation, then a score, a type and a place to start.',
    shots(shotimg('statements', 'Statements, three to a page'), shotimg('results', 'Results'), shotimg('insights', 'The same six areas later, on Insights')) +
    '<h2>The six areas</h2><p class="note">Giving feedback, Handling disagreements, Handing off work, Dealing with change, Staying calm and Speaking up. They are situations a team lead runs into, and they match the focus choices.</p>' +
    spec([('Results', 'Type and score, then a radar or bars, then Strongest and A good place to start.'), ('Type', 'One of five invented working styles, taken from the strongest area.'), ('Not a test', 'The scoring is our own and is not validated. Insights shows sample scores.')]),
    ('p-homestates', 'Home'), ('p-settings', 'Settings and Kept notes'))

now('p-onboarding', 'First run', 'Seven screens from hello to a pathway: Kitt, focus, two pages of statements, a short pause, results and the pathway choice.',
    shots(shotimg('intro-kitt', 'Kitt, and what is ahead'), shotimg('intro-focus', 'Up to three focus choices'), shotimg('statements', 'Six statements'), shotimg('results', 'Starting point'), shotimg('offer', 'Pick a pathway')) +
    grid3('Rules', [('Say how long', 'About two minutes, with the three steps named.'), ('Focus stays private', 'Picks only help suggest a pathway. The employer cannot see them.'), ('Same footer', 'The button, then Private to you. What does this mean?')]),
    ('p-ai', 'AI on and off'), ('p-scene', 'Set the scene'))

now('p-privacy', 'Privacy and consent', 'A short line where people write, and one sheet that holds the detail.',
    shots(shotimg('privacy', 'The one privacy sheet')) +
    spec([('Title', 'Private to you'), ('Row 1', 'Your employer cannot see your conversations, notes, reflections, check-in answers or focus areas.'), ('Row 2', 'They only see combined Resilience scores, overall and for the six areas, for groups of 7 or more people.'), ('Row 3, AI on only', 'Details that could identify you are removed before your messages reach Kitt.'), ('Row 4', 'You can delete your conversations and notes at any time, in Settings under Kept notes.'), ('Actions', 'Got it, then Privacy policy as a quiet link.')]) +
    grid3('Rules', [('One sheet', 'Every What does this mean? link and the Settings row open it.'), ('A short line in context', 'Private to you. What does this mean?'), ('Claims need the product behind them', 'This is a prototype. Storage and employer rules would have to match these words before it ships.')]) +
    '<h2>Not built yet</h2>' + ktable(['Item', 'Note'], [('Storage that matches the claim' + SPB, 'The prototype holds notes in memory.'), ('Privacy policy page' + SPB, 'The link shows a placeholder.')]) +
    uses(('c-sheet', 'Bottom sheet'), ('p-settings', 'Settings and Kept notes')),
    ('p-progress', 'Progress and completion'), ('p-empty', 'Empty and no results'))
