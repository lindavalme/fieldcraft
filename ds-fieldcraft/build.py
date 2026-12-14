#!/usr/bin/env python3
"""Build the Fieldcraft design system site into dist/index.html (single file, no network).
Inputs: the Fieldcraft app's src/styles/base.css (the one token source), icons-lucide.js, fonts and logomark. Nothing else.
Usage: python3 build.py [APP_ROOT]   (APP_ROOT defaults to the staged copy of the app)"""
import base64, os, re, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
APP = sys.argv[1] if len(sys.argv) > 1 else '/mnt/user-data/uploads/case-study-waypoint-mobile'
def app(p): return os.path.join(APP, p)
def rd(p): return open(p, encoding='utf-8').read()

# ---------- inputs ----------
tokens = rd(app('src/styles/base.css'))
icons_js = rd(app('design/icons-lucide.js'))
logo = rd(app('ds-casestudy/fieldcraft-logomark.svg')) if os.path.exists(app('ds-casestudy/fieldcraft-logomark.svg')) else rd(app('design/assets/logo/fieldcraft-logomark.svg'))
logo_inner = re.search(r'<g id="logomark">(.*)</g>', logo, re.S).group(1)
logo_inner = re.sub(r'fill="[^"]*"', '', logo_inner)
LOGO = '<svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">' + logo_inner + '</svg>'

def ramp(name):
    steps = re.findall(r'--%s-(\d+):(#[0-9A-Fa-f]{6})' % name, tokens)
    return [(a, b.upper()) for a, b in steps]
RAMPS = [
    ('spruce', 'Ink, inverse surfaces', '900', ramp('spruce')),
    ('amber', 'The one focal action', '500', ramp('amber')),
    ('eucalyptus', 'Progress, links, tags', '900', ramp('eucalyptus')),
    ('ember', 'Warm accents, errors', '800', ramp('ember')),
    ('lagoon', 'Cool accents', '700', ramp('lagoon')),
]

def font(fam, wt, fn):
    b = base64.b64encode(open(app('design/assets/fonts/' + fn), 'rb').read()).decode()
    return '@font-face{font-family:"%s";font-weight:%d;font-style:normal;font-display:swap;src:url(data:font/woff;base64,%s) format("woff")}' % (fam, wt, b)
FONTS = '\n'.join([
    font('Instrument Sans', 400, 'InstrumentSans-Regular.woff'), font('Instrument Sans', 500, 'InstrumentSans-Medium.woff'),
    font('Instrument Sans', 600, 'InstrumentSans-SemiBold.woff'), font('Instrument Sans', 700, 'InstrumentSans-Bold.woff'),
    font('Literata', 400, 'Literata-Regular.woff'), font('Literata', 500, 'Literata-Medium.woff'),
    font('Literata Display', 500, 'LiterataDisplay-Medium.woff'), font('Literata Display', 600, 'LiterataDisplay-SemiBold.woff'),
    font('Literata Display', 700, 'LiterataDisplay-Bold.woff'),
])

# ---------- small helpers ----------
def ic(n, cls=''): return '<i data-ic="%s"%s></i>' % (n, (' class="%s"' % cls) if cls else '')
def cr(fg, bg, large=False): return '<span class="cr" data-fg="%s" data-bg="%s"%s></span>' % (fg, bg, ' data-large="1"' if large else '')
_uid = [0]
HUE = {'terracotta': '#C47A5A', 'slate': '#7B96A4', 'blush': '#D9A7A0'}
def wash(kind, flow='a', w=272, h=153, grain=True):
    """Card header: pigment strongest at one edge, fading to bare Alabaster. See the Wash and grain page."""
    _uid[0] += 1; g = 'wg%d' % _uid[0]; hue = HUE[kind]
    return ('<svg viewBox="0 0 %d %d" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
            '<linearGradient id="%s" x1="0" y1="0.15" x2="1" y2="0.7">'
            '<stop offset="0" stop-color="%s"/><stop offset=".42" stop-color="%s" stop-opacity=".68"/>'
            '<stop offset=".74" stop-color="%s" stop-opacity=".28"/><stop offset="1" stop-color="%s" stop-opacity="0"/></linearGradient></defs>'
            '<rect width="%d" height="%d" fill="#FAF9F6"/>'
            '<rect x="-24" y="-24" width="%d" height="%d" fill="url(#%s)" filter="url(#flow-%s)"/>%s</svg>'
            % (w, h, g, hue, hue, hue, hue, w, h, w + 48, h + 48, g, flow,
               ('<rect width="%d" height="%d" filter="url(#paper-grain)"/>' % (w, h)) if grain else ''))

def dd(do_pv, do_txt, dont_pv, dont_txt):
    return ('<div class="dd"><figure class="do"><div class="pv">%s</div><figcaption><b>%s Do</b>%s</figcaption></figure>'
            '<figure class="dont"><div class="pv">%s</div><figcaption><b>%s Don\'t</b>%s</figcaption></figure></div>'
            % (do_pv, ic('check'), do_txt, dont_pv, ic('close'), dont_txt))

def spec(rows):
    return '<dl class="spec">' + ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'
def sw(c): return '<span class="sw" style="background:%s"></span>' % c

def page(pid, eyebrow, title, lede, body, prev=None, nxt=None):
    nav = ''
    if prev or nxt:
        nav = '<div class="pagenav">%s%s</div>' % (
            ('<a href="#%s">%s<span><small>Previous</small>%s</span></a>' % (prev[0], ic('back'), prev[1])) if prev else '<span></span>',
            ('<a href="#%s"><span style="text-align:right"><small>Next</small>%s</span>%s</a>' % (nxt[0], nxt[1], ic('arrow'))) if nxt else '')
    return ('<section class="page" id="p-%s"><p class="eyebrow">%s</p><h1>%s</h1><p class="lede">%s</p>%s%s</section>'
            % (pid, eyebrow, title, lede, body, nav))

# ---------- component snippets (reused by pages, index and patterns) ----------
def btn(label, kind='primary', cls='', icon=None, dis=False):
    return '<button class="fc-btn %s %s"%s>%s%s</button>' % (kind, cls, ' disabled' if dis else '', ic(icon) if icon else '', label)

def tag(t): return '<span class="fc-tag">%s</span>' % t
def chip(t, on=False, cls='', icon=None):
    return '<button class="fc-chip %s%s">%s%s</button>' % (cls, ' on' if on else '', ic(icon) if icon else '', t)

KINDS = {'Course': ('terracotta', 'a', 'watch', '18 min'), 'Short Read': ('slate', 'b', 'read', '5 min'), 'Activity': ('blush', 'a', 'sprout', '10 min')}
def card(kind='Course', title='Say no without losing the room', cls='', flow=None):
    k, f, icn, mins = KINDS[kind]
    return ('<article class="fc-card %s"><div class="hd">%s</div><div class="bd"><span class="ty">%s</span><h4 class="tt">%s</h4>'
            '<div class="ft"><span>%s%s</span><span>%s</span></div></div></article>'
            % (cls, wash(k, flow or f), kind, title, ic(icn), mins, ic('bookmark')))

BUBBLES = ('<svg class="art" viewBox="0 0 130 228" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">'
           '<g fill="#3A5F56" fill-opacity=".95"><ellipse cx="60" cy="86" rx="40" ry="26"/><path d="M42 106 q-8 14 -20 18 q16 2 28 -8z"/></g>'
           '<g fill="#E6EFEA" fill-opacity=".92"><ellipse cx="86" cy="128" rx="40" ry="26"/><path d="M108 148 q8 14 20 18 q-16 2 -28 -8z"/></g>'
           '<ellipse cx="73" cy="107" rx="22" ry="12" fill="#3A5F56" opacity=".55"/></svg>')
def hero_rehearse():
    return ('<div class="fc-hero rehearse"><span class="ptag">%s Rehearse with Kitt</span><h4>Practice a hard conversation</h4><p>Then get feedback.</p>%s%s</div>'
            % (ic('message'), btn('Start', 'focal'), BUBBLES))
def hero_next():
    return ('<div class="fc-hero next"><span class="over">Next up</span><h4 style="max-width:none">Set a boundary with a colleague</h4>'
            '<div class="meta">%s Step 4 of 7 · 12 min</div><div class="fc-prog"><i style="width:57%%"></i></div>%s</div>'
            % (ic('route'), btn('Continue', 'focal', 'block')))

def composer(text=None, long=False, focus=False, send=True):
    ta = '<div class="ta ph">Message Kitt</div>' if not text else '<div class="ta">%s<span class="caret"></span></div>' % text
    return ('<div class="fc-comp%s">%s<button class="ib" aria-label="Dictate">%s</button><span class="send%s" role="img" aria-label="Send">%s</span></div>'
            % (' is-focus' if focus else '', ta, ic('mic'), '' if send else ' off', ic('up')))

TABS5 = [('home', 'Home'), ('route', 'Pathway'), ('trend', 'Insights'), ('compass', 'Discover')]   # four tabs, with AI on or off. Kitt is not a tab.
def tabs(active='home', ai=True, cls=''):
    items = TABS5
    return '<nav class="fc-tabs" aria-label="Main">%s</nav>' % (''.join(
        '<button class="fc-tab%s"%s>%s%s</button>' % (' on' if i == active else '', ' aria-current="page"' if i == active else '', ic(i), l) for i, l in items))

def topbar(): return '<div class="fc-bar"><div class="lock"><span class="tile">%s</span><span class="nm">Fieldcraft</span></div><span class="fc-av">S</span></div>' % LOGO

def metric(label='learned this week', val='1.5', unit='hrs', delta='', pct=0, cls=''):
    ico = 'clock' if ('finish' in label or 'left' in label) else 'trend'
    return ('<div class="fc-metric %s"><span class="mi">%s</span><span class="v">%s %s</span><span class="l">%s</span></div>' % (cls, ic(ico), val, unit, label))

def step(state, ty, title, meta, btn_html=''):
    node = {'done': ic('check'), 'now': ic('pin'), 'next': ''}[state]
    return ('<div class="fc-step"><span class="fc-node %s">%s</span><div class="fc-scard %s"><span class="ty">%s</span><h4 class="tt">%s</h4><span class="mt">%s</span>%s</div></div>'
            % (state, node, state if state != 'next' else '', ty, title, meta, btn_html))

def phone(inner, dock='', stat=True, cls=''):
    return ('<div class="phone %s">%s<div class="body">%s</div>%s</div>'
            % (cls, '<div class="stat"><span>9:41</span><span></span></div>' if stat else '', inner, ('<div class="dock">%s</div>' % dock) if dock else ''))

# ---------- component pages ----------
LIVE = {'c-button': [('Button', 'Spruce, Amber and the card variants. Try each prop.'), ('TextLink', 'The quiet text action.'), ('IconButton', 'Icon only, with a required label.'), ('Pill', 'The reply choice in a Kitt check-in.'), ('Chip', 'Choose or filter.'), ('TabButton', 'A row of views on a screen.'), ('Row', 'A full-width row to choose.')]}
def live_block(pid):
    if pid not in LIVE: return ''
    out = '<h2>Live components</h2><p class="hint-live">These are the real components from src/components, mounted with the app\'s CSS. The controls use the props listed in design/components.json.</p>'
    for name, note in LIVE[pid]:
        out += '<h3 style="margin:24px 0 4px;font:600 17px var(--font-sans)">%s</h3><p class="note" style="margin:0 0 8px">%s</p><div data-live-component="%s"></div>' % (name, note, name)
    return out

def comp_page(pid, title, lede, stage, dopair, specrows, note, states=None, prev=None, nxt=None, stage_cls=''):
    body = '<div class="stage %s" data-live>%s</div>' % (stage_cls, stage) + live_block(pid)
    if states: body += '<h2>States</h2><p class="hint-live">These are fixed examples. The row above responds to hover, press and tap.</p><div class="stage %s" data-static>%s</div>' % (stage_cls, states)
    body += '<h2>Do and don\'t</h2>' + dd(*dopair)
    body += '<h2>Specification</h2>' + spec(specrows)
    body += '<h2>Usage</h2><p class="note">%s</p>' % note
    return page(pid, 'Component', title, lede, body, prev, nxt)

def cell(inner, label): return '<div class="cell">%s<small>%s</small></div>' % (inner, label)

PAGES = []
COMP_GROUPS = [
    ('Actions and input', [('c-button', 'Button'), ('c-chip', 'Chip and tag'), ('c-search', 'Search field'), ('c-segmented', 'Segmented control'), ('c-composer', 'Composer')]),
    ('Containers', [('c-card', 'Washed card'), ('c-hero', 'Hero card'), ('c-metric', 'Metric card'), ('c-row', 'List row'), ('c-sheet', 'Bottom sheet')]),
    ('Navigation', [('c-nav', 'Bottom nav'), ('c-topbar', 'Top bar'), ('c-step', 'Pathway step'), ('c-dots', 'Carousel rail')]),
    ('Conversation', [('c-bubbles', 'Chat bubbles'), ('c-hint', 'Hint note'), ('c-persona', 'Persona row')]),
    ('Feedback and media', [('c-progress', 'Progress'), ('c-player', 'Audio and video'), ('c-toast', 'Toast'), ('c-banner', 'Banner'), ('c-loading', 'Loading'), ('c-empty', 'Empty state')]),
]
COMP_ORDER = [c for _, g in COMP_GROUPS for c in g]
def nb(pid):
    ids = [c[0] for c in COMP_ORDER]; i = ids.index(pid)
    return (ids[i-1], COMP_ORDER[i-1][1]) if i > 0 else ('components', 'All components'), (ids[i+1], COMP_ORDER[i+1][1]) if i < len(ids)-1 else ('p-pathway', 'Pathway')


# Button
PAGES.append(comp_page('c-button', 'Button', 'Spruce is the default button. Amber is used once per screen, for the main action.',
    '<div class="row" style="gap:16px">%s%s%s%s</div>' % (btn('Continue', 'primary'), btn('Save for later', 'secondary', icon='bookmark'), btn('Rehearse', 'primary', icon='message'), btn('Not now', 'secondary')) +
    '<div class="stage dark" style="padding:24px;border-radius:20px;flex:none"><div class="row" style="gap:16px">%s%s</div></div>' % (btn('Start', 'focal'), btn('Skip', 'inverse')),
    ('<div style="background:#fff;border-radius:24px;padding:20px;width:290px;display:flex;flex-direction:column;gap:12px;box-shadow:var(--elev-2);color:#0E2229"><b style="font:600 17px var(--font-display)">Set a boundary</b>%s%s</div>' % (btn('Continue', 'primary', 'block'), btn('Not now', 'secondary', 'block')),
     'One primary per surface. Spruce on light surfaces, Amber with Spruce ink on dark ones.',
     '<div style="background:#fff;border-radius:24px;padding:20px;width:290px;display:flex;flex-direction:column;gap:12px;box-shadow:var(--elev-2);color:#0E2229"><b style="font:600 17px var(--font-display)">Set a boundary</b>%s%s</div>' % (btn('Continue', 'primary', 'block'), btn('Start', 'focal', 'block')),
     'Never put an Amber and a Spruce primary button on the same surface. Amber is for the main action on a screen, not a style option.'),
    [('Placement', 'Stack by default: full width, primary on top, secondary below. Side by side only for two short labels on one card or row, with the primary on the left and the secondary on the right. Below 360 wide, side by side stacks again with the primary on top'), ('Height', '48 default, 40 compact'), ('Hit target', '44 minimum, even at 40'), ('Radius', 'Pill, 999'), ('Type', 'Instrument Sans 600, 15.5/20 (14.5/20 compact)'),
     ('Primary', sw('#0E2229') + ' Spruce fill, ' + sw('#FAF9F6') + ' Alabaster ink ' + cr('#FAF9F6', '#0E2229')),
     ('Focal', sw('#F59E0B') + ' Amber fill, Spruce ink ' + cr('#0E2229', '#F59E0B')),
     ('Secondary', 'White fill, 16% border, Spruce ink'), ('Disabled', sw('#E2E3E4') + ' fill, ' + sw('#676C70') + ' ink ' + cr('#676C70', '#E2E3E4')), ('Hover', 'Pointer devices only. Spruce lightens with a 14% white overlay (Alabaster text 10.1:1); Amber and Secondary darken with a 6% Spruce overlay (Spruce text 6.9:1 and 14.6:1)'),
     ('Pressed', 'Scales to 0.98 in 100ms, plus a deeper overlay: 22% white on Spruce (7.6:1), 10% Spruce on Amber (6.4:1) and Secondary (13.5:1)'),
     ('Ripple', 'A soft circle in the label color spreads from the tap point, 450ms, 16% opacity. Built in the app and on this page'),
     ('Motion off', 'With reduced motion on, the scale and the ripple are removed. Hover and pressed overlays stay')],
    'Stack by default. Side by side is for two short labels on one card or row, primary left and secondary right, and it stacks again below 360 wide with the primary on top. A text link never sits beside a button in a row. Pair a primary with a secondary, never two primaries. Use Amber at most once per screen. If the hero card has an Amber button, nothing else on that screen is Amber. Labels are verbs of one or two words. Primary buttons carry no arrow. One was tried and removed, because it did not suit labels like Got it.',
    states='<div class="cell">%s<small>Default</small></div><div class="cell">%s<small>Hover</small></div><div class="cell">%s<small>Pressed, scale .98</small></div><div class="cell">%s<small>Focus</small></div><div class="cell">%s<small>Disabled</small></div><div class="cell">%s<small>Compact, 40</small></div>' % (
        btn('Continue', 'primary'), btn('Continue', 'primary', 'is-hover'), btn('Continue', 'primary', 'is-pressed'), btn('Continue', 'primary', 'is-focus'), btn('Continue', 'primary', dis=True), btn('Continue', 'primary', 'sm')) +
        '<div class="cell">%s<small>Amber hover</small></div><div class="cell">%s<small>Secondary hover</small></div><div class="cell"><span class="on-dark-chip">%s</span><small>Inverse hover</small></div>' % (btn('Start', 'focal', 'is-hover'), btn('Save', 'secondary', 'is-hover'), btn('Skip', 'inverse', 'is-hover')) +
        '<div class="cell">%s<small>Tap or click for the ripple</small></div>' % btn('Try the ripple', 'primary'),
    prev=('components', 'All components'), nxt=nb('c-button')[1]))

# Chip and tag
rainbow = ''.join('<span class="fc-tag" style="background:%s;color:%s">%s</span>' % (b, f, t) for t, b, f in
                  [('Course', '#F27B33', '#fff'), ('Short Read', '#5EB1B1', '#fff'), ('Activity', '#9A6ED7', '#fff'), ('Skill', '#FFC935', '#0E2229')])
PAGES.append(comp_page('c-chip', 'Chip and tag', 'Chips let people choose. Tags only label. Both are rounded, but only chips can be tapped.',
    '<div class="cell"><div class="row">%s%s%s</div><small>Choice chips, single select</small></div><div class="cell"><div class="row">%s%s%s%s</div><small>Category tags, one color set</small></div>' % (
        chip('All', True), chip('Courses'), chip('Short Reads'), tag('Course'), tag('Short Read'), tag('Activity'), tag('Meditation')),
    ('<div class="row" style="justify-content:center">%s%s%s</div>%s' % (chip('Leader', True), chip('Contributor'), chip('New learner'), '<span class="cap">One selected, inverse fill</span>'),
     'A selected chip is dark with light text. Every tag uses the same light green fill and dark green text.',
     '<div class="row" style="justify-content:center;max-width:300px">%s</div><span class="cap">A color per category</span>' % rainbow,
     'Color-coding by category clashes with status colors and the card washes. The wash already shows the type.'),
    [('Chip height', '40, hit target 44'), ('Chip type', 'Instrument Sans 500, 14.5/20'), ('Chip selected', sw('#0E2229') + ' Spruce fill, Alabaster ink'),
     ('Tag fill', sw('#E6EFEA') + ' Sage Mist'), ('Tag ink', sw('#3A5F56') + ' Eucalyptus ' + cr('#3A5F56', '#E6EFEA')), ('Tag type', 'Instrument Sans 600, 12.5/22'), ('Hover', 'Pointer only, 5% ink overlay'), ('Press', 'Scale 0.98, 8% ink overlay'), ('Selecting', 'Tap a chip to select it; choice chips are single select')],
    'Use chips for filters and for the Quick starts row. Use a tag for the format only (Course, Short Read, Activity, Meditation, Skill). A tag is never tappable; if it needs to act, it is a chip.',
    states='%s%s%s%s%s' % (cell(chip('Default'), 'Default'), cell(chip('Hover', cls='is-hover'), 'Hover'), cell(chip('Pressed', cls='is-pressed'), 'Pressed'), cell(chip('Focus', cls='is-focus'), 'Focus'), cell(chip('Selected', True), 'Selected')),
    prev=nb('c-chip')[0], nxt=nb('c-chip')[1]))

# Washed card
bad_art = ('<div class="fc-card small"><div class="hd" style="background:repeating-linear-gradient(135deg,#C47A5A 0 2px,#EAD3C7 2px 9px)"></div>'
           '<div class="bd"><span class="ty">Course</span><h4 class="tt">Say no without losing the room</h4></div></div>')
bad_txt = ('<div class="fc-card small"><div class="hd" style="background:#C47A5A;padding:14px;color:#fff;font:600 20px/24px var(--font-display)">Say no without losing the room</div>'
           '<div class="bd"><span class="ty">Course</span></div></div>')
PAGES.append(comp_page('c-card', 'Washed card', 'The content card. A soft color wash on the inset cover shows the type, and the title sits on the pale area below.',
    '%s%s%s' % (card('Course', 'Say no without losing the room'), card('Short Read', 'Why the quiet ones know most', flow='b'), card('Activity', 'Two minutes to reset before a hard meeting')),
    ('<div style="display:flex">%s</div>' % card('Course', 'Say no without losing the room', 'small'),
     'Wash on the cover only. Title and meta stay on the pale lower part, 11:1 or better.',
     '<div style="display:flex;gap:10px;transform:scale(.8);transform-origin:center">%s%s</div>' % (bad_art.replace('small', 'small'), bad_txt),
     'No lines, patterns or illustration, and never text on the raw hue. Lines read as wood grain or scratches.'),
    [('Width', 'Rail card is the rail minus 4, so the next card only peeks'), ('Cover', 'Inset 16:9 wash with paper grain, 12 padding around it, 16 radius'), ('Radius', '24 on the card, 16 on the cover'), ('Body padding', '14 above the type line, 20 on the sides, 16 below'),
     ('Title', 'Literata Display 600, 21/26, two lines'), ('Format line', 'Instrument Sans 600, 12.5 caps, Eucalyptus ' + cr('#3A5F56', '#FFFFFF')),
     ('Footer', 'Duration and format icon only'), ('Elevation', 'Level 2 at rest, level 3 on hover'), ('Washes', 'Terracotta: Course, Skill. Slate: Short Read, Breathing. Blush: Meditation, Activity')],
    'A new item needs no new artwork: pick the wash for its type. Titles stop at two lines, so a very long name ends in an ellipsis instead of overlapping. Amber never appears in a standard card.',
    states='%s%s' % (cell(card('Course', 'Say no without losing the room'), 'Rest, level 2'), cell(card('Course', 'Say no without losing the room', 'hover'), 'Hover, level 3 (web preview)')),
    prev=nb('c-card')[0], nxt=nb('c-card')[1]))

# Hero
two_hero = '<div style="display:flex;flex-direction:column;gap:8px;width:250px;transform-origin:center"><div class="fc-hero" style="width:250px;padding:14px;height:78px;gap:0"><span class="over">Next up</span><h4 style="font-size:20px">Set a boundary</h4></div><div class="fc-hero" style="width:250px;padding:14px;height:78px;gap:0"><span class="over">Rehearse</span><h4 style="font-size:20px">Hard conversation</h4></div></div>'
PAGES.append(comp_page('c-hero', 'Hero card', 'The one dark card on a screen. It holds one idea and the screen\'s Amber button.',
    '<div class="stage" style="border:0;padding:0;background:none;gap:24px">%s%s</div>' % (hero_next(), hero_rehearse()),
    ('<div style="width:250px;display:flex;flex-direction:column;gap:8px"><div class="fc-hero" style="width:250px;padding:16px;gap:8px"><span class="over">Next up</span><h4 style="font-size:22px">Set a boundary</h4>%s</div><div class="fc-card small" style="width:250px"><div class="bd"><span class="ty">Short Read</span><h4 class="tt" style="font-size:17px">Why the quiet ones know most</h4></div></div></div>' % btn('Continue', 'focal', 'sm'),
     'One inverse hero per screen, with the Amber button. Everything else is a light surface.',
     two_hero, 'Never stack two dark hero cards. The second stops the first from standing out as the next step.'),
    [('Surface', sw('#0E2229') + ' Spruce'), ('Padding and radius', '24, 24'), ('Headline', 'Literata Display 600, 24/30'), ('Body', 'Instrument Sans 400, 15/22, ' + sw('#C4C8CA') + ' on Spruce ' + cr('#C4C8CA', '#0E2229')),
     ('Action', 'Focal button, Amber with Spruce ink'), ('Rehearse hero height', '228, art in the right 38%'), ('Art', 'Eucalyptus and Sage Mist bubbles, no Amber'), ('Amber budget', '5% of the viewport at most')],
    'Home uses its own Spruce area for the next step. The Rehearse hero keeps its two speech bubbles, but the artwork holds no Amber, so the button is the only Amber on the screen.',
    prev=nb('c-hero')[0], nxt=nb('c-hero')[1], stage_cls='left'))

# Composer
PAGES.append(comp_page('c-composer', 'Composer', 'Where the user talks to Kitt. The same pill in the chat and in Rehearse.',
    '%s%s' % (cell(composer(), 'Empty'), cell(composer('How do I tell my manager I am at capacity?', focus=True), 'Typing, focus')),
    ('<div style="display:flex;flex-direction:column;gap:12px">%s%s</div>' % (composer(), composer()),
     'Kitt chat and Rehearse use the same composer: same height, radius, shadow and send button.',
     '<div style="display:flex;flex-direction:column;gap:12px"><div class="fc-comp" style="border-radius:12px;width:358px"><div class="ta ph">Message Kitt</div><span class="send" style="background:#0E2229;color:#fff;border-radius:8px">%s</span></div>%s</div>' % (ic('up'), composer()),
     'A composer that looks different on each screen makes people think it works differently.'),
    [('Height', '56 minimum, grows to 5 lines'), ('Radius', '30, fixed (does not change as it grows)'), ('Fill', 'Card surface, raised on focus'), ('Border', '16% black; focus is the ink color'),
     ('Type', 'Instrument Sans 400, 16/24'), ('Mic', '44 target, 18 glyph'), ('Send', sw('#F59E0B') + ' Amber disc, Spruce arrow ' + cr('#0E2229', '#F59E0B')), ('Shadow', 'Level 2')],
    'Send turns Amber only when there is text; when empty it is gray. With AI off the Kitt composer does not exist, and Rehearse keeps its own because it is an exercise, not a chat. On the Spruce Kitt sheet the field stays white with a 1.5px border, and the send disc stays Amber.',
    states='%s%s%s' % (cell(composer(send=False), 'Empty, send off'),
        cell('<div class="fc-comp" style="align-items:flex-end"><div class="ta">I need to tell my manager that I am at capacity without sounding like I am not committed to the team and the project<span class="caret"></span></div><button class="ib" aria-label="Dictate">%s</button><span class="send">%s</span></div>' % (ic('mic'), ic('up')), 'Growing, stress case'), ''),
    prev=nb('c-composer')[0], nxt=nb('c-composer')[1]))

# Nav
PAGES.append(comp_page('c-nav', 'Bottom nav', 'Four tabs, the same with AI on or off. Kitt is not a tab: it opens from the Home check-in and the Ask Kitt strip.',
    '%s%s' % (cell(tabs('home', True), 'AI on'), cell(tabs('home', False), 'AI off')),
    (tabs('trend', False), 'Four equal columns. Kitt is reached from Home or from the Ask Kitt strip, so the bar never changes.',
     '<div class="fc-tabs">%s</div>' % ''.join('<button class="fc-tab%s" %s>%s%s</button>' % (' on' if l == 'Insights' else '', '', ic(i), l) for i, l in [('home', 'Home'), ('route', 'Pathway'), ('spark', 'Kitt'), ('trend', 'Insights'), ('compass', 'Discover')]),
     'Do not give Kitt a tab. Kitt starts conversations only on Home, so a permanent door elsewhere invites nudging and clutters the bar.'),
    [('Height', '62 plus the safe area (8 above the icon, 4 below the label)'), ('Tab', 'Icon 24, label 12.5/18 Instrument Sans 500'), ('Selected', 'Spruce, 600 label, 2.1 stroke, 3px bar on the top edge of the nav. Tapping a tab moves the selection and the bar'), ('Inactive', sw('#676C70') + ' Subtle ' + cr('#676C70', '#FFFFFF')), ('Hover', 'Label and icon darken to ink; pointer devices only'), ('Pressed', 'Scale to 0.98 for 100ms'),
     ('Order', 'Home, Pathway, Insights, Discover'), ('Under the Ask Kitt strip', 'Stays Alabaster, like every other screen. A Spruce nav was tested and not adopted (see Ask Kitt strip and sheet). The nav fades out while the Kitt sheet is open.')],
    'The selected state is carried by weight and the bar, not by color alone. Labels never truncate; the longest, Discover, fits at 12.5px in a 90px column.',
    states='%s%s%s%s' % (cell(tabs('home', True), 'Home selected'), cell(tabs('route', True), 'Pathway selected'), cell(tabs('trend', True), 'Insights selected'), cell(tabs('compass', True).replace('class="fc-tab"', 'class="fc-tab is-hover"', 1), 'Discover selected, Home hovered')),
    prev=nb('c-nav')[0], nxt=nb('c-nav')[1]))

# Top bar
extra_bar = '<div class="fc-bar"><div class="lock"><span class="tile">%s</span><span class="nm">Fieldcraft</span></div><div class="row" style="gap:6px">%s<span class="fc-av">S</span></div></div>' % (LOGO, '<span class="fc-btn circ secondary" style="width:36px;height:36px">%s</span>' % ic('search'))
PAGES.append(comp_page('c-topbar', 'Top bar', 'The same on every tab, so the logo and name never move. It holds only the brand and the avatar.',
    '%s' % cell(topbar(), 'Light'),
    (topbar(), 'The same bar on every tab. Kitt\'s history and New chat live in the screen body.',
     extra_bar, 'No actions in the bar. A search icon here changes the bar from tab to tab.'),
    [('Height', '56'), ('Mark', 'Logomark in Eucalyptus on a 32px Sage Mist tile, radius 10 ' + cr('#3A5F56', '#E6EFEA')), ('Name', 'Literata 500, 18, Spruce'), ('Avatar', '36 disc, Spruce with Alabaster initial'),
     ('Margins', '24 either side'), ('Dark', 'Mark in Sage Eucalyptus ' + sw('#6FA396') + ', name in Alabaster. Never Amber, never base Eucalyptus')],
    'The mark is the supplied logomark with its corner dot removed so it holds at 16 to 24 px. On dark, Amber on Spruce is reserved for the app icon and splash.',
    states='<div style="background:#0E2229;border-radius:20px;padding:12px 16px" class="dk-bar">%s</div><small class="cap">Dark, preview</small>' % topbar().replace('class="fc-bar"', 'class="fc-bar" data-dark="1"'),
    prev=nb('c-topbar')[0], nxt=nb('c-topbar')[1]))

# Metric
PAGES.append(comp_page('c-metric', 'Metric card', 'One number and what it measures, such as time learned this week or time left in a part. Home no longer uses it. Plain information, not a prompt to act.',
    '<div class="row" style="flex-wrap:nowrap;gap:12px;width:342px">%s%s</div><small class="cap">Two side by side</small>' % (metric('learned this week', '1.5', 'hrs'), metric('to finish Part 3', '3', 'hrs')),
    (metric('learned this week', '1.5', 'hrs'),
     'A small Eucalyptus icon disc, the value, then the label in words. The same quiet color on every metric.',
     '<div class="fc-metric"><span class="mi" style="background:#F59E0B;color:#0E2229">%s</span><span class="v" style="color:#F59E0B">1.5 hrs</span><span class="l">learned this week</span></div>' % ic('trend'),
     'No red and green, and no Amber on a metric. Amber stays with the one action, and a low number is not an alarm.'),
    [('Surface', 'White at 90%, radius 24, no shadow'), ('Padding', '16'), ('Icon', 'Disc 28, ' + sw('#E6EFEA') + ' Sage Mist with a Eucalyptus icon ' + cr('#3A5F56', '#E6EFEA')),
     ('Value', 'Literata 600, 20/28, number and unit on one line'), ('Label', 'Instrument Sans 400, 14/20, ' + sw('#4A4F52') + ' Muted ' + cr('#4A4F52', '#FFFFFF')), ('Width', 'Two across, equal, 12 apart')],
    'Say what the number means in the label ("learned this week", "to finish Part 3"). The label carries the meaning, so the card reads without any color. Trends and progress over time live in Insights, not on this card.',
    prev=nb('c-metric')[0], nxt=nb('c-metric')[1]))

# Step
three = ''.join('<div class="fc-scard" style="width:260px;padding:10px 14px;flex-direction:row;align-items:center;justify-content:space-between;gap:8px"><span class="tt" style="font-size:14px">Step %d</span><button class="fc-btn primary sm" style="height:32px;padding:0 12px;font-size:13px">Continue</button></div>' % n for n in (1, 2, 3))
PAGES.append(comp_page('c-step', 'Pathway step', 'One stop on the pathway: done, current or coming up. Only the current step has a button.',
    '<div class="fc-road" style="width:358px;gap:14px">%s%s%s</div>' % (
        step('done', 'Read', 'Name what you need', '5 min · Done'),
        step('now', 'Practice', 'Set a boundary with a colleague you work closely with every day', '12 min · Step 4 of 7', btn('Continue', 'primary')),
        step('next', 'Watch', 'Hold the line kindly', '18 min')),
    ('<div class="fc-road" style="width:300px;gap:10px;transform:scale(.9)">%s%s</div>' % (
        step('now', 'Practice', 'Set a boundary', '12 min', btn('Continue', 'primary', 'sm')),
        step('next', 'Watch', 'Hold the line kindly', '18 min')),
     'One current step, one filled action. Done steps take a light wash and upcoming ones stay plain.',
     '<div style="display:flex;flex-direction:column;gap:8px">%s</div>' % three,
     'A button on every step means no step stands out as the next one.'),
    [('Node', '44 for steps, 40 for parts, 4px translucent ring on done'), ('Done', 'Eucalyptus node with a check, card washed 10%'), ('Current', 'Map pin, white card, 2px ink border, level 2'), ('Ahead', 'Outlined node, plain card'),
     ('Road', '3.5 dotted ahead, 7 solid Eucalyptus where travelled'), ('Title', 'Instrument Sans 600, 16/22, wraps, never clips'), ('Button', '44 tall'), ('Motion', 'Rows rise 70ms apart, the travelled road draws at 140ms per segment')],
    'Step titles are 16px, the accessibility floor for body text. A very long title wraps to as many lines as it needs, because the pathway is for reading, not scanning.',
    prev=nb('c-step')[0], nxt=nb('c-step')[1]))

# ---------- more components (inventoried from the app's screens) ----------
def P(pid): return nb(pid)
def search_f(text=None, focus=False, filt=False):
    inner = '<input class="in" type="text" aria-label="Search the library" placeholder="Search skills, reads, courses"%s>' % (' value="%s"' % text if text else '')
    clear = '<button class="x" aria-label="Clear"%s>%s</button>' % ('' if text else ' hidden', ic('close'))
    f = '<div class="fc-search%s">%s%s%s</div>' % (' is-focus' if focus else '', ic('search'), inner, clear)
    if filt: return '<div class="row" style="flex-wrap:nowrap;gap:8px;width:358px"><div class="fl" style="flex:1;min-width:0">%s</div><button class="fc-btn circ secondary" aria-label="Filters">%s</button></div>' % (f, ic('sliders'))
    return f

PAGES.append(comp_page('c-search', 'Search field', 'One rounded field that searches the whole library. On Browse and Saved a filter button sits beside it.',
    '%s%s' % (cell(search_f(), 'Empty'), cell(search_f('boundary', True), 'Typing, focus')),
    (search_f(filt=True), 'Search and filter share one 48px center line, search takes the width.',
     '<div style="display:flex;flex-direction:column;gap:10px;width:358px"><div class="fc-search" style="border-radius:8px;height:36px">%s<span class="ph">Search</span></div><div class="row" style="gap:6px">%s%s</div></div>' % (ic('search'), chip('Course'), chip('Read')),
     'No square corners or a second row of filters under it. Filters live in the sheet.'),
    [('Height', '48'), ('Radius', 'Pill'), ('Fill and border', 'White 72%, 16% black border; focus is the ink color'), ('Icon', 'Lucide search, 20, Subtle ' + cr('#676C70', '#FFFFFF')),
     ('Placeholder', sw('#676C70') + ' Subtle, 16/24 Instrument Sans'), ('Clear', '44 target, appears once there is text'), ('Position', 'Below the page title, never in the top bar')],
    'Search runs as you type and swaps the page for results; clearing returns the page where it was. The placeholder names what is searchable, so it never says only "Search".',
    states='%s%s%s' % (cell(search_f(), 'Default'), cell(search_f('boundary', True), 'Focus with query'), cell(search_f(filt=True), 'With filter button')),
    prev=P('c-search')[0], nxt=P('c-search')[1]))

def seg(opts, on=0, cls=''):
    return '<div class="fc-seg %s">%s</div>' % (cls, ''.join('<button class="%s">%s</button>' % ('on' if i == on else '', o) for i, o in enumerate(opts)))
def vtoggle(on=0):
    return '<div class="fc-vt">%s</div>' % ''.join('<button class="%s" aria-label="%s">%s</button>' % ('on' if i == on else '', l, ic(ico)) for i, (ico, l) in enumerate([('message', 'Talk'), ('read', 'Type')]))
PAGES.append(comp_page('c-segmented', 'Segmented control', 'Two to four short options, one always on. Used for Discover\'s views and for choosing how to answer.',
    '%s%s%s' % (cell(seg(['Browse', 'Saved']), 'Two options'), cell(seg(['Today', 'Week', 'Month'], 1), 'Three options'), cell(vtoggle(), 'Icon only')),
    (seg(['Browse', 'Saved', 'Recent']), 'Short labels that fit on one line, one selected.',
     '<div style="width:300px">%s</div>' % seg(['Browse everything', 'Saved for later', 'Recently opened', 'Shared', 'Archived'], 0, 'wrap'),
     'More than four, or labels that wrap, belong in chips or a sheet.'),
    [('Container', '1px line, pill, 3px inset'), ('Option', 'Instrument Sans 500, 14.5/20, 6/12 padding, hit target 44'), ('Selected', sw('#0E2229') + ' Spruce fill, Alabaster ink ' + cr('#FAF9F6', '#0E2229')),
     ('Icon variant', '44 by 36 buttons on a 7% Spruce wash'), ('Motion', 'Fill moves in 200ms ease-out')],
    'The selected option is shown by fill, not only by color. The icon-only variant always has an accessible name on each button.',
    prev=P('c-segmented')[0], nxt=P('c-segmented')[1]))

def row(ty, title, meta, k='terracotta', f='a'):
    return ('<div class="fc-row"><span class="th"><svg viewBox="0 0 48 48"><defs><linearGradient id="rg%s%s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s" stop-opacity=".2"/></linearGradient></defs><rect width="48" height="48" fill="#FAF9F6"/><rect width="48" height="48" fill="url(#rg%s%s)"/></svg></span>'
            '<span class="tx"><span class="ty">%s</span><b>%s</b><span class="mt">%s</span></span>%s</div>') % (k, f, HUE[k], HUE[k], k, f, ty, title, meta, ic('bookmark'))
rows3 = row('Course', 'Say no without losing the room', '18 min') + row('Short Read', 'Why the quiet ones know most', '5 min', 'slate', 'b') + row('Activity', 'Two minutes to reset', '2 min', 'blush', 'c')
PAGES.append(comp_page('c-row', 'List row', 'The compact form of a content card, for Saved, Recent and search results.',
    '<div style="width:358px">%s</div>' % rows3,
    ('<div style="width:300px">%s</div>' % (row('Course', 'Say no without losing the room', '18 min') + row('Short Read', 'Why the quiet ones know most', '5 min', 'slate', 'b')),
     'Rows sit on the page, separated by a thin line. The thumbnail is the same wash without grain.',
     '<div style="width:300px;display:flex;flex-direction:column;gap:8px">%s%s</div>' % tuple('<div class="fc-card small" style="width:100%%;padding:0;box-shadow:var(--elev-2)">%s</div>' % row('Course', 'Say no without losing the room', '18 min').replace('class="fc-row"', 'class="fc-row" style="border:0"') for _ in range(2)),
     'No card around each row. A stack of cards is a different pattern from a list.'),
    [('Layout', 'Thumbnail 48, text, action, 16 vertical padding'), ('Thumbnail', 'Wash by format, radius 12, no grain'), ('Title', 'Instrument Sans 600, 16/24, wraps'), ('Meta', 'Instrument Sans 500, 14/20, ' + sw('#4A4F52') + ' Muted ' + cr('#4A4F52', '#FAF9F6')),
     ('Divider', '10% Spruce hairline'), ('Action', 'Bookmark, 44 target'), ('Removed', 'Dims in place until you leave, so a slip can be undone')],
    'Tapping the row opens the item; only the bookmark saves. In Saved, removing a row dims it instead of deleting it, so an accidental tap is reversible.',
    prev=P('c-row')[0], nxt=P('c-row')[1]))

def opt(t, on=False): return '<button class="fc-opt%s">%s</button>' % (' on' if on else '', t)
def sheet(selected=1, stress=False):
    return ('<div class="fc-sheetwrap"><div class="behind"><b>Discover</b><span>Browse</span></div><div class="scrim"></div><div class="fc-sheet"><span class="grab"></span><h4>Set the scene</h4><p>Who is the conversation with?</p>'
            '<div class="opts">%s</div>%s</div></div>') % (''.join(opt(t, i == selected) for i, t in enumerate(['My manager', 'A peer', 'Someone I lead', 'A client'] + (['Someone from another department entirely'] if stress else []))), btn('Start', 'primary', 'block'))
PAGES.append(comp_page('c-sheet', 'Bottom sheet', 'Where choices happen without leaving the screen: filters, setting the scene for Rehearse, switching pathway.',
    cell(sheet(), 'Set the scene'),
    (cell(sheet(0), ''), 'Selected options are Sage Mist with a Eucalyptus border, so the Spruce button is the one filled thing.',
     '<div class="fc-sheetwrap"><div class="behind"><b>Discover</b><span>Browse</span></div><div class="scrim"></div><div class="fc-sheet"><span class="grab"></span><h4>Set the scene</h4><div class="opts">%s</div>%s</div></div>' % (''.join('<button class="fc-opt on" style="background:#0E2229;color:#fff;border-color:#0E2229">%s</button>' % t for t in ['My manager']) + opt('A peer'), btn('Start', 'primary', 'block')),
     'A dark selected option next to a dark button gives two filled items the same job.'),
    [('Surface', 'Raised white, radius 24 on top corners, level 3'), ('Padding', '12 top, 24 sides, 40 bottom'), ('Grab handle', '40 by 5, 3 radius'), ('Scrim', 'Spruce at 50%, fades in 300ms'),
     ('Title', 'Literata Display 700, 34/36'), ('Option', 'Pill, 40 high; selected Sage Mist and 2px Eucalyptus border ' + cr('#3A5F56', '#E6EFEA')), ('Motion', 'Slides up in 500ms ease-out')],
    'One decision per sheet and one primary action at the bottom. Options wrap onto new lines rather than scroll, so a very long label stays readable.',
    states=cell(sheet(2, True), 'Stress case, long option'),
    prev=P('c-sheet')[0], nxt=P('c-sheet')[1]))

def dots(n=4, on=1):
    return '<div class="fc-dots">%s</div>' % ''.join('<i class="%s"></i>' % ('on' if i == on else '') for i in range(n))
rail = '<div class="fc-rail">%s%s</div>' % (card('Course', 'Say no without losing the room', 'rail'), card('Short Read', 'Why the quiet ones know most', 'rail', 'b'))
PAGES.append(comp_page('c-dots', 'Carousel rail', 'A row of cards with the next one partly showing, and dots that show where you are.',
    '<div class="cell">%s%s<small>Rail with dots</small></div>' % (rail, dots()),
    ('<div style="display:flex;flex-direction:column;gap:12px;align-items:center">%s%s</div>' % (rail.replace('rail', 'rail'), dots()),
     'A sliver of the next card\'s header shows, never its text.',
     '<div class="fc-rail" style="gap:12px">%s%s</div>' % (card('Course', 'Say no without losing the room', 'rail', 'a').replace('width:100%', ''), card('Short Read', 'Why the quiet ones know most', 'rail', 'b')),
     'Half a card shows, with a title cut mid-word. Cards fill the rail minus 4px.'),
    [('Card width', 'Rail width minus 4'), ('Dot', '8 wide, 4 high, pill'), ('Active dot', '20 wide, Spruce, width eases in 300ms'), ('Inactive dot', sw('#E6E8E8') + ' Spruce 100'),
     ('Gap', '4 between dots, 24 below'), ('Snap', 'Cards snap to start')],
    'Dots appear only when there are more cards than fit. Dots only show position. People swipe to move.',
    states='<div class="cell">%s<small>First</small></div><div class="cell">%s<small>Middle</small></div><div class="cell">%s<small>Last</small></div>' % (dots(4, 0), dots(4, 2), dots(4, 3)),
    prev=P('c-dots')[0], nxt=P('c-dots')[1]))

def who(t): return '<span class="who">%s</span>' % t
PAGES.append(comp_page('c-bubbles', 'Chat bubbles', 'Three speakers, three styles. Kitt is plain serif text, the user is a raised bubble, and a rehearsal character is a labeled bubble.',
    '<div style="width:358px;display:flex;flex-direction:column;gap:14px"><div class="sayrow"><span class="orb"></span><p class="scout-say">What would help most today?</p></div><div class="msg me">I need to tell my manager I am at capacity.</div><div class="msg sc">%s Of course. What is on your mind?</div></div>' % who('Alex, your manager'),
    ('<div style="width:300px;display:flex;flex-direction:column;gap:12px"><div class="sayrow"><span class="orb"></span><p class="scout-say" style="font-size:17px;line-height:26px">Let us start with what you need.</p></div><div class="msg me">I need fewer projects.</div></div>',
     'Kitt\'s text is never put in a bubble. Only the person and a character get bubbles.',
     '<div style="width:300px;display:flex;flex-direction:column;gap:12px"><div class="msg sc" style="background:#F59E0B;color:#0E2229">Let us start with what you need.</div><div class="msg me" style="background:#0E2229;color:#fff">I need fewer projects.</div></div>',
     'No Amber bubbles and no inverse bubbles. Amber is the send button, plus the cape in Kitt\'s art.'),
    [('Kitt', 'Literata 19/28, no container, avatar 28 beside the first line'), ('User', 'Raised white, 1px card border, radius 24 with a 4 corner bottom right, max 82%'), ('Character', 'Same shape mirrored, a name label above, max 84%'),
     ('Text', 'Instrument Sans 400, 16/24'), ('Entrance', 'Rise 300ms ease-out'), ('Shadow', 'Level 1')],
    'A long message wraps inside the max width and never touches the edge. The character\'s name label is always present, so it is clear who is speaking.',
    prev=P('c-bubbles')[0], nxt=P('c-bubbles')[1]))

PAGES.append(comp_page('c-hint', 'Hint note', 'Kitt\'s short nudge on a card: Kitt\'s face, one or two lines of serif, and at most one action.',
    '<div class="fc-nudge"><span class="orb big"></span><div><p>You have 12 minutes before your next meeting. Want to warm up for it?</p><div class="row" style="gap:8px;margin-top:10px">%s%s</div></div></div>' % (chip('Warm up', icon='spark'), chip('Not now')),
    ('<div class="fc-nudge" style="width:300px"><span class="orb big"></span><div><p>Take two minutes to reset.</p></div></div>', 'One idea, a line or two long, from Kitt\'s own voice.',
     '<div class="fc-nudge" style="width:300px"><span class="orb big"></span><div><p>Take two minutes to reset.</p><div style="margin-top:10px">%s</div></div></div>' % btn('Do it now', 'focal', 'sm'),
     'Never add an Amber button here. It would compete with the screen\'s main action.'),
    [('Layout', 'Orb 44, 16 gap, text, 16 padding'), ('Text', 'Literata 17/24 (hint size)'), ('Surface', 'Card, radius 24, level 1'), ('Face', sw('#F59E0B') + ' Kitt\'s avatar, still'),
     ('Actions', 'Chips, up to two'), ('Entrance', 'Rise 300ms')],
    'Show at most one hint per screen, and only with AI on. With AI off it is simply not rendered, and nothing is left in its place.',
    prev=P('c-hint')[0], nxt=P('c-hint')[1]))

def persona(name, desc, icn, on=False):
    return '<div class="fc-persona%s"><span class="pt">%s</span><span class="tx"><b>%s</b><span>%s</span></span></div>' % (' on' if on else '', ic(icn), name, desc)
PAGES.append(comp_page('c-persona', 'Persona row', 'A named working style with a Lucide icon on a Sage Mist tile. Used to show and choose a personality.',
    '<div style="display:flex;flex-direction:column;gap:10px;width:358px">%s%s%s</div>' % (persona('Navigator', 'Plans the route before moving', 'pt-navigator', True), persona('Anchor', 'Holds steady under pressure', 'pt-anchor'), persona('Lighthouse', 'Lights the way for others', 'pt-lighthouse')),
    ('<div style="width:300px">%s</div>' % persona('Trailblazer', 'Goes first into the unknown', 'pt-trailblazer', True), 'Lucide on a Sage Mist tile, the selected row bordered in Eucalyptus.',
     '<div style="width:300px"><div class="fc-persona on"><span class="pt" style="background:linear-gradient(135deg,#F59E0B,#C47A5A)"></span><span class="tx"><b>Trailblazer</b><span>Goes first into the unknown</span></span></div></div>',
     'No bespoke illustration or gradient avatars. They age badly and fight the washes.'),
    [('Tile', '48, radius 14, Sage Mist ' + sw('#E6EFEA')), ('Icon', 'Lucide, 24, stroke 1.8, Eucalyptus ' + cr('#3A5F56', '#E6EFEA')), ('Name', 'Instrument Sans 600, 16/24'), ('Descriptor', 'Instrument Sans 400, 14/20, Muted'),
     ('Selected', '2px Eucalyptus border'), ('Set', 'Navigator, Anchor, Lighthouse, Trailblazer, Harbor')],
    'The set is five and fixed, so one screen can show them all without scrolling. Icons name the working style, they never rank it.',
    prev=P('c-persona')[0], nxt=P('c-persona')[1]))

PAGES.append(comp_page('c-progress', 'Progress', 'A bar, a ring and a thin reading line. All Eucalyptus on light, Sage on dark, and always paired with words.',
    '<div style="display:flex;gap:40px;align-items:center;flex-wrap:wrap;justify-content:center"><div style="width:240px;display:flex;flex-direction:column;gap:6px"><span class="cap"><b>Step 4 of 7</b> · 57%%</span><div class="fc-track"><i style="width:57%%"></i></div></div><div class="fc-ring" style="width:96px;height:96px"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" fill="none" stroke="var(--track)" stroke-width="7"/><circle cx="38" cy="38" r="32" fill="none" stroke="var(--prog)" stroke-width="7" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="64" transform="rotate(-90 38 38)"/></svg><b>68%%</b></div><div style="width:240px"><div class="fc-readline"><i style="width:40%%"></i></div><span class="cap" style="display:block;margin-top:6px">Reading line, 3px</span></div></div>'.replace('%%', '%'),
    ('<div style="width:260px;display:flex;flex-direction:column;gap:6px"><span class="cap"><b>Step 4 of 7</b></span><div class="fc-track"><i style="width:57%"></i></div></div>', 'Eucalyptus fill on a quiet track, with the numbers beside it.',
     '<div style="width:260px"><div class="fc-track"><i style="width:57%;background:#F59E0B"></i></div></div>',
     'No Amber fill and no bare bar. Amber is for the action, and a bar alone is not accessible.'),
    [('Bar', '8 high, pill, fill Eucalyptus on ' + sw('#E6E8E8')), ('On Spruce', '6 high, fill Sage ' + sw('#B6DCD1') + ' on 18% Alabaster'), ('Ring', '96, stroke 8% of the size, round cap, center value 600'), ('Reading line', '3 high above an article'),
     ('Dark', 'Fill Sage Eucalyptus ' + sw('#6FA396') + ' ' + cr('#6FA396', '#152E37', True)), ('Motion', 'Fill grows over 500ms ease-out')],
    'Always give the figure in text ("Step 4 of 7"). The bar gives a quick sense. The words give the answer.',
    prev=P('c-progress')[0], nxt=P('c-progress')[1]))

PAGES.append(comp_page('c-player', 'Audio and video', 'Listen items get a compact audio bar, Watch items a 16:9 poster. Both lead with a play control.',
    '<div class="cell"><div class="fc-aud"><button class="pl" aria-label="Play">%s</button><div style="flex:1"><b>Reset in two minutes</b><div class="fc-track" style="margin-top:8px"><i style="width:35%%"></i></div></div><span class="tm">0:42 / 2:00</span></div><small>Audio</small></div><div class="cell"><div class="fc-vid"><span class="pl">%s</span><span class="dur">18 min</span><b>Say no without losing the room</b></div><small>Video poster</small></div>' % (ic('playfill'), ic('playfill')),
    ('<div class="fc-vid" style="width:300px"><span class="pl">%s</span><span class="dur">18 min</span><b>Say no without losing the room</b></div>' % ic('playfill'), 'The poster names the item, shows the length and carries one play disc.',
     '<div class="fc-vid" style="width:300px"><span class="pl" style="background:#F59E0B;color:#0E2229;width:44px;height:44px;right:12px;top:12px;left:auto;transform:none"></span></div>',
     'No Amber on posters, and never a bare image with no length.'),
    [('Audio bar', 'Play 44, track 8, time in meta size'), ('Poster', '16:9, radius 24, Spruce to Eucalyptus'), ('Play disc', '56, Alabaster, Spruce glyph ' + cr('#0E2229', '#FAF9F6')), ('Length', 'Pill, bottom left'),
     ('Controls', 'Play and pause only, then scrub on the track'), ('Captions', 'Always available')],
    'Audio and video are never autoplayed. Progress uses the standard Eucalyptus bar.',
    prev=P('c-player')[0], nxt=P('c-player')[1]))

PAGES.append(comp_page('c-toast', 'Toast', 'A one-line confirmation that drops from the top and leaves on its own.',
    '<div class="fc-toast">Saved to your library</div><div class="fc-toast">Removed from Saved <a href="#c-toast">Undo</a></div>',
    ('<div class="fc-toast">Saved to your library</div>', 'One short line, with Undo when the action can be reversed.',
     '<div class="fc-toast" style="white-space:normal;max-width:260px;text-align:left">Something went wrong while saving this item to your library, please check your connection and try once more later on <a href="#c-toast">Retry</a></div>',
     'A paragraph, or an error that must be fixed. Errors belong inline, next to the thing that failed.'),
    [('Surface', 'Spruce, radius 12, padding 10 by 16'), ('Text', 'Instrument Sans 500, 14.5/20, Alabaster ' + cr('#FAF9F6', '#0E2229')), ('Action', 'Amber 400 on Spruce ' + cr('#F1AD59', '#0E2229') + ' (specified, not built; app toasts are text only)'), ('Position', 'Top, 8 below the safe area'),
     ('Timing', 'Fades in over 300ms, holds 2.2s, fades out over 300ms'), ('Never', 'Stacked, or used for errors')],
    'One toast at a time. A new one replaces the last. Under reduced motion it fades without moving.',
    prev=P('c-toast')[0], nxt=P('c-toast')[1]))

PAGES.append(comp_page('c-loading', 'Loading', 'Skeletons that match the layout they replace, and three dots for Kitt thinking.',
    '<div class="cell"><div style="width:358px">%s</div><small>Skeleton rows</small></div><div class="cell"><div class="fc-typing"><i></i><i></i><i></i></div><small>Kitt is typing</small></div>' % (('<div class="fc-row" style="pointer-events:none"><span class="th skel"></span><span class="tx"><span class="skel" style="width:40%%;height:12px"></span><span class="skel" style="width:85%%;height:18px;margin-top:6px"></span><span class="skel" style="width:30%%;height:12px;margin-top:6px"></span></span></div>' * 3).replace('%%', '%')),
    ('<div style="width:300px"><div class="fc-row" style="pointer-events:none"><span class="th skel"></span><span class="tx"><span class="skel" style="width:85%;height:18px"></span><span class="skel" style="width:30%;height:12px;margin-top:6px"></span></span></div></div>', 'Skeleton has the shape of the final row: thumbnail, title, meta.',
     '<div class="fc-spin"></div>', 'A spinner over an empty page. It says nothing about what is coming and shifts the layout when it lands.'),
    [('Skeleton fill', 'Spruce 100, shimmer 1.4s linear'), ('Radius', '6 on bars, 12 on thumbnails'), ('Typing dots', '8 each, 5 gap, Subtle, 1200ms loop'), ('Cap', 'Skeletons show for no more than 4s, then an inline error'),
     ('Reduced motion', 'Shimmer and dots stop, shapes stay')],
    'Use a skeleton when you know the layout and the dots only inside a chat. Nothing else in the app loops on its own.',
    prev=P('c-loading')[0], nxt=P('c-loading')[1]))

PAGES.append(comp_page('c-empty', 'Empty state', 'When there is nothing yet. One calm line and one next step.',
    '<div class="cell"><div class="fc-empty"><span class="ei"><i data-ic="inbox"></i></span><b>Nothing saved yet.</b><span>Tap the bookmark on anything you want to find again.</span></div><small>Inline</small></div><div class="cell"><div class="fc-empty full"><span class="ei"><i data-ic="inbox"></i></span><h4>Pick a pathway</h4><p>Choose where you want to grow and Fieldcraft will line up your first steps.</p>%s</div><small>Full page</small></div>' % btn('Choose a pathway', 'primary'),
    ('<div class="fc-empty full" style="width:290px"><span class="ei"><i data-ic="inbox"></i></span><h4>Pick a pathway</h4><p>Choose where you want to grow.</p>%s</div>' % btn('Choose', 'primary', 'sm'), 'Say what goes here and give the one step to fill it.',
     '<div class="fc-empty full" style="width:290px"><h4>Oops, nothing here!</h4><p>We could not find anything. Sorry about that.</p></div>',
     'No apology, no jokes, no cartoon art, no dead end. If there is nothing to do, say what will appear.'),
    [('Inline', 'Instrument Sans 400, 16/24, Muted, 40 padding'), ('Full page', 'Literata Display 600 28/32 title, body, one button'), ('Tone', 'Calm and practical'), ('Art', 'One Lucide icon on a Sage Mist tile, no illustration'), ('Action', 'Primary button, never Amber')],
    'Empty states are not errors. The sentence says what will live here, and the one button is the quickest way to put something in it.',
    prev=P('c-empty')[0], nxt=P('c-empty')[1]))


def banner(kind, icn, text, action=None):
    return '<div class="fc-banner %s">%s<span>%s</span>%s</div>' % (kind, ic(icn), text, ('<a href="#c-banner">%s</a>' % action) if action else '')
PAGES.append(comp_page('c-banner', 'Banner', 'A quiet strip for something that affects the whole screen: offline, or a load that failed. Specified, not built in the prototype.',
    '<div style="display:flex;flex-direction:column;gap:14px">%s%s</div>' % (banner('calm', 'offline', 'You’re offline. Your progress is saved.'), banner('warn', 'alert', 'Couldn’t load your pathway.', 'Try again')),
    ('<div style="width:358px">%s</div>' % banner('warn', 'alert', 'Couldn’t load this.', 'Try again'), 'One banner, plain words, one way to recover. It sits above the content and pushes it down.',
     '<div style="width:358px;background:#BE3538;color:#fff;padding:14px 16px;border-radius:0;font:700 14px/20px var(--font-sans);letter-spacing:.06em;text-transform:uppercase">ERROR! SOMETHING WENT WRONG!</div>',
     'No red alarm, capitals or exclamation marks. And never a modal that blocks the screen.'),
    [('Layout', 'Icon 20, text, optional action; 12 by 16 padding, radius 16'), ('Calm (offline)', sw('#F5F3EC') + ' Stone fill, Spruce ink ' + cr('#0E2229', '#F5F3EC')), ('Warm (failed load)', sw('#FEEDDF') + ' Ember 100, Spruce ink ' + cr('#0E2229', '#FEEDDF')),
     ('Icon', 'Ember 900 on warm, Muted on calm ' + cr('#AD4626', '#FEEDDF')), ('Text', 'Instrument Sans 500, 14.5/20'), ('Action', 'Text link, 44 target, one verb: Try again'), ('Placement', 'Under the top bar, in flow. Never over the nav or composer'), ('Status', 'Specified, not built')],
    'Use a banner when the whole screen is affected and a toast when one action finished. It clears itself when the condition ends, and the content below it stays usable.',
    prev=P('c-banner')[0], nxt=P('c-banner')[1]))

# Components index
cidx = ''
prevs = {'c-button': btn('Continue', 'primary'), 'c-chip': '<div class="row">%s%s</div>' % (chip('All', True), chip('Courses')), 'c-card': card('Short Read', 'Why the quiet ones know most', 'small', 'b'),
         'c-hero': hero_next(), 'c-composer': composer('How do I say no?'), 'c-nav': tabs('home', True), 'c-topbar': topbar(), 'c-metric': metric(), 'c-step': step('now', 'Practice', 'Set a boundary', '12 min')}
descs = {'c-button': 'Spruce by default, Amber for the main action', 'c-chip': 'Choose, or label', 'c-card': 'Color wash shows the type', 'c-hero': 'The one dark card', 'c-composer': 'One pill, chat and Rehearse',
         'c-nav': 'Four tabs, with AI on or off', 'c-topbar': 'The same on every tab', 'c-metric': 'One number and its label', 'c-step': 'Done, current, ahead'}
prevs.update({'c-search': search_f(), 'c-segmented': seg(['Browse', 'Saved']), 'c-row': '<div style="width:340px">'+row('Course', 'Say no without losing the room', '18 min')+'</div>', 'c-sheet': '<div class="fc-sheet" style="position:static;width:300px;transform:none">'+'<span class="grab"></span><h4>Set the scene</h4></div>', 'c-dots': '<div style="zoom:1.8">'+dots()+'</div>', 'c-bubbles': '<div style="width:260px;display:flex;flex-direction:column;align-items:flex-end"><div class="msg me">I am at capacity.</div></div>', 'c-hint': '<div class="fc-nudge" style="width:300px"><span class="orb big"></span><div><p>Warm up for your meeting?</p></div></div>', 'c-persona': persona('Anchor', 'Holds steady', 'pt-anchor', True), 'c-progress': '<div style="width:240px"><div class="fc-track"><i style="width:57%"></i></div></div>', 'c-player': '<div class="fc-aud" style="width:300px"><button class="pl" aria-label="Play">'+ic('playfill')+'</button><div style="flex:1"><div class="fc-track"><i style="width:35%"></i></div></div></div>', 'c-toast': '<div class="fc-toast">Saved to your library</div>', 'c-banner': '<div style="width:300px">'+banner('warn','alert','Couldn’t load this.')+'</div>', 'c-loading': '<div class="fc-typing" style="zoom:1.6"><i></i><i></i><i></i></div>', 'c-empty': '<div class="fc-empty">Nothing saved yet.</div>'})
descs.update({'c-search': 'One pill, with a filter beside it', 'c-segmented': 'Two to four short options', 'c-row': 'Compact content in a list', 'c-sheet': 'Choose without leaving the screen', 'c-dots': 'Swipe, with position dots', 'c-bubbles': 'Kitt, user, character', 'c-hint': 'A short nudge from Kitt', 'c-persona': 'Named working styles', 'c-progress': 'Bar, ring, reading line', 'c-player': 'Audio bar and video poster', 'c-toast': 'One line, leaves by itself', 'c-banner': 'Offline and failed loads', 'c-loading': 'Placeholder rows and typing dots', 'c-empty': 'One line, one next step'})
for gname, items in COMP_GROUPS:
    cidx += '<h2 style="grid-column:1/-1;margin:24px 0 0">%s</h2>' % gname
    for pid, nm in items:
        cidx += '<a href="#%s"><div class="pv">%s</div><div class="tx"><h3>%s</h3><p>%s</p></div></a>' % (pid, prevs[pid], nm, descs[pid])
PAGES.append(page('components', 'Components', 'Components', 'Twenty-three components. Each page shows the live component, its states, a do and a don\'t, and the specification.',
                  '<div class="cidx" style="margin-top:40px">%s</div>' % cidx, nxt=('c-button', 'Button')))

# ---------- patterns ----------




# ---------- more patterns (each one is a real flow in the app) ----------
def pat(pid, title, lede, frames, notes, uses, prev, nxt):
    ph = ''.join('<div class="cell">%s<small>%s</small></div>' % (f, l) for l, f in frames)
    nt = ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % n for n in notes)
    body = ('<div class="stage" style="gap:28px;align-items:flex-start">%s</div><h2>Rules</h2><div class="grid g3">%s</div><h2>Uses</h2><div class="row">%s</div>'
            % (ph, nt, ''.join('<a class="fc-chip soft" href="#%s">%s</a>' % u for u in uses)))
    return page(pid, 'Pattern', title, lede, body, prev, nxt)


# Onboarding

# Set the scene
sc1 = ('<div class="fc-sheetwrap" style="width:100%%;height:575px"><div class="behind"><b>Discover</b><span>Rehearse</span></div><div class="scrim"></div><div class="fc-sheet"><span class="grab"></span><h4>Set the scene</h4><p>Pick a situation. You’ll practice with Kitt, then get feedback.</p>'
       '<span class="cap"><b>Situation</b></span><div class="opts">%s</div><span class="cap"><b>They are</b></span><div class="opts">%s</div>%s</div></div>') % (
    opt('Give tough feedback', True) + opt('Ask for a raise') + opt('Say no'), opt('Open') + opt('Guarded', True) + opt('Defensive'), btn('Start', 'primary', 'block'))
sc2 = ('<div class="row" style="justify-content:space-between;width:100%%"><span class="eb" style="margin:0">Give tough feedback</span>%s</div><div class="msg sc" style="max-width:100%%">%s I’ll stay quiet unless you tap Get a hint. Start whenever you’re ready.</div><div style="flex:1"></div><div class="row" style="width:100%%">%s</div>%s') % (
    btn('Finish', 'secondary', 'sm'), who('A direct report'), chip('Get a hint', icon='bulb'), composer().replace('width:358px', ''))
PAGES.append(pat('p-scene', 'Set the scene', 'Started from Pathway, Discover or Home, Rehearse opens a sheet, not a form. Three choices, one button, then the conversation.',
    [('1 Choose the situation', phone(sc1, '', cls='')), ('2 Start rehearsing', phone(sc2, ''))],
    [('Few choices, plain words', 'Situation, who it is with and how they react. Each fits on one line and the selected one is Sage Mist.'), ('The button is the only fill', 'Start is Spruce. Selected options are tinted, never filled.'), ('Say what happens next', 'The sheet\'s line tells people: practice, then get feedback.')],
    [('c-sheet', 'Bottom sheet'), ('c-chip', 'Chip and tag'), ('c-hero', 'Hero card'), ('c-composer', 'Composer')], ('p-onboarding', 'First run'), ('p-search', 'Search and filter')))

# Search and filter
sr1 = ('<span class="eb">Discover</span><h5>What do you want to work on?</h5>%s<div class="row" style="width:100%%;flex-wrap:nowrap;overflow:hidden">%s%s%s</div>%s') % (
    search_f('feedback', True, True).replace('width:358px', 'width:100%'), chip('All', True), chip('Courses'), chip('Reads'), row('Course', 'Having your first feedback conversation', '14 min') + row('Short Read', 'Feedback for a direct report', '4 min', 'slate', 'b'))
sr2 = ('<span class="eb">Discover</span><h5>What do you want to work on?</h5>%s<div class="fc-empty" style="width:100%%;padding:48px 0"><span class="ei"><i data-ic="search"></i></span><b>Nothing close to feedbak yet.</b><span>Try a different word, or <a href="#p-search">browse Discover</a>.</span></div>') % search_f('feedbak', True).replace('width:358px', 'width:100%')
PAGES.append(pat('p-search', 'Search and filter', 'Search swaps the page for results as you type. Filters live in a sheet and a miss tells you what to try.',
    [('1 Results as you type', phone(sr1.replace('class="fc-row"', 'class="fc-row" style="width:100%"'), tabs('compass', True))), ('2 When nothing matches', phone(sr2, tabs('compass', True)))],
    [('Results replace the page', 'Clear the field and the page returns where it was. No separate results screen.'), ('Filters in a sheet', 'The filter button opens "Narrow what you see in Browse and Saved". Active filters show as a count.'), ('No results still helps', 'Name the query, suggest a different word, and link back to Browse.')],
    [('c-search', 'Search field'), ('c-chip', 'Chip and tag'), ('c-row', 'List row'), ('c-sheet', 'Bottom sheet')], ('p-scene', 'Set the scene'), ('p-hints', 'Hints and nudges')))

# Hints and nudges
hn1 = ('<div class="row" style="justify-content:space-between;width:100%%"><span class="eb" style="margin:0">Give tough feedback</span>%s</div><div class="msg sc" style="max-width:100%%">%s Hm. Did someone say something? I thought it went fine.</div><div class="msg me">I noticed the report was late twice this month.</div><div class="coach">%s</div><div style="flex:1"></div><div class="row" style="width:100%%">%s</div>%s') % (
    btn('Finish', 'secondary', 'sm'), who('A direct report'), '<b>Hint</b>Name what you saw, not what you assume. Use one specific example.', chip('Get a hint', icon='bulb'), composer().replace('width:358px', ''))
hn2 = ('<div class="sayrow"><span class="orb"></span><p class="scout-say">Let’s make it small. What’s one thing you could try before Friday?</p></div><div class="msg me">Probably just talk to my manager.</div>'
       '<div class="fc-hero" style="width:100%%;gap:12px;flex-direction:row;align-items:flex-start;padding:16px"><span class="orb big"></span><div><p style="font:400 17px/24px var(--font-serif);color:#FAF9F6;margin:0;max-width:none">This sounds like a conversation worth rehearsing before you have it.</p><div style="margin-top:12px">%s</div></div></div><div style="flex:1"></div>%s') % (btn('Rehearse it', 'inverse', 'sm'), composer().replace('width:358px', ''))
PAGES.append(pat('p-hints', 'Hints and nudges', 'Two kinds of help. A hint is asked for, in Rehearse. An offer comes once, in Kitt, and is easy to decline.',
    [('1 A hint, on request', phone(hn1, '')), ('2 A nudge, offered once', phone(hn2, ''))],
    [('Ask first, then help', 'Rehearse stays quiet until you tap Get a hint. The hint is one sentence of coaching, in a calm tinted note.'), ('Nudge once', 'Kitt offers a practice card after a check-in reply, once. Declining ends it.'), ('Always dismissible', 'A hint or nudge can be ignored by carrying on. Nothing blocks the composer.')],
    [('c-hint', 'Hint note'), ('c-bubbles', 'Chat bubbles'), ('c-chip', 'Chip and tag'), ('c-composer', 'Composer')], ('p-search', 'Search and filter'), ('p-progress', 'Progress and completion')))

# Progress and completion
pg1 = ('<span class="eb">Pathway</span><h5>Part 3 done</h5><p class="sub" style="margin-top:-8px;font-size:15px;color:var(--ink2)">You’re better equipped to understand what you and others feel.</p><span class="cap" style="align-self:flex-start"><b>What you finished</b></span>'
       '<div style="display:flex;flex-direction:column;gap:10px;width:100%%"><div class="row" style="gap:12px;flex-wrap:nowrap"><span class="fc-node done" style="width:32px;height:32px">%s</span><b style="font:600 15px var(--font-sans);text-align:left">Name what you need</b></div><div class="row" style="gap:12px;flex-wrap:nowrap"><span class="fc-node done" style="width:32px;height:32px">%s</span><b style="font:600 15px var(--font-sans);text-align:left">Set a boundary</b></div><div class="row" style="gap:12px;flex-wrap:nowrap"><span class="fc-node done" style="width:32px;height:32px">%s</span><b style="font:600 15px var(--font-sans);text-align:left">Hold the line kindly</b></div></div><div style="flex:1"></div>%s%s') % (ic('check'), ic('check'), ic('check'), btn('Start part 4', 'primary', 'block'), btn('Back to Pathway', 'secondary', 'block'))
pg2 = ('%s<div class="fc-metric wide" style="gap:10px"><span class="l">Your progress</span><div class="row" style="flex-wrap:nowrap;justify-content:space-between;width:100%%"><span class="v">11<small>of 28 steps</small></span><div class="fc-ring" style="width:64px;height:64px"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" fill="none" stroke="var(--track)" stroke-width="8"/><circle cx="38" cy="38" r="32" fill="none" stroke="var(--prog)" stroke-width="8" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="122" transform="rotate(-90 38 38)"/></svg><b style="font-size:14px">39%%</b></div></div><span class="fc-delta">%s +3 this week</span><div class="fc-track"><i style="width:39%%"></i></div></div>%s') % (topbar().replace('width:358px', ''), ic('trend'), btn('Continue', 'primary', 'block'))
PAGES.append(pat('p-progress', 'Progress and completion', 'Finishing a part is acknowledged, not celebrated. Say what changed, list what was done, and offer the next step.',
    [('1 A part is done', phone(pg1, tabs('route', True))), ('2 Progress on Pathway', phone(pg2, tabs('home', True)))],
    [('Keep it low key', 'A heading, one sentence on what you can now do, and the list of what you finished. No confetti and no badges.'), ('Always numbers and words', 'Progress is a bar or ring with the figure written out ("11 of 28 steps").'), ('One next step', 'Start the next part is the primary button, with a quieter way back.')],
    [('c-step', 'Pathway step'), ('c-progress', 'Progress'), ('c-metric', 'Metric card'), ('c-button', 'Button')], ('p-hints', 'Hints and nudges'), ('p-privacy', 'Privacy and consent')))

# Privacy and consent

# Empty and no results
em1 = '<span class="eb">Discover</span><h5>Saved</h5>%s<div class="fc-empty" style="width:100%%;padding:48px 0"><span class="ei"><i data-ic="inbox"></i></span><b>Nothing saved yet.</b><span>Tap the bookmark on anything to keep it here.</span></div>' % seg(['Browse', 'Saved'], 1)
em2 = ('<span class="eb">Discover</span><h5>Saved</h5>%s<div class="row" style="width:100%%;gap:8px">%s</div><div class="fc-empty" style="width:100%%;padding:48px 0"><span class="ei"><i data-ic="sliders"></i></span><b>No saved items match.</b><span>Try another type or clear a filter.</span></div><div style="flex:1"></div>%s') % (
    seg(['Browse', 'Saved'], 1), chip('Courses', True) + chip('Under 5 min', True), btn('Clear filters', 'secondary'))
PAGES.append(pat('p-empty', 'Empty and no results', 'Two different situations with one rule: say what is true, then say what to do.',
    [('1 Nothing here yet', phone(em1, tabs('compass', True))), ('2 Filters match nothing', phone(em2, tabs('compass', True)))],
    [('Empty is not an error', '"Nothing saved yet" names the state and the next move in two short lines.'), ('Name the cause of a miss', 'When filters or a query are the reason, say so and offer to clear them in one tap.'), ('One icon and a plain line', 'A single Lucide icon on a Sage Mist tile marks the state. No illustration and no "oops"; the layout stays put.')],
    [('c-empty', 'Empty state'), ('c-segmented', 'Segmented control'), ('c-chip', 'Chip and tag'), ('c-loading', 'Loading')], ('p-privacy', 'Privacy and consent'), ('principles', 'Principles')))

# ---------- voice and tone ----------
voice_cards = [
    ('Calm', 'Short sentences. No exclamation marks, no countdowns, no urgency.', 'Let’s make it small.'),
    ('Practical', 'Every line points at something to do or know. One idea per sentence.', 'Name what you saw, not what you assume.'),
    ('Private', 'Say plainly who can see what. Never bury it.', 'Private from your employer.'),
    ('No hype', 'No streaks, no praise inflation, no promises about results.', 'Part 3 done.'),
]
vc = ''.join('<div class="vc"><small>%d</small><h3>%s</h3><p>%s</p><blockquote>%s</blockquote></div>' % (i + 1, a, b, c) for i, (a, b, c) in enumerate(voice_cards))
two = ('<div class="grid g2"><div class="vv"><span class="vl">Fieldcraft, the interface</span><p class="vs sans">Sans. Plain labels and short statements.</p><ul>%s</ul></div>'
       '<div class="vv serif"><span class="vl">Kitt, the companion</span><p class="vs">Serif. A companion that asks one question at a time.</p><ul>%s</ul></div></div>') % (
    ''.join('<li>%s</li>' % t for t in ['Pick a pathway to get started.', 'Part 3 done', 'Removed from Saved', 'No matches. Try clearing a filter.']),
    ''.join('<li>%s</li>' % t for t in ['Let’s make it small. What’s one thing you could try before Friday?', 'This sounds like a conversation worth rehearsing before you have it.', 'I’ll stay quiet unless you tap Get a hint. Start whenever you’re ready.']))
never = ''.join('<span class="nv">%s</span>' % t for t in ['Exclamation marks', 'Streaks and countdowns', 'Therapy or medical claims', '“Oops” and sorry for nothing', 'Em dashes', 'Praise inflation', 'Jargon and “journey”', 'Fear of missing out'])
PAGES.append(page('v-voice', 'Voice and tone', 'Voice', 'Fieldcraft sounds like a steady colleague who has done this before. Kitt sounds like the same colleague, talking things through with you.',
    '<div class="plainbox"><b>Plain language first</b><p>Use plain, readable words everywhere: in the app, in this documentation and in everything we write. Personality is allowed in a few deliberate places and stays grounded and relatable, the way a colleague would actually talk.</p></div>' + '<h2>Four traits</h2><div class="vcs">%s</div><h2>Two voices, one character</h2>%s<h2>Never</h2><div class="row" style="gap:10px">%s</div>' % (vc, two, never),
    prev=('principles', 'Principles'), nxt=('v-tone', 'Tone by moment')))

moments = [
    ('First run', 'Encouraging', 0, 'Welcome aboard! Let’s crush your goals!', 'Hi Sam, I’m Kitt.'),
    ('Doing the work', 'Steady', 1, 'Use effective communication techniques to deliver constructive feedback.', 'Name what you saw, not what you assume. Use one specific example.'),
    ('Finishing a part', 'Encouraging', 0, 'Congratulations! You unlocked Part 3!', 'Part 3 done. You’re better equipped to understand what you and others feel.'),
    ('Under pressure', 'Calm', 2, 'Don’t panic! Here are 5 tips to beat stress.', 'Let’s make it small. What’s one thing you could try before Friday?'),
    ('Nothing here yet', 'Steady', 1, 'Oops! You haven’t saved anything yet :(', 'Nothing saved yet. Tap the bookmark on anything to keep it here.'),
    ('No results', 'Steady', 1, 'Sorry, we couldn’t find anything matching your search.', 'No matches. Try clearing a filter.'),
    ('Privacy', 'Calm', 2, 'Your data is securely processed in line with our policy.', 'Private from your employer.'),
    ('Something failed', 'Calm', 2, 'Oops! Something went wrong :(', 'Couldn’t load this. Try again.'),
    ('Offline', 'Calm', 2, 'No internet connection detected!', 'You’re offline. Your progress is saved.'),
    ('Safety', 'Calm', 2, 'Kitt is an AI model and cannot provide professional advice.', 'Kitt is AI, not a therapist. In crisis, call or text 988.'),
]
mh = ''.join('<div class="mo t%d"><div class="mt"><b>%s</b><span class="tp">%s</span></div><div class="bf"><small>Typical copy we avoid</small><p>%s</p></div><div class="af"><small>In the app</small><p>%s</p></div></div>' % (t, m, tn, b, a) for m, tn, t, b, a in moments)
scale = '<div class="tscale"><div class="bar"><i style="left:6%"></i><i style="left:50%"></i><i style="left:94%"></i></div><div class="lb"><span><b>Encouraging</b>Warm, brief, understated</span><span><b>Steady</b>Clear and matter of fact</span><span><b>Calm</b>Slow, plain, no pressure</span></div></div>'
PAGES.append(page('v-tone', 'Voice and tone', 'Tone by moment', 'The voice stays the same. The tone moves along one scale, from encouraging to calm, depending on what the person is going through.',
    '<h2>The scale</h2>%s<h2>Ten moments <small>Left: copy we avoid (illustrative). Right: the app\'s own words</small></h2><div class="moments">%s</div>' % (scale, mh),
    prev=('v-voice', 'Voice'), nxt=('v-writing', 'Writing in the UI')))

pairs_w = [('Continue', 'Click here to proceed'), ('Finish', 'End and get feedback'), ('Start', 'Begin your journey'), ('Choose a pathway', 'Select your learning track'), ('Removed from Saved', 'Item successfully removed!'), ('12 min · Step 4 of 7', 'Approximately 12 minutes remaining')]
wp = ''.join('<div class="wp"><div class="g">%s %s</div><div class="b">%s %s</div></div>' % (ic('check'), a, ic('close'), b) for a, b in pairs_w)
terms = [('Pathway', 'journey, track, curriculum'), ('Part and step', 'module, level, lesson'), ('Rehearse', 'simulate, role-play, drill'), ('Short Read', 'article, blog, snack'), ('Kitt', 'the AI, the bot, the assistant'), ('Saved', 'favorites, bookmarks, wishlist')]
tm = ''.join('<tr><td><b>%s</b></td><td>%s</td></tr>' % t for t in terms)
rules = [('Sentence case', 'Everywhere, including buttons and titles.'), ('Verbs on buttons', 'One or two words: Continue, Start, Finish.'), ('You, not users', 'Talk to the person. Contractions are fine.'), ('Numbers as numbers', '12 min, Step 4 of 7, 988.'), ('Say it once', 'Name each thing one way, then keep to it.'), ('Plain punctuation', 'Full stops and commas. No em dashes or exclamation marks.')]
rh = ''.join('<div class="rl"><b>%s</b><span>%s</span></div>' % r for r in rules)
PAGES.append(page('v-writing', 'Voice and tone', 'Writing in the UI', 'The small decisions. Labels, names and the habits that keep every screen sounding like the same person.',
    '<h2>Where personality belongs <small>Deliberate, grounded, relatable</small></h2><div class="grid g2"><div class="pers yes"><h3>Yes</h3><ul><li>The greeting: "Hi Sam, I’m Kitt."</li><li>Kitt’s replies and nudges</li><li>The first line of an empty state, kept short</li></ul></div><div class="pers no"><h3>No</h3><ul><li>Buttons, labels and navigation</li><li>Errors, privacy and safety</li><li>Documentation and specifications</li></ul></div></div>' + '<h2>Six habits</h2><div class="rls">%s</div><h2>Label and message <small>Use on the left, avoid on the right</small></h2><div class="wps">%s</div><h2>Words we use <small>One name per thing</small></h2><table class="pairs"><thead><tr><th>Use</th><th>Avoid</th></tr></thead><tbody>%s</tbody></table>' % (rh, wp, tm),
    prev=('v-tone', 'Tone by moment'), nxt=None))


# ---------- states beyond the happy path ----------
_kit = []
_kit = [('Loading', 'Skeleton in the shape of the row', '<div style="width:240px;zoom:.9"><div class="fc-row" style="pointer-events:none;border:0"><span class="th skel"></span><span class="tx"><span class="skel" style="width:40%;height:12px"></span><span class="skel" style="width:85%;height:18px;margin-top:6px"></span></span></div></div>', 'c-loading'),
  ('Empty', 'Name the state, give the next move', '<div class="fc-empty" style="width:240px;padding:8px 0;zoom:.9"><span class="ei"><i data-ic="inbox"></i></span><b>Nothing saved yet.</b><span>Tap the bookmark on anything to keep it here.</span></div>', 'c-empty'),
  ('Filtered empty', 'Say why, offer to clear', '<div class="fc-empty" style="width:240px;padding:8px 0;zoom:.9"><span class="ei"><i data-ic="sliders"></i></span><b>No saved items match.</b><span>Try another type or clear a filter.</span></div>', 'p-empty'),
  ('No results', 'Echo the query, offer another word', '<div class="fc-empty" style="width:240px;padding:8px 0;zoom:.9"><span class="ei"><i data-ic="search"></i></span><b>Nothing close to feedbak yet.</b><span>Try a different word, or browse Discover.</span></div>', 'p-search'),
  ('AI off', 'Kitt is removed, nothing else changes', '<div style="zoom:.62">'+tabs('home', False)+'</div>', 'p-ai'),
  ('Long content', 'Wrap or cut off cleanly, never overlap', '<div style="width:240px"><div class="fc-scard"><span class="ty">Practice</span><h4 class="tt" style="font-size:14px">Set a boundary with a colleague you work closely with every day</h4></div></div>', 'c-step'),
  ('Removed in place', 'Dims until you leave, so a mistake can be undone', '<div style="width:240px;opacity:.5"><div class="fc-row" style="border:0;padding:0"><span class="th skel" style="animation:none"></span><span class="tx"><b>Say no without losing the room</b></span></div></div>', 'c-row')]

_kit2 = [
 ('Couldn’t load', 'Say so, offer one retry', '<div class="fc-empty" style="width:240px;padding:4px 0;zoom:.9"><span class="ei"><i data-ic="alert"></i></span><b>Couldn’t load this.</b><span>Check your connection and try again.</span><div style="margin-top:10px">' + btn('Try again', 'secondary', 'sm', icon='refresh') + '</div></div>', 'c-banner'),
 ('Offline', 'A calm strip, content stays', '<div style="width:250px;zoom:.9">' + banner('calm', 'offline', 'You’re offline. Your progress is saved.') + '</div>', 'c-banner'),
 ('Not sent', 'Keep the words, offer a retry', '<div style="width:250px;display:flex;flex-direction:column;align-items:flex-end;gap:6px;zoom:.9"><div class="msg me" style="margin:0">I need to tell my manager I am at capacity.</div><span style="font:500 13px var(--font-sans);color:var(--bad);display:flex;gap:6px;align-items:center"><i data-ic="alert" style="width:16px;height:16px"></i>Not sent. Tap to retry</span></div>', 'c-bubbles'),
 ('Kitt unavailable', 'The rest of the app keeps working', '<div style="width:250px;zoom:.9;display:flex;gap:10px;align-items:center"><span class="orb" style="filter:grayscale(1);opacity:.6"></span><p class="scout-say" style="font-size:16px;line-height:24px;color:var(--ink2)">Kitt isn’t available right now. Everything else works.</p></div>', 'p-ai'),
]
kit_html = ''.join('<a class="stk" href="#%s"><div class="pv">%s</div><div class="tx"><h3>%s</h3><p>%s</p></div></a>' % (k[3], k[2], k[0], k[1]) for k in _kit) + ''.join('<a class="stk" href="#%s"><div class="pv">%s</div><div class="tx"><h3>%s <span class="spb">Specified, not built</span></h3><p>%s</p></div></a>' % (k[3], k[2], k[0], k[1]) for k in _kit2)
matrix = [
    ('Home', 'New learner', 'The first step with Start reading, and a way to talk to Kitt', 'Hero card'),
    ('Home', 'AI off', 'The app\'s own check-in replaces Kitt\'s, with a note box and Save to Kept notes', 'Home states'),
    ('Pathway', 'No pathway yet', 'Pick a pathway to get started, with one button', 'Empty state'),
    ('Pathway', 'Long step title', 'Wraps to as many lines as it needs', 'Pathway step'),
    ('Discover', 'Query matches nothing', 'Nothing close to the query yet, try another word', 'Search field'),
    ('Discover', 'Filters match nothing', 'No matches. Try clearing a filter.', 'Chip and tag'),
    ('Saved', 'Nothing saved', 'Nothing saved yet. Tap the bookmark on anything to keep it here.', 'Empty state'),
    ('Saved', 'Item removed', 'Dims in place until you leave, so a slip can be undone', 'List row'),
    ('Kitt', 'Waiting for a reply', 'Typing dots, then the answer rises in', 'Loading'),
    ('Kitt', 'AI off', 'No Ask Kitt strip and no Kitt sheet. The four tabs stay', 'Ask Kitt strip and sheet'),
    ('Rehearse', 'Needs help', 'Quiet until you tap Get a hint', 'Hint note'),
    ('Any list', 'Load failed (specified)', 'Couldn’t load this. One Try again button, layout unchanged', 'Banner'),
    ('Any screen', 'Offline (specified)', 'A calm strip says you’re offline and progress is saved; content stays usable', 'Banner'),
    ('Kitt', 'Message not sent (specified)', 'The words stay, with Not sent and a tap to retry', 'Chat bubbles'),
    ('Kitt', 'Service unavailable (specified)', 'One line from Kitt, the strip stays and the rest of the app works', 'Hint note'),
]
mh2 = ''.join('<tr><td><b>%s</b></td><td>%s</td><td>%s</td><td><span class="fc-tag">%s</span></td></tr>' % m for m in matrix)
PAGES.append(page('p-states', 'Pattern', 'Beyond the happy path', 'Every list, screen and flow has a planned answer for loading, empty, too much content and failures. Fieldcraft ships the first eleven; the last four are specified and not yet built.',
    '<h2>The state kit</h2><div class="stks">%s</div><h2>Where each one lives <small>Screen, state, behavior, component</small></h2><table class="pairs"><thead><tr><th>Screen</th><th>State</th><th>Behavior</th><th>Component</th></tr></thead><tbody>%s</tbody></table>'
    '<h2>Rules</h2><div class="grid g3">%s</div>' % (kit_html, mh2, ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % n for n in [
        ('Design the state before the screen', 'A list is not done until loading, empty, filtered-empty and long content each have an answer.'),
        ('Say what is true, then what to do', 'Every non-happy state names the cause in plain words and offers one move.'),
        ('Keep the layout still', 'States swap content in place. Nothing jumps, and the nav, bar and composer never move.')])),
    prev=('p-empty', 'Empty and no results'), nxt=('p-homestates', 'Home states')))

# ---------- principles ----------
prin_pv = [
    '%s%s' % (tabs('home', True).replace('width:358px', ''), ''),
    '<div style="display:flex;gap:10px;align-items:center">%s%s</div>' % ('<div class="fc-hero" style="width:200px;height:100px;padding:16px;gap:4px"><span class="over">Next up</span><h4 style="font-size:20px">Set a boundary</h4></div>', btn('Go', 'focal', 'circ')),
    '<div style="display:flex;gap:10px">%s%s%s</div>' % tuple('<div class="fc-card small" style="width:100px">%s</div>' % ('<div class="hd">%s</div>' % wash(k, 'a', 100, 56)) for k in ('terracotta', 'slate', 'blush')),
    '<div class="fc-ring" style="width:100px;height:100px"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" fill="none" stroke="var(--track)" stroke-width="7"/><circle cx="38" cy="38" r="32" fill="none" stroke="var(--prog)" stroke-width="7" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="64" transform="rotate(-90 38 38)"/></svg><b>68%</b></div>',
    '<div class="fc-step" style="width:300px"><span class="fc-node done">%s</span><div class="fc-scard"><h4 class="tt" style="font-size:15px">Hold the line kindly while still being clear about what you need</h4></div></div>' % ic('check'),
]
prin_txt = [
    ('Kitt is optional', 'Kitt is an entry point into the same content. Every flow works with AI off, and turning it off removes the Ask Kitt strip and Kitt\'s sheet, not a feature.'),
    ('One main action per screen', 'One inverse card, one Amber button. Amber stays under 5% of any viewport, so the next step is never in doubt.'),
    ('Washes show the content type', 'Cards say what they are with a soft wash by format. No lines, no scenes, nothing that has to be explained.'),
    ('Show progress plainly', 'Eucalyptus signals steady progress. Metrics are information, not alarms, and a dip is shown in words as well as color.'),
    ('Test the hardest cases first', 'Very long names, low light, one-handed use. Text is 16 at the least, targets are 44, and every pair is contrast-checked before it ships.'),
]
PAGES.append(page('principles', 'Principles', 'Five principles', 'Short rules for design decisions. Each one shows up in the components.',
    '<div class="prin" style="margin-top:40px">%s</div>' % ''.join('<div class="pr"><div class="pv">%s</div><div class="tx"><small>%d</small><h3>%s</h3><p>%s</p></div></div>' % (prin_pv[i], i + 1, prin_txt[i][0], prin_txt[i][1]) for i in range(5)),
    prev=('p-states', 'Beyond the happy path'), nxt=('v-voice', 'Voice')))


# ---------- using the system ----------
_find = [('Show one main action on a screen', 'c-button', 'Button'), ('Let people choose or filter', 'c-chip', 'Chip'), ('Show a content item in a row of items', 'c-card', 'Card'), ('Show a content item in a compact list', 'c-row', 'Row'),
         ('Show one number and how it changed', 'c-metric', 'Metric'), ('Confirm that something small happened', 'c-toast', 'Toast'), ('Tell people about a problem with the whole screen', 'c-banner', 'Banner'),
         ('Show that there is nothing yet', 'c-empty', 'Empty state'), ('Ask for a choice without leaving the screen', 'c-sheet', 'Sheet'), ('Let people talk to Kitt', 'c-composer', 'Composer')]
_find_html = ''.join('<tr><td>%s</td><td><a href="#%s">%s</a></td></tr>' % x for x in _find)
_rules = [('Amber once per screen', 'It marks the main action and nothing else. Everything else is Spruce or neutral.'),
          ('One dark hero card', 'A screen has at most one inverse card. It holds one idea and the Amber button.'),
          ('Composers always match', 'The same pill at rest, growing to a soft rectangle, in the chat and in Rehearse.'),
          ('AI off removes only Kitt', 'The Ask Kitt strip and Kitt\'s sheet go. The four tabs stay and nothing else changes.'),
          ('Washes stay clean', 'No lines, and no text on the raw color. Text sits on the pale area below.'),
          ('Targets are at least 44', 'Anything tappable has a target of at least 44, even when it looks smaller.')]
_rules_html = ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % r for r in _rules)
_steps = [('Check what exists', 'Look through the components and patterns first. Most needs are already covered.'),
          ('Build from the tokens', 'Use the colors, type, space and radius from Foundations. Do not add new values.'),
          ('Show every state', 'Default, hover, pressed, focus and disabled, plus selected, loading, empty and error where they apply.'),
          ('Check contrast', 'Text needs 4.5 to 1. Icons and borders need 3 to 1. Add the badge so it stays visible.'),
          ('Write the words', 'Use plain language and follow Voice and tone. Keep personality to the places it belongs.'),
          ('Add a do, a don\'t and a spec', 'Show the right use, the common mistake and the exact measurements.')]
_steps_html = ''.join('<li><b>%d</b><div><h3>%s</h3><p>%s</p></div></li>' % (i + 1, a, b) for i, (a, b) in enumerate(_steps))
PAGES.append(page('use', 'Start', 'Using the system', 'How to pick the right piece, which rules never bend, and what to do before adding something new.',
    '<h2>Find the right piece <small>What you need and what to use</small></h2><table class="pairs"><thead><tr><th>I need to</th><th>Use</th></tr></thead><tbody>%s</tbody></table>'
    '<h2>Rules that always apply</h2><div class="grid g3">%s</div>'
    '<h2>Before you add something new</h2><ol class="usesteps">%s</ol>' % (_find_html, _rules_html, _steps_html),
    nxt=('colour', 'Color')))

# ---------- foundations ----------
core = ''.join('<button class="c" style="background:%s;color:%s" data-copy="%s"><div><b>%s</b><span>%s</span></div><em>%s<br>%s</em></button>' % x for x in [
    ('#0E2229', '#FAF9F6', '#0E2229', 'Spruce', 'Ink, hero surfaces, primary buttons', '#0E2229', 'Alabaster on Spruce 15.6:1'),
    ('#FAF9F6', '#0E2229', '#FAF9F6', 'Alabaster', 'The page ground', '#FAF9F6', 'Spruce on Alabaster 15.6:1'),
    ('#F59E0B', '#0E2229', '#F59E0B', 'Amber', 'One action per screen', '#F59E0B', 'Spruce on Amber 7.6:1'),
    ('#3A5F56', '#FAF9F6', '#3A5F56', 'Eucalyptus', 'Progress, links, tags', '#3A5F56', 'Alabaster on it 6.8:1')])
pairs = [
    ('Heading and body', '#0E2229', '#FAF9F6', 'Spruce on Alabaster', False),
    ('Muted text', '#4A4F52', '#FAF9F6', 'Secondary copy', False),
    ('Placeholder, inactive nav', '#676C70', '#FAF9F6', 'Subtle', False),
    ('Primary button', '#FAF9F6', '#0E2229', 'Alabaster on Spruce', False),
    ('Focal button', '#0E2229', '#F59E0B', 'Spruce on Amber', False),
    ('Tag, delta pill', '#3A5F56', '#E6EFEA', 'Eucalyptus on Sage Mist', False),
    ('Link, good delta', '#3A5F56', '#FFFFFF', 'Eucalyptus on white', False),
    ('Ink on terracotta wash', '#0E2229', '#EAD3C7', 'Strongest stop', False),
    ('Ink on slate wash', '#0E2229', '#D4DBDD', 'Strongest stop', False),
    ('Ink on blush wash', '#0E2229', '#F0E0DC', 'Strongest stop', False),
    ('Never: Amber as text', '#F59E0B', '#FAF9F6', 'Amber on Alabaster', False),
    ('Never: Alabaster on a raw hue', '#FAF9F6', '#C47A5A', 'Text on terracotta hue', False),
]
prow = ''.join('<tr><td>%s</td><td><span class="demo" style="background:%s;color:%s">%s</span></td><td>%s</td></tr>' % (r, b, f, d, cr(f, b)) for r, f, b, d, _ in pairs)
dark = [('#0E2229', 'Page', '#FAF9F6', 'Alabaster 15.6:1'), ('#152E37', 'Card', '#FAF9F6', 'Alabaster 13.7:1'), ('#1C3B46', 'Raised, inputs', '#FAF9F6', 'Alabaster 11.3:1'), ('#F59E0B', 'Action', '#0E2229', 'Spruce 7.6:1')]
darkhtml = ''.join('<div class="s" style="background:%s;color:%s"><b>%s</b><span>%s<br><code style="color:inherit;opacity:.8">%s</code></span></div>' % (b, f, n, t, b) for b, n, f, t in dark)
PAGES.append(page('colour', 'Foundations', 'Color', 'Four brand colors, three washes and five ramps. Amber is the rarest color, so it always marks the main action.',
    '<h2>Core palette <small>Click a swatch to copy</small></h2><div class="core">%s</div>' % core +
    '<div class="budget"><span style="min-width:150px"><b style="color:var(--ink)">Amber budget</b> ≤ 5%</span><div class="bar"><i style="width:56%;background:#FAF9F6"></i><i style="width:20%;background:#0E2229"></i><i style="width:19%;background:#3A5F56"></i><i style="width:5%;background:#F59E0B"></i></div><span>Of any viewport</span></div>' +
    '<h2>Ramps <small>Label shows the better text color on each step (W white, S Spruce). Steps under 4.5:1 either way are not used for text. Dot marks the brand step</small></h2><div class="ramphead"><span></span>%s</div><div id="ramps"></div>' % ''.join('<span>%s</span>' % s for s in ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000']) +
    '<h2>Washes</h2><div class="washrow">%s</div>' % ''.join('<div class="wcard"><div class="face" style="background:var(--wash-%s)"><span>%s</span><b>%s</b></div><div class="info"><div>%s %s</div><span>%s</span></div></div>' % (k, f, t, '<span class="fc-tag">hue %s</span>' % h, '<span class="fc-tag">start %s</span>' % s, u) for k, f, t, h, s, u in [
        ('terracotta', 'Baked Clay Terracotta', 'Courses and skills', '#C47A5A', '#EAD3C7', 'Ink on start tone 11.4:1'),
        ('slate', 'Misty Slate Blue', 'Reads and breathing', '#7B96A4', '#D4DBDD', 'Ink on start tone 11.7:1'),
        ('blush', 'Soft Blushed Clay', 'Meditation and activities', '#D9A7A0', '#F0E0DC', 'Ink on start tone 12.8:1')]) +
    '<h2>Contrast, as used <small>Computed live from the hex values</small></h2><table class="pairs"><thead><tr><th>Role</th><th>Sample</th><th>Ratio</th></tr></thead><tbody>%s</tbody></table>' % prow +
    '<h2>Dark mode <small>Specified, not yet built into the app</small></h2><div class="darkgrid">%s</div>' % darkhtml,
    nxt=('type', 'Type')))

scale = [
    ('Display', 'Literata Display 700', '42 / 42', '68%', 'font:700 42px/42px var(--font-display);letter-spacing:-.03em', 'Big numbers only, such as Insights'),
    ('Headline', 'Literata Display 500', '34 / 36', 'Today\u2019s Focus', 'font:500 34px/36px var(--font-display);letter-spacing:-.025em', 'Page titles and the greeting. Sheet titles use 700'),
    ('Title', 'Literata Display 600', '28 / 32', 'Hold the line kindly', 'font:600 28px/32px var(--font-display);letter-spacing:-.02em', 'Goal cards, empty-state headings'),
    ('Section', 'Literata Display 600', '24 / 30', 'Ask why until the problem is clear', 'font:600 24px/30px var(--font-display);letter-spacing:-.012em', 'Hero and home card titles, article sections'),
    ('Heading', 'Literata Display 600', '21 / 26', 'Say no without losing the room', 'font:600 21px/26px var(--font-display);letter-spacing:-.012em', 'Card titles'),
    ('Kitt voice', 'Literata 400', '19 / 28', 'What would help most today?', 'font:400 19px/28px var(--font-serif)', 'Kitt messages, 19/28'),
    ('Body', 'Instrument Sans 400', '16 / 24', 'Name the impact before you make the ask.', 'font:400 16px/24px var(--font-sans)', 'Default text'),
    ('Control', 'Instrument Sans 600', '15.5 / 20', 'Continue', 'font:600 15.5px/20px var(--font-sans)', 'Buttons, 14.5 when compact'),
    ('Meta', 'Instrument Sans 500', '14 / 20', '12 min · Practice · Step 4 of 7', 'font:500 14px/20px var(--font-sans)', 'Duration, progress'),
    ('Caption', 'Instrument Sans 600', '12.5 / 18', 'SHORT READ', 'font:600 12.5px/18px var(--font-sans);letter-spacing:.06em', 'Tags, format line'),
]
scalehtml = ''.join('<div class="r"><span class="tag-n">%s</span><span class="s" style="%s">%s</span><span class="meta">%s<br>%s</span></div>' % (n, st, smp, f, u) for n, f, sz, smp, st, u in scale)
glyph = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 &?!'
PAGES.append(page('type', 'Foundations', 'Type', 'A serif for headings and Kitt\'s voice, a plain sans for everything else. Both are self-hosted, so the app makes no font requests.',
    '<div class="specimen" style="margin-top:40px"><div class="b"><p class="aa" style="font-family:var(--font-display);font-weight:500">Aa</p><div class="meta"><div><b>Literata</b>Display, 500 to 700<br>Headings and Kitt\'s voice</div><span>OFL</span></div></div>'
    '<div class="b"><p class="aa" style="font-family:var(--font-sans);font-weight:600;font-size:140px">Aa</p><div class="meta"><div><b>Instrument Sans</b>400, 500, 600, 700<br>Interface, controls, labels</div><span>OFL</span></div></div></div>' +
    '<div class="specimen" style="margin-top:20px"><div class="b" style="min-height:0"><div class="glyphs" style="font-family:var(--font-display)">%s</div></div><div class="b" style="min-height:0"><div class="glyphs" style="font-family:var(--font-sans)">%s</div></div></div>' % (glyph, glyph) +
    '<h2>Scale <small>Mobile, in points</small></h2><div class="scale">%s</div>' % scalehtml +
    '<h2>Rules</h2><div class="grid g3">%s</div>' % ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % x for x in [
        ('Serif at 21 and above', 'Headings use the Display cut from 21px up. Below that, text is sans so small sizes stay crisp.'),
        ('16 is the floor', 'Body is never under 16. Meta and captions are labels, not reading text.'),
        ('Letter-spacing tightens as size grows', '-0.03em at Display, -0.012em at Heading, +0.02em on small labels.')]),
    prev=('colour', 'Color'), nxt=('space', 'Space and radius')))

space = [('4', 'Inside a tag only'), ('8', 'Icon to label, chip gap'), ('16', 'Card padding, button padding'), ('24', 'Page margin, hero padding'), ('32', 'Between groups'), ('40', 'Section gap'), ('48', 'Control height'), ('64', 'Large gaps'), ('80', 'Page top on web'), ('96', 'Page bottom')]
spacehtml = ''.join('<div class="r"><b>%s</b><div class="bar" style="width:%dpx"></div><span>%s</span></div>' % (n, min(int(n) * 4, 400), u) for n, u in space)
rad = [('4', 'xs', 'Badges'), ('8', 'sm', 'Small inputs'), ('12', 'md', 'Inline panels'), ('16', 'lg', 'Step cards'), ('24', 'xl', 'Cards, heroes, sheets'), ('999', 'pill', 'Buttons, chips, tags')]
radhtml = ''.join('<div class="rd"><div class="box" style="--rad:%spx"></div><div><b>%s · %s</b><small>%s</small></div></div>' % (min(int(n), 60) if n != '999' else 60, k, n, u) for n, k, u in rad)
sizes = [('Button', '48 / 40'), ('Hit target', '44 min'), ('Chip', '40'), ('Composer', '56 min'), ('Tab bar', '62 plus the safe area'), ('Top bar', '56'), ('Avatar', '36'), ('Icon', '24 nav, 20 control, 18 compact')]
PAGES.append(page('space', 'Foundations', 'Space and radius', 'A 4-based ruler with 8 as the working unit, and one rule for corners: the bigger the surface, the bigger the radius.',
    '<h2>Space <small>Drawn at 4× scale</small></h2><div class="ruler">%s</div>' % spacehtml + '<h2>Radius</h2><div class="radii">%s</div>' % radhtml +
    '<h2>Control sizes</h2>' + spec([(a, b) for a, b in sizes]),
    prev=('type', 'Type'), nxt=('elevation', 'Elevation')))

PAGES.append(page('elevation', 'Foundations', 'Elevation', 'Three levels of soft, tinted shadow. Surfaces are separated by a shadow and a thin line, not a heavy outline.',
    '<div class="elevs" style="margin-top:48px"><div class="e" style="box-shadow:var(--elev-1)"><b>Level 1</b><small>Chips, metric cards, step cards<br>1px blur 2px, 9% Spruce</small></div>'
    '<div class="e" style="box-shadow:var(--elev-2)"><b>Level 2</b><small>Cards, composer, current step<br>10px blur 24px, -12 spread, 28%</small></div>'
    '<div class="e" style="box-shadow:var(--elev-3)"><b>Level 3</b><small>Sheets, hover, the phone frame<br>30px blur 60px, -24 spread, 40%</small></div></div>' +
    '<h2>Dark</h2><p class="note">Cards and raised surfaces sit only 1.2 to 1.4:1 from the surface below, so shadow is not enough. Cards and inputs take a visible 14% Alabaster border and the raised step is one tone lighter (page #0E2229, card #152E37, raised #1C3B46).</p>',
    prev=('space', 'Space and radius'), nxt=('motion', 'Motion')))

durs = [('Instant', 100, 'Press feedback, toggles'), ('Fast', 200, 'Hover, color, border'), ('Base', 300, 'Sheets, toasts, card lift'), ('Slow', 500, 'Reveals, view changes'), ('Slower', 800, 'Entrances, mood shifts')]
durhtml = ''.join('<div class="d"><b>%s</b><span>%dms</span><div class="trk" style="--d:%dms"><i></i></div><span>%s</span></div>' % (n, d, d * 3 if d < 500 else d, u) for n, d, u in durs)
def curve(name, bez, use):
    a, b, c, d = bez
    return '<div class="curve"><svg viewBox="0 0 120 100"><rect x="10" y="5" width="100" height="90" rx="6" fill="none" stroke="var(--line2)"/><path d="M10 95 C%.1f %.1f %.1f %.1f 110 5" fill="none" stroke="var(--prog)" stroke-width="3" stroke-linecap="round"/></svg><b>%s</b><small>%s</small></div>' % (10 + a * 100, 95 - b * 90, 10 + c * 100, 95 - d * 90, name, use)
PAGES.append(page('motion', 'Foundations', 'Motion', 'Short and calm. Things slow down as they arrive and leave quickly. Reduced motion collapses everything to 1ms.',
    '<h2>Durations <small>Slowed 3× in the preview so you can see them</small><button class="btn-s" data-playall>%s Play all</button></h2><div class="durs">%s</div>' % (ic('play'), durhtml) +
    '<h2>Easing</h2><div class="curves">%s%s%s</div>' % (curve('Out', (.22, .7, .2, 1), 'Default. Enter, move, hover'), curve('In', (.4, 0, 1, 1), 'Exit'), curve('In-out', (.65, 0, .35, 1), 'Ambient loops, mood shifts')) +
    '<h2>Stagger <small>80ms between siblings</small><button class="btn-s" data-play="#stag">%s Play</button></h2><div class="stage"><div class="stag go" id="stag"><div style="--i:0">Name what you need</div><div style="--i:1">Set a boundary</div><div style="--i:2">Hold the line kindly</div></div></div>' % ic('play') +
    '<h2>Press, hover and ripple</h2><div class="stage"><div class="cell">%s<small>Hover, press and click this</small></div></div><p class="note">Hover (pointer devices only) fades a 5%% overlay in over 200ms. Press scales a control to 0.98 in 100ms and eases back on release. On buttons, a soft ripple in the label color also spreads from the tap point over 450ms; the app does the same. With reduced motion on, the scale and the ripple are removed, and the color changes stay.</p>' % btn('Continue', 'primary') +
    '<h2>Ambient</h2><p class="note">No ambient loops. Kitt\'s face changes with the moment, and nothing moves on its own.</p>',
    prev=('elevation', 'Elevation'), nxt=('wash', 'Wash and grain')))

PAGES.append(page('wash', 'Foundations', 'Wash and grain', 'How a card header is made: color at one edge, fading to plain Alabaster, with a faint paper texture on top.',
    '<h2>Recipe</h2><div class="recipe">%s</div>' % ''.join('<div class="st"><div class="pv">%s</div><h3>%s</h3><p>%s</p></div>' % x for x in [
        ('<div style="position:absolute;inset:0;background:#FAF9F6"></div>', 'Start bare', 'Alabaster ground. The header never starts colored.'),
        ('<svg viewBox="0 0 200 140" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="r2" x1="0" y1=".15" x2="1" y2=".7"><stop offset="0" stop-color="#C47A5A"/><stop offset=".42" stop-color="#C47A5A" stop-opacity=".68"/><stop offset=".74" stop-color="#C47A5A" stop-opacity=".28"/><stop offset="1" stop-color="#C47A5A" stop-opacity="0"/></linearGradient></defs><rect width="200" height="140" fill="url(#r2)"/></svg>', 'Bleed one hue', 'Full hue at the edge, 68% at 42% across, 28% at 74%, gone at the far side.'),
        (wash('terracotta', 'a', 200, 140, False), 'Warp the edge', 'A smooth low-frequency noise bends the pigment and varies density by about 4%.'),
        (wash('terracotta', 'a', 200, 140, True), 'Add grain', 'Fine speckle plus a faint linen thread, about 1 to 2% ink. It must read as paper, not noise.')]) +
    '<h2>Three washes</h2><div class="washrow">%s</div>' % ''.join('<div class="wcard"><div style="height:150px;position:relative">%s</div><div class="info"><b style="color:var(--ink);font:600 15px var(--font-sans)">%s</b><span>%s</span></div></div>' % (wash(k, f, 340, 150), n, u) for k, f, n, u in [
        ('terracotta', 'a', 'Terracotta', 'Courses and skills'), ('slate', 'b', 'Slate', 'Reads and breathing'), ('blush', 'a', 'Blush', 'Meditation and activities')]) +
    '<h2>Guardrails</h2><div class="grid g3">%s</div>' % ''.join('<div><h3>%s</h3><p class="note">%s</p></div>' % x for x in [
        ('No lines', 'Wavy lines read as wood grain or contours, straight ones as scratches. Fold creases were tried and removed.'),
        ('Never text on the raw hue', 'Ink on the raw hues is only 4.9 to 7.8:1. Text sits on the pale part or the 30% start tone.'),
        ('Washes are not buttons', 'Buttons stay Spruce or Amber. Thumbnails under 48px use the wash without grain.')]) +
    '<h2>Dark <small>Open item</small></h2><p class="note">Washes are not specified for dark mode yet. Until they are, wash cards keep their paper surface in dark.</p>',
    prev=('motion', 'Motion'), nxt=('paper', 'Paper and texture')))

# ---------- paper and nature pages ----------
exec(open(os.path.join(HERE, 'paper_pages.py'), encoding='utf-8').read())
exec(open(os.path.join(HERE, 'current_pages.py'), encoding='utf-8').read())

# ---------- home ----------
# a specimen board made from the system's own parts, so the cover shows the system and not one screen
_sw = ['#0E2229', '#3A5F56', '#F59E0B', '#E6EFEA', '#FAF9F6', HUE['terracotta'], HUE['slate'], HUE['blush']]
_sw = [('#0E2229', 'Spruce', 'Ink, hero'), ('#FAF9F6', 'Alabaster', 'Page'), ('#F59E0B', 'Amber', 'Focal, 5% max'), ('#3A5F56', 'Eucalyptus', 'Links, tags'), ('#E6EFEA', 'Sage Mist', 'Tag ground'),
       (HUE['terracotta'], 'Terracotta', 'Wash'), (HUE['slate'], 'Slate', 'Wash'), (HUE['blush'], 'Blush', 'Wash')]
home_board = ('<div class="board" role="img" aria-label="Fieldcraft specimen board: colors, type, Kitt and components" inert>'
    '<p class="bh">Color</p><div class="bsw">%s</div>'
    '<div class="brow"><div class="bt"><p class="bh">Type</p><div class="btype">'
    '<div><b class="serif">Aa</b><span>Literata<br>Display 500, 36/40</span></div>'
    '<div><b>Aa</b><span>Instrument Sans<br>Body 400, 16/24</span></div></div></div>'
    '<div><p class="bh">Companion</p><div class="bkitt"><img src="%s" alt=""><span>Kitt<br>Avatar, 24 min</span></div></div></div>'
    '<p class="bh">Components</p>%s<div class="bmid">%s<div class="bctl">%s%s</div></div></div>') % (
    ''.join('<div><i style="background:%s"></i><b>%s</b><span>%s</span><span>%s</span></div>' % (c, n, c, u) for c, n, u in _sw),
    _b64(app('design/assets/kitt/kitt-avatar-96.webp'), 'image/webp'),
    tabs('home', True), card('Course', 'Say no without losing the room', 'small'),
    btn('Continue', 'primary', 'sm'), btn('Save for later', 'secondary', 'sm'))
def tile_art(bg, inner): return '<div class="art" style="background:%s">%s</div>' % (bg, inner)
tiles = [
    ('colour', 'Foundations', 'Color, type, space, elevation, motion, the wash recipe, paper textures, torn edges, leaf art and statement type and Kitt.', tile_art('#0E2229', '<span style="width:40px;height:40px;border-radius:12px;background:#F59E0B"></span><span style="width:40px;height:40px;border-radius:12px;background:#3A5F56"></span><span style="width:40px;height:40px;border-radius:12px;background:#E6EFEA"></span><span style="width:40px;height:40px;border-radius:12px;background:#FAF9F6"></span>')),
    ('components', 'Components', 'Twenty-three live components with states, do and don\'t.', tile_art('var(--stage)', '<div style="display:flex;gap:6px;align-items:flex-end;width:100%%">%s</div>' % (btn('Go', 'primary', 'sm') + chip('Chip', True)))),
    ('p-pathway', 'Patterns', 'Pathway, Rehearse, Kitt chat, the Ask Kitt strip and sheet, Home states, the starting point check, settings and more.', tile_art('var(--stage)', '<div class="fc-road" style="gap:8px;width:100%%;zoom:.55">%s</div>' % (step('done', 'Read', 'Step', '5 min') + step('now', 'Do', 'Now', '12 min')))),
    ('principles', 'Principles', 'Five short rules for design decisions.', tile_art('linear-gradient(160deg,#EAD3C7,#FAF9F6 75%)', '<span style="font:500 40px var(--font-display);color:#0E2229;line-height:1">5</span>')),
]
tilehtml = '<h2 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Explore the system</h2>' + ''.join('<a class="tile" href="#%s">%s<h3>%s</h3><p>%s</p></a>' % (a, d, b, c) for a, b, c, d in tiles)
PAGES.insert(0, '<section class="page" id="p-home"><div class="hero-home"><div><p class="eyebrow">Design system · v0.1</p><h1>Fieldcraft</h1><p class="lede">The foundations, components, patterns and voice of Fieldcraft, a mobile coaching app with an adaptive pathway and an AI companion called Kitt. Everything works with AI off. The app is built in React and TypeScript.</p>'
             '<div class="stats" style="margin-top:32px"><div><b>23</b>Components</div><div><b>19</b>Patterns</div><div><b>5</b>Principles</div><div><b>0</b>Remote fonts</div></div></div>%s</div><div class="tiles">%s</div></section>' % (home_board, tilehtml))

# ---------- shell ----------
NAV = [
    ('Foundations', [('colour', 'Color', 'palette'), ('type', 'Type', 'read'), ('space', 'Space and radius', 'sliders'), ('elevation', 'Elevation', 'panel'), ('motion', 'Motion', 'play'), ('wash', 'Wash and grain', 'sprout'), ('paper', 'Paper and texture', 'sprout'), ('edges', 'Torn edges', 'sprout'), ('sprig', 'Sprigs', 'sprout'), ('kitt', 'Kitt', 'spark'), ('handwriting', 'Statement type', 'read')]),
    ('Components', [('components', 'All components', 'grid')]),

    ('Patterns', [('p-pathway', 'Pathway', 'route'), ('p-sidesteps', 'Side steps', 'route'), ('p-rehearse', 'Rehearse', 'message'), ('p-scout', 'Kitt chat', 'spark'), ('p-askkit', 'Ask Kitt strip and sheet', 'message'), ('p-ai', 'AI on and off', 'compass'), ('p-onboarding', 'First run', 'home'), ('p-scene', 'Set the scene', 'sliders'), ('p-search', 'Search and filter', 'search'), ('p-hints', 'Hints and nudges', 'bulb'), ('p-progress', 'Progress and completion', 'trend'), ('p-privacy', 'Privacy and consent', 'lock'), ('p-empty', 'Empty and no results', 'grid'), ('p-states', 'Beyond the happy path', 'steps'), ('p-homestates', 'Home', 'home'), ('p-assess', 'Starting point check', 'sliders'), ('p-settings', 'Settings and Kept notes', 'list'), ('p-fold', 'Reflection and fold and keep', 'doc'), ('p-micro', 'Microinteractions', 'play')]),
    ('Principles', [('principles', 'Five principles', 'bulb')]),
    ('Voice and tone', [('v-voice', 'Voice', 'message'), ('v-tone', 'Tone by moment', 'sliders'), ('v-writing', 'Writing in the UI', 'doc')]),
]
def navhtml():
    out = '<a href="#home" data-grp="Overview">%s Overview</a>' % ic('home')
    out += '<a href="#use" data-grp="Start">%s Using the system</a>' % ic('bulb')
    out += '<a href="#builds" data-grp="Start">%s How it is built</a>' % ic('panel')
    out = '<div><h6>Start</h6>' + out + '</div>'
    for grp, items in NAV:
        out += '<div><h6>%s</h6>' % grp
        for pid, nm, icn in items:
            out += '<a href="#%s" data-grp="%s">%s%s</a>' % (pid, grp, ic(icn) if icn else '<span class="dot" style="background:var(--sage);border:1.5px solid var(--prog)"></span>', nm)
        if grp == 'Components':
            for gname, its in COMP_GROUPS:
                out += '<h6 style="margin-top:12px;text-transform:none;letter-spacing:.02em;font-size:12px">%s</h6>' % gname
                for pid, nm in its:
                    out += '<a href="#%s" data-grp="Components"><span class="dot" style="background:var(--sage);border:1.5px solid var(--prog)"></span>%s</a>' % (pid, nm)
        out += '</div>'
    return out

DEFS = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
        '<filter id="flow-a" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="1" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="disp"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2 0 0 0 .9" result="dens"/><feComposite in="disp" in2="dens" operator="in"/></filter>'
        '<filter id="flow-b" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.016" numOctaves="1" seed="17" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="disp"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2 0 0 0 .9" result="dens"/><feComposite in="disp" in2="dens" operator="in"/></filter>'
        '<filter id="paper-grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .055  0 0 0 0 .133  0 0 0 0 .161  .12 0 0 0 -.05" result="fine"/><feTurbulence type="fractalNoise" baseFrequency="0.02 0.7" numOctaves="1" seed="11" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 .055  0 0 0 0 .133  0 0 0 0 .161  .03 0 0 0 -.01" result="linen"/><feMerge><feMergeNode in="linen"/><feMergeNode in="fine"/></feMerge></filter>'
        '</defs></svg>')

EXTRA_ICONS = 'ICONS.inbox=\'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>\';ICONS.alert=\'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>\';ICONS.offline=\'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>\';ICONS.refresh=\'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>\';ICONS.sun=\'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>\';ICONS.palette=\'<circle cx="13.5" cy="6.5" r=".6"/><circle cx="17.5" cy="10.5" r=".6"/><circle cx="8.5" cy="7.5" r=".6"/><circle cx="6.5" cy="12.5" r=".6"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>\';'
ramps_js = 'var RAMPS=[' + ','.join('{name:"%s",note:"%s",brand:"%s",steps:[%s]}' % (n, no, b, ','.join('["%s","%s"]' % s for s in st)) for n, no, b, st in RAMPS) + '];'
icons_decl = icons_js.replace('const ICONS_LUCIDE=', 'var ICONS=')
if 'var ICONS=' not in icons_decl: raise SystemExit('icons file format changed')
# extra icons the app does not map yet: none required; fall back silently
css = rd(os.path.join(HERE, 'site.css')) + PAPER_CSS; js = rd(os.path.join(HERE, 'site.js'))
# Real React components for the live demos. Build them first with: npm run ds:site
_live = os.path.join(HERE, 'live', 'dist', 'live.js')
live_js = rd(_live).replace('</script', '<\\/script') if os.path.exists(_live) else ''
if not live_js: print('note: ds-fieldcraft/live/dist/live.js not found, live demos left empty (run npm run ds:site)')

doc = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fieldcraft Design System</title>'
       '<meta name="description" content="Tokens, components and patterns behind the Fieldcraft coaching app (portfolio case study).">'
       '<style>%s\n%s</style></head><body>%s<a class="skip" href="#home" id="skip">Skip to content</a><div class="shell"><aside class="side"><a class="brand" href="#home"><span class="tile">%s</span><span><b>Fieldcraft</b><small>Design system</small></span></a>'
       '<div class="sfind">%s<input id="find" type="search" placeholder="Search the system" aria-label="Search the system"></div><nav class="nav" aria-label="Design system">%s</nav></aside>'
       '<div class="main"><header class="top"><div class="r"><button class="menu" aria-label="Menu">%s</button><span class="crumb" id="crumb"></span></div><div class="r"><span class="vbadge">v0.1 · Case study</span>'
       '<div class="theme" role="group" aria-label="Theme"><button data-t="light" aria-label="Light" aria-pressed="true">%s</button><button data-t="dark" aria-label="Dark" aria-pressed="false">%s</button></div></div></header><main id="content" tabindex="-1">%s</main></div></div>'
       '<div class="toast" id="toast" role="status"></div><script>%s\n%s\n%s</script></body></html>') % (
    FONTS, css, DEFS, LOGO, ic('search'), navhtml(), ic('list'), ic('mic').replace('mic', 'moon') if False else '<i data-ic="sun"></i>', ic('moon'),
    ''.join(PAGES), icons_decl, EXTRA_ICONS + ramps_js, js + '\n' + live_js)

os.makedirs(os.path.join(HERE, 'dist'), exist_ok=True)
open(os.path.join(HERE, 'dist', 'index.html'), 'w', encoding='utf-8').write(doc)
print('built dist/index.html', len(doc) // 1024, 'KB')
