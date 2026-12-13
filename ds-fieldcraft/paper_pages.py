# Pages for the paper-and-nature direction. Executed by build.py (it shares build.py's helpers: page, spec, dd, ic, wash, btn, chip).
# Inputs: the app's src/assets/paper, and screenshots of the app in ds-fieldcraft/shots (made from src/dist/venture-mobile.single.html).
def _b64(path, mime):
    return 'data:%s;base64,%s' % (mime, base64.b64encode(open(path, 'rb').read()).decode())
def paper(fn, mime='image/webp'): return _b64(app('design/assets/paper/' + fn), mime)
def shotimg(name, alt, w=240):
    return '<figure class="shot" style="width:%dpx"><img src="%s" alt="%s" width="%d" loading="lazy"><figcaption>%s</figcaption></figure>' % (w, _b64(os.path.join(HERE, 'shots', name + '.webp'), 'image/webp'), alt, w, alt)
PH_FONT = ""   # Patrick Hand was dropped 2026-12-06; statements use Literata Display
PAPER_CSS = PH_FONT + """
.shot{margin:0;display:flex;flex-direction:column;gap:10px}.shot img{display:block;width:100%;height:auto;border-radius:22px;border:1px solid var(--line);box-shadow:0 6px 20px rgba(14,34,41,.12)}
.shot figcaption{font:400 13.5px/20px var(--font-sans);color:var(--ink2)}
.shots{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start;background:var(--stage);border:1px solid var(--line);border-radius:var(--r-xl);padding:32px}
.tz{position:relative;overflow:hidden;isolation:isolate;border-radius:16px;color:#FAF9F6;padding:22px 24px;min-height:150px;font:500 24px/1.25 var(--font-display)}
.tz::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--tx) 0 0/100% 100%;mix-blend-mode:screen}
.tz.eu{background:#395E56}.tz.sp{background:#0E2229}.tz small{display:block;margin-top:8px;font:400 14px/20px var(--font-sans)}
.edgedemo{display:block;width:100%;aspect-ratio:1200/137;background:var(--ed) center/100% 100% no-repeat;margin-top:-1px}
.edgebox{border-radius:16px;overflow:hidden;border:1px solid var(--line);background:#FAF9F6;flex:1 1 300px;min-width:0}
.edgebox .z{padding:20px 24px 4px;color:#FAF9F6;font:500 20px/1.3 var(--font-display)}.edgebox .z small{display:block;font:400 13px/18px var(--font-sans);opacity:.9;margin-bottom:8px}
.edgebox p{margin:0;padding:14px 24px 20px;font:400 14px/21px var(--font-sans);color:var(--ink2)}
.hw{font:400 27px/1.32 var(--font-display)}
.ctab{width:100%;border-collapse:collapse;font:400 14.5px/22px var(--font-sans)}.ctab th,.ctab td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--line)}.ctab th{font-weight:600;color:var(--ink)}
.ctab td.n{font-variant-numeric:tabular-nums;min-width:6em}.ctab td{vertical-align:top}
.mdemo{background:var(--stage);border:1px solid var(--line);border-radius:var(--r-xl);padding:28px 24px;display:flex;flex-direction:column;gap:14px;flex:1 1 280px;min-width:0}
.mdemo .bar{display:grid;grid-template-columns:1fr auto;gap:4px 12px;font:400 14.5px/20px var(--font-sans);color:var(--ink)}.mdemo .trk{grid-column:1/-1;height:6px;border-radius:3px;background:#E6EFEA;overflow:hidden}
.mdemo .trk i{display:block;height:100%;border-radius:3px;background:#3A5F56;transform-origin:left}
.mdemo.go .trk i{animation:mdb 800ms cubic-bezier(.22,.7,.2,1) calc(var(--i)*80ms) both}@keyframes mdb{from{transform:scaleX(0)}}
.mdemo .opt{display:flex;align-items:center;gap:14px;min-height:48px;padding:0 14px;border-radius:14px;border:1px solid #DCDAD4;background:#FFFCF5;color:#0E2229;font:400 16px/1.3 var(--font-sans);transition:background-color 200ms,border-color 200ms}
.mdemo .opt i{width:22px;height:22px;border-radius:50%;border:2px solid #3A5F56;display:grid;place-items:center;transition:background-color 200ms}
.mdemo .opt svg{width:12px;height:12px;fill:none;stroke:#FAF9F6;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:12;stroke-dashoffset:12}
.mdemo.go .opt.pick{background:#E3EAE7;border-color:#3A5F56;transition-delay:100ms}.mdemo.go .opt.pick i{background:#3A5F56;transition-delay:100ms}
.mdemo.go .opt.pick svg{stroke-dashoffset:0;transition:stroke-dashoffset 300ms cubic-bezier(.22,.7,.2,1) 180ms}
.mdemo .dots{display:flex;gap:6px}.mdemo .dots i{flex:1;height:4px;border-radius:2px;background:#9FBAB2;transition:flex-grow 300ms cubic-bezier(.22,.7,.2,1),background-color 300ms}
.mdemo .dots i.on{background:#0E2229}.mdemo .dots i.cur{flex-grow:2.4}
.mdemo .rep{align-self:flex-start}
@media (prefers-reduced-motion:reduce){.mdemo.go .trk i{animation:none}.mdemo .opt,.mdemo .opt i,.mdemo .dots i,.mdemo.go .opt.pick svg{transition:none}}
"""

def _L(hexc):
    r, g, b = [int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)
def _cr(l1, l2):
    a, b = max(l1, l2), min(l1, l2)
    return (a + .05) / (b + .05)
ALAB, INK = _L('#FAF9F6'), _L('#0E2229')
# Measured in headless Chromium from the app: the zone is rendered with its text hidden and the relative luminance of every pixel under the text is read.
# (label, text colour description, text luminance, lightest 1% / typical of the background, size note)
def blend(a, hexbg_lum): return a * ALAB + (1 - a) * hexbg_lum
HOME_MAX, HOME_MEAN = 0.0221, 0.0149      # Home Spruce zone, crumple screened over #0E2229
WELCOME_MAX, WELCOME_MEAN = 0.0206, 0.0142
rows = [
    ('Home zone: greeting and Kitt message', 'Alabaster #FAF9F6 on Spruce #0E2229 with the crumple screened over it', _cr(ALAB, HOME_MAX), _cr(ALAB, HOME_MEAN), 'AA for all text'),
    ('Home zone: Next up meta line (90% opacity)', 'Alabaster at 90% over the same zone', _cr(blend(.9, HOME_MAX), HOME_MAX), _cr(blend(.9, HOME_MEAN), HOME_MEAN), 'AA for all text'),
    ('Assessment welcome and result zone', 'Alabaster on Spruce #0F2129 with the crumple', _cr(ALAB, WELCOME_MAX), _cr(ALAB, WELCOME_MEAN), 'AA for all text'),
]
wash_rows = [('Terracotta', .27417, .48896), ('Slate', .29249, .51612), ('Blush', .43731, .62245)]
def fmt(x): return '%.1f:1' % x
ctab = ('<div style="overflow-x:auto;margin-bottom:24px"><table class="ctab"><thead><tr><th>Where</th><th>Text on background</th><th>Worst case</th><th>Typical</th><th>Result</th></tr></thead><tbody>%s</tbody></table></div>'
        % ''.join('<tr><td>%s</td><td>%s</td><td class="n">%s</td><td class="n">%s</td><td>%s</td></tr>' % (a, b, fmt(c), fmt(d), e) for a, b, c, d, e in rows))
wtab = ('<div style="overflow-x:auto;margin-bottom:24px"><table class="ctab"><thead><tr><th>Wash header</th><th>Spruce ink on the darkest 1%%</th><th>On the average</th><th>Texture changes the average by</th></tr></thead><tbody>%s</tbody></table></div>'
        % ''.join('<tr><td>%s</td><td class="n">%s</td><td class="n">%s</td><td>%s</td></tr>' % (n, fmt(_cr(l1, INK)), fmt(_cr(l2, INK)), d) for (n, l1, l2), d in zip(wash_rows, ['about 3%', 'about 4%', 'about 4%'])))

PAGES.append(page('paper', 'Foundations', 'Paper and texture', 'Two places use a photographed paper texture: the dark Spruce zone at the top of Home and the assessment, and the header art on content cards. Everything else stays flat.',
    '<h2>Spruce zone <small>Built on Home and the starting point check</small></h2><div class="shots" style="gap:20px"><div class="tz sp" style="--tx:url(%s);flex:1 1 280px;min-width:0">Good morning, Dana<small>Crumple photo, screen blend, over Spruce #0E2229.</small></div><div class="tz eu" style="flex:1 1 280px;min-width:0">One question at a time<small>The question zone is Spruce with the same texture.</small></div></div>' % paper('spruce-texture.webp') +
    '<p class="note">The texture is light and shade only. It lifts the zone by about 0.01 of relative luminance, so the zone still reads as Spruce and text stays above 13:1.</p>'
    '<h2>Card headers <small>Built on every card except small thumbnails</small></h2><div class="washrow">%s</div>' % ''.join('<div class="wcard"><div style="height:150px;position:relative">%s<span style="position:absolute;inset:0;background:url(%s) 30%% 40%%/220%% auto;mix-blend-mode:multiply;opacity:.55;pointer-events:none"></span></div><div class="info"><b style="color:var(--ink);font:600 15px var(--font-sans)">%s</b><span>%s</span></div></div>' % (wash(k, f, 272, 150, True), paper('crumple-soft.webp'), n, d) for k, f, n, d in [('terracotta', 'a', 'Terracotta', 'Courses and skills'), ('slate', 'b', 'Slate', 'Reads and breathing'), ('blush', 'a', 'Blush', 'Meditation and activities')]) +
    '<p class="note">A faint crumple photo multiplies over the wash. Each card shows a different crop, chosen from its title, so the same card always looks the same. It is hidden on the featured card.</p>'
    '<h2>Contrast on texture <small>Measured in the app</small></h2><p class="note">Measured in headless Chromium with the text hidden, so every pixel behind the text counts. Worst case uses the lightest 1%% of pixels. Not measured on a device screen.</p>%s%s' % (ctab, wtab) +
    '<h2>Guardrails</h2><div class="grid g3">%s</div>' % ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % x for x in [
        ('Texture is never information', 'It carries no meaning. Remove it and every screen still works and reads the same.'),
        ('No text on the wash art', 'Titles and tags sit on the pale body of the card. If text ever lands on a header, check it against the worst case above.'),
        ('Dark mode is specified, not built', 'The dark page and card colors are defined, but the textures are not adapted for them yet. Until they are, paper surfaces stay as they are.')]),
    prev=('wash', 'Wash and grain'), nxt=('edges', 'Torn edges')))

PAGES.append(page('edges', 'Foundations', 'Torn edges', 'A torn paper edge finishes the Spruce zone at the top of a screen. It is a photograph of torn paper, with the paper color at the bottom.',
    '<div class="shots" style="gap:20px"><div class="edgebox"><div class="z" style="background:#0E2229"><small>Home</small>Home edge</div><span class="edgedemo" style="--ed:url(%s)"></span><p>Spruce zone #0E2229, over Alabaster. Used once, under the check-in.</p></div>' % paper('home-edge.webp') +
    '<div class="edgebox"><div class="z" style="background:#0F2129"><small>Starting point check</small>Questions and results</div><span class="edgedemo" style="--ed:url(%s)"></span><p>Spruce zone #0F2129.</p></div></div>' % paper('edge-spruce.webp') +
    spec([('Source', 'Torn-paper photographs by Matt Lane on Unsplash, cut to a transparent bottom. Credited in Settings.'), ('Size', 'About 15 to 25 KB each as WebP, full width, about 12% of the width tall.'), ('Match rule', 'The zone color must equal the top row of its edge image: #0F2129 for the Spruce edge'), ('Motion', 'The edge never changes shape or reveals. It moves with its sheet: it travels with the Ask Kitt sheet and fades under reduced motion.'), ('Files', 'The Home edge is home-edge-cut.webp. The Ask Kitt strip has its own leveled tear, strip-edge.webp.')]) +
    '<h2>Guardrails</h2><div class="grid g3">%s</div>' % ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % x for x in [
        ('One edge per zone', 'It ends the top zone. The Ask Kitt strip adds one small tear at the bottom. Nothing else on the screen is torn.'),
        ('Content never crosses the edge', 'Text and buttons stay fully inside the zone or fully below the edge.'),
        ('No drawn tears', 'Do not recreate the edge with a path or a mask. Use the photographed asset so the fibers look right.')]),
    prev=('paper', 'Paper and texture'), nxt=('sprig', 'Sprigs')))



# ---------- patterns ----------
def shots(*items): return '<div class="shots">%s</div>' % ''.join(items)
def rules3(rs): return '<h2>Rules</h2><div class="grid g3">%s</div>' % ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % x for x in rs)



PAGES.append(page('p-settings', 'Pattern', 'Settings and Kept notes', 'The top bar button opens Settings. It holds Kept notes, how privacy works, a replay of the intro, and Credits.',
    shots(shotimg('settings', 'Settings'), shotimg('kept', 'Kept notes with three notes'), shotimg('kept-empty', 'Empty state with the fern'), shotimg('credits', 'Credits')) +
    rules3([('Opens from the top bar', 'Settings opens from the button in the top bar, the same on every tab. Back returns to where you were.'), ('Delete is deliberate', 'A note\'s menu reveals Delete for good as a separate, labeled button. Nothing deletes on a swipe.'), ('Full credits', 'Credits lists the Unsplash photographers, Lucide, Instrument Sans, and Literata under SIL OFL.')]),
    prev=('p-assess', 'Starting point check'), nxt=('p-fold', 'Reflection and fold and keep')))

PAGES.append(page('p-fold', 'Pattern', 'Reflection and fold and keep', 'A short reflection ends by folding the note and sealing it in an envelope. It shows that the note goes somewhere private, and it can be skipped.',
    shots(shotimg('reflect', 'Three prompts, one button'), shotimg('fold-1', 'The sheet folds in thirds'), shotimg('fold-2', 'It slides into the envelope'), shotimg('fold-3', 'The flap seals and the note is kept')) +
    '<h2>Timing</h2>' + spec([('First time', 'About 2.4 seconds.'), ('After that', 'About 1.2 seconds.'), ('Skip', 'Tap anywhere to jump to the sealed state. The note is saved the moment you tap Fold and keep.'), ('Reduced motion', 'No fold. The sealed envelope crossfades in over 200 ms.')]) +
    rules3([('Saved before it animates', 'The note is stored right away. The animation is only a confirmation.'), ('Say it plainly', 'After sealing: Your note is folded and stored in kept notes. Then Back to Home, or Open kept notes.'), ('Match the privacy line to the truth', 'The line beside the envelope is only accurate if notes are stored on the device. The prototype does not verify that.')]),
    prev=('p-settings', 'Settings and Kept notes'), nxt=('p-micro', 'Microinteractions')))

MICRO_DEMO = ('<div class="stage" style="gap:20px;align-items:stretch">'
    '<div class="mdemo go" id="md-q"><b>Answer and check</b><div class="dots" aria-hidden="true"><i class="on"></i><i class="on cur"></i><i></i><i></i></div><div class="opt">%s Rarely true</div><div class="opt pick"><i><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.5l2.5 2.5 4.5-5"/></svg></i> Sometimes true</div>%s</div>'
    '<div class="mdemo go" id="md-b"><b>Result bars fill in turn</b>%s%s</div></div>') % (
    '<i></i>', '<button class="btn-s rep" data-play="#md-q">%s Replay</button>' % ic('play'),
    ''.join('<div class="bar" style="--i:%d"><span>%s</span><b>%d</b><div class="trk"><i style="width:%d%%"></i></div></div>' % (i, n, v, v) for i, (n, v) in enumerate([('Giving feedback', 75), ('Handling disagreements', 90), ('Staying calm', 30), ('Handing off work', 45)])),
    '<button class="btn-s rep" data-play="#md-b">%s Replay</button>' % ic('play'))
PAGES.append(page('p-micro', 'Pattern', 'Microinteractions', 'Motion that gives feedback or orientation, and nothing else. Six moments in the main flow are built. Every one has a reduced-motion version.',
    '<h2>Try two of them</h2>' + MICRO_DEMO + '<p class="note">Everything here uses the motion tokens on the Motion page, and each plays once.</p>'
    '<h2>The six moments <small>Built in the app</small></h2><div style="overflow-x:auto;margin-bottom:24px"><table class="ctab" style="min-width:820px"><thead><tr><th>Moment</th><th>What moves</th><th>Timing</th><th>Reduced motion</th></tr></thead><tbody>'
    '<tr><td>Question and answer</td><td>The chosen number fills and its label shows under the row. Statements not in focus dim.</td><td class="n">500 ms in, 300 ms out, 200 and 300 ms fill and check, 450 ms before the next question</td><td>200 ms crossfade. No draw, no pause.</td></tr>'
    '<tr><td>Page progress</td><td>The bar for the current page of statements fills.</td><td class="n">300 ms</td><td>No transition.</td></tr>'
    '<tr><td>Result bars</td><td>The score counts up, then the radar draws in or the bars grow.</td><td class="n">800 ms each, 80 ms apart</td><td>Bars shown full.</td></tr>'
    '<tr><td>Kitt\'s follow-up into Next up</td><td>The follow-up leaves, Kitt\'s answer and Next up come in, and Continue fades in last.</td><td class="n">300 ms out, 300 ms in, 80 ms steps</td><td>200 ms crossfade.</td></tr>'
    '<tr><td>Score change with its reason</td><td>Once per session, the bar grows and its number ticks, then one line says why.</td><td class="n">400 ms wait, 1.1 s sweep, 300 ms fade</td><td>Final state at once.</td></tr>'
    '<tr><td>Fold and keep</td><td>The sheet folds, slides into the envelope and seals.</td><td class="n">2.4 s first time, 1.2 s after, tap to skip</td><td>Sealed envelope crossfades in over 200 ms.</td></tr></tbody></table></div>'
    '<h2>Also built in the pathway</h2><p class="note">The pin bobs and the ripple repeats three times, then they stop. The burst when a step is done plays once, small and faint.</p>' +
    rules3([('Motion is feedback, orientation or warmth', 'If it is none of those, leave it out.'), ('Nothing delays a task', 'The next screen, the tap target and the final text are available at once. Anything over 600 ms can be skipped by tapping.'), ('Left out on purpose', 'Confetti, streak effects, typewriter text, parallax from device motion, Amber pulses, and ambient loops.')]) +
    '<p class="note">Checked in headless Chromium, not on a device.</p>',
    prev=('p-fold', 'Reflection and fold and keep'), nxt=('principles', 'Five principles')))
