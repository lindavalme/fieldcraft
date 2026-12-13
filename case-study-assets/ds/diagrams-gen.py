import json
R='/home/user/fieldcraft/'
T=json.load(open(R+'design/tokens.json'))['tokens']
F=R+'design/assets/fonts/'
SP,AL,AM,EU='#0E2229','#FAF9F6','#F59E0B','#3A5F56'
CSS=f'''
@font-face{{font-family:Lit;src:url({F}Literata-Medium.woff);font-weight:500}}
@font-face{{font-family:Lit;src:url({F}Literata-SemiBold.woff);font-weight:600}}
@font-face{{font-family:IS;src:url({F}InstrumentSans-Regular.woff);font-weight:400}}
@font-face{{font-family:IS;src:url({F}InstrumentSans-Medium.woff);font-weight:500}}
@font-face{{font-family:IS;src:url({F}InstrumentSans-SemiBold.woff);font-weight:600}}
html,body{{margin:0;background:{AL}}}
text{{font-family:IS,sans-serif;fill:{SP}}}
.h{{font-family:Lit,serif;font-weight:500}}
.k{{font-size:13px;font-weight:600;letter-spacing:.12em;fill:{EU}}}
.n{{font-size:15px;font-weight:600}}
.s{{font-size:14px;fill:#4A5A5F}}
.t{{font-size:13.5px;font-weight:500}}
'''
def page(svg,w,h):
    return f'<!doctype html><meta charset=utf-8><style>{CSS}</style><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{svg}</svg>'
def txt(x,y,s,cls='n',extra=''): 
    return f'<text x="{x}" y="{y}" class="{cls}" {extra}>{s}</text>'
def lum(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in c];return .2126*c[0]+.7152*c[1]+.0722*c[2]
def line(x1,y1,x2,y2,col=SP,w=1.6,dash=''):
    mx=(x1+x2)/2
    return f'<path d="M{x1} {y1} C{mx} {y1} {mx} {y2} {x2} {y2}" fill="none" stroke="{col}" stroke-width="{w}" {dash}/>'
def dot(x,y,col=SP): return f'<circle cx="{x}" cy="{y}" r="4" fill="{col}"/>'

# ---------- 1 token hierarchy
def d1():
    W,H=1600,900;o=[f'<rect width="{W}" height="{H}" fill="{AL}"/>']
    o.append(txt(60,78,'Three layers of tokens','h','style="font-size:40px"'))
    o.append(txt(60,112,'Components ask for a role. A role points at a raw value. Names and values are from design/tokens.json.','s','style="font-size:17px"'))
    for x,k,sub in [(60,'1  RAW VALUES','101 variables in 10 ramps'),(860,'2  ROLES','344 variables: action, text, surface…'),(1250,'3  COMPONENTS','Specs in design/components.json')]:
        o.append(txt(x,150,k,'k')); o.append(txt(x,172,sub,'s'))
    rows=[('neutral','neutral',['0','100','200','300','400','500','600','700','800','900','1000']),('spruce','spruce',None),('eucalyptus','eucalyptus',None),('amber','amber',None),('ember','ember',None),('lagoon','lagoon',None)]
    steps=['100','200','300','400','500','600','700','800','900','1000']
    cy={}
    for i,(nm,g,st) in enumerate(rows):
        st=st or steps; y=230+i*90-22; sw=38
        o.append(txt(60,y+27,nm,'n'))
        for j,s in enumerate(st):
            hx=T[f'--{nm}-{s}']['resolved']
            stroke=f' stroke="#C9CCCB" stroke-width="1"' if lum(hx)>.8 else ''
            o.append(f'<rect x="{160+j*sw}" y="{y}" width="{sw}" height="44" fill="{hx}"{stroke}/>')
        cy[nm]=(y+22,st)
        if j==0: pass
    # rings on used swatches
    def ring(nm,s):
        y,st=cy[nm];x=160+st.index(s)*38
        return f'<rect x="{x-3}" y="{y-22-3}" width="44" height="50" rx="3" fill="none" stroke="{SP}" stroke-width="2.5"/>'
    for nm,s in [('neutral','100'),('spruce','900'),('amber','500')]: o.append(ring(nm,s))
    # chips
    chips={}
    for nm,s,txtc,bg,yy in [('neutral','100',SP,AL,cy['neutral'][0]),('spruce','900',AL,SP,cy['spruce'][0]),('amber','500',SP,AM,cy['amber'][0])]:
        hx=T[f'--{nm}-{s}']['resolved']
        stroke=f' stroke="#C9CCCB"' if nm=='neutral' else ''
        o.append(f'<rect x="620" y="{yy-24}" width="190" height="48" rx="10" fill="{hx}"{stroke}/>')
        o.append(f'<text x="634" y="{yy-3}" class="t" style="fill:{txtc}">--{nm}-{s}</text><text x="634" y="{yy+15}" class="s" style="fill:{txtc};opacity:.85;font-size:13px">{hx}</text>')
        chips[nm]=yy
    # role cards
    roles=[('--action-primary-text','neutral','Alabaster text on Spruce'),('--action-primary-bg','spruce','Spruce fill'),('--action-focal-text','spruce','Spruce text on Amber'),('--action-focal-bg','amber','Amber fill')]
    cyr=[230,320,410,500]
    for (nm,src,desc),yc in zip(roles,cyr):
        o.append(f'<rect x="860" y="{yc-34}" width="290" height="68" rx="12" fill="#fff" stroke="#C9CCCB"/>')
        o.append(txt(878,yc-6,nm,'n')); o.append(txt(878,yc+18,f'{T[nm]["value"]}   ·   {desc}','s','style="font-size:13px"'))
        o.append(line(810,chips[src],860,yc))
        o.append(dot(810,chips[src]))
    # components
    comps=[(198,352,'Button, primary','Spruce fill, Alabaster text',SP,AL,'Aa'),(378,532,'Button, focal','Amber fill, Spruce text. One per Spruce zone',AM,SP,'Aa')]
    for y1,y2,nm,d,bg,fg,s in comps:
        o.append(f'<rect x="1250" y="{y1}" width="290" height="{y2-y1}" rx="14" fill="#fff" stroke="#C9CCCB"/>')
        o.append(txt(1270,y1+34,nm,'n')); o.append(txt(1270,y1+56,d,'s','style="font-size:13px"'))
        o.append(f'<rect x="1270" y="{y1+78}" width="250" height="52" rx="26" fill="{bg}"/><text x="1395" y="{y1+112}" text-anchor="middle" class="t" style="fill:{fg};font-size:17px">Label</text>')
    for yc in (230,320): o.append(line(1150,yc,1250,yc if yc==230 else 320)+dot(1150,yc))
    for yc in (410,500): o.append(line(1150,yc,1250,yc)+dot(1150,yc))
    for yc in (230,320,410,500): o.append(f'<circle cx="1250" cy="{yc}" r="4" fill="{SP}"/>')
    # connection note
    o.append(f'<line x1="60" y1="804" x2="1540" y2="804" stroke="#D9DCDB"/>')
    o.append(txt(60,842,'Components read roles and never a ramp step, so a change to one role updates every component that uses it. Dark mode would remap the roles only: specified, not built.','s','style="font-size:16px"'))
    return page(''.join(o),W,H)

# ---------- 2 AI-ready loop
def box(x,y,w,h,fill='#fff',stroke='#C9CCCB',r=14,sw=1.5): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def arrow(x1,y1,x2,y2,col=SP,w=2.2,curve=None):
    import math
    a=math.atan2(y2-y1,x2-x1);hx=[(x2,y2),(x2-12*math.cos(a-.45),y2-12*math.sin(a-.45)),(x2-12*math.cos(a+.45),y2-12*math.sin(a+.45))]
    d=f'M{x1} {y1} L{x2-8*math.cos(a)} {y2-8*math.sin(a)}' if not curve else curve
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}"/><polygon points="{" ".join(f"{p[0]:.1f},{p[1]:.1f}" for p in hx)}" fill="{col}"/>'
def d2():
    W,H=1600,900;o=[f'<rect width="{W}" height="{H}" fill="{AL}"/>']
    o.append(txt(60,78,'How an agent builds with the system','h','style="font-size:40px"'))
    o.append(txt(60,112,'It reads files, builds, and a command checks the result. Everything shown here is in the repository.','s','style="font-size:17px"'))
    o.append(txt(60,176,'1  READS','k'))
    files=[('llms.txt','Entry point. Says what to read first.'),('CLAUDE.md and docs/DESIGN-RULES.md','The rules in plain text.'),('design/tokens.json','445 variables, generated from src/styles/base.css.'),('design/components.json','21 components: props, variants, tokens, use and avoid.<tspan x="82" dy="20">Plus 22 contrast pairs to check.</tspan>')]
    for i,(a,b) in enumerate(files):
        y=200+i*104
        o.append(box(60,y,470,88)); o.append(txt(82,y+34,a,'n')); o.append(txt(82,y+58,b,'s'))
        o.append(f'<path d="M530 {y+44} C580 {y+44} 580 410 626 410" fill="none" stroke="{SP}" stroke-width="1.6"/>')
    o.append(f'<polygon points="640,410 626,403 626,417" fill="{SP}"/>')
    o.append(txt(660,176,'2  BUILDS','k'))
    o.append(box(640,200,330,420,fill=SP,stroke=SP,r=18))
    o.append(f'<text x="672" y="262" class="h" style="font-size:30px;fill:{AL}">An agent builds</text><text x="672" y="300" class="h" style="font-size:30px;fill:{AL}">a screen</text>')
    for i,l in enumerate(['Reuses a component first','Styles with semantic tokens','Reads content from','content.data.json','Runs ds:check']):
        o.append(f'<text x="672" y="{358+i*30 if i<2 else 358+i*30}" class="s" style="fill:{AL};opacity:.88;font-size:15px">{l}</text>')
    o.append(f'<text x="672" y="590" class="s" style="fill:{AL};opacity:.7;font-size:13.5px">Claude, in this project</text>')
    o.append(arrow(970,410,1050,410))
    o.append(txt(1070,176,'3  CHECKS','k'))
    o.append(box(1050,200,490,420))
    o.append(f'<text x="1074" y="246" class="n" style="font-size:19px">npm run ds:check</text>')
    o.append(txt(1074,272,'Fails, and names the file, when a change:','s'))
    fails=['uses a token that does not exist','leaves design/tokens.json out of date','adds a hard-coded hex or font value','adds a component that is not in the spec','uses a variant the spec does not describe','adds a raw <button> instead of Button','adds an em dash','drops a text and surface pair below its ratio']
    for i,f in enumerate(fails):
        y=306+i*34
        o.append(f'<rect x="1074" y="{y-11}" width="10" height="10" fill="{EU}"/><text x="1098" y="{y}" class="t" style="font-size:15px">{f.replace("<","&lt;").replace(">","&gt;")}</text>')
    # outcomes
    o.append(box(1050,690,230,92,r=14)); o.append(txt(1072,726,'Passes','n')); o.append(txt(1072,752,'Pull request, then CI runs','s','style="font-size:13.5px"')); o.append(txt(1072,770,'lint, tests, build, a11y','s','style="font-size:13.5px"'))
    o.append(box(1310,690,230,92,r=14,stroke=AM,sw=2.5)); o.append(txt(1332,726,'Fails','n')); o.append(txt(1332,752,'The message goes back','s','style="font-size:13.5px"')); o.append(txt(1332,770,'to the agent to fix','s','style="font-size:13.5px"'))
    o.append(arrow(1165,620,1165,688)); o.append(arrow(1425,620,1425,688,col=SP))
    # return loop (amber, the one accent)
    o.append(f'<path d="M1425 782 L1425 840 L805 840 L805 640" fill="none" stroke="{AM}" stroke-width="3"/><polygon points="805,626 797,644 813,644" fill="{AM}"/>')
    o.append(txt(900,868,'Fix and run again','s','style="font-size:14px"'))
    o.append(txt(60,842,'A set of files and a check. It is not a tool server an agent can query.','s','style="font-size:16px"'))
    return page(''.join(o),W,H)

# ---------- 3 ratchet
def d3():
    W,H=1600,760;o=[f'<rect width="{W}" height="{H}" fill="{AL}"/>']
    o.append(txt(60,78,'What the check holds, and what is still open','h','style="font-size:40px"'))
    o.append(txt(60,112,'New work gets no exceptions. Older work is counted in scripts/ds-baseline.json and the counts can only go down.','s','style="font-size:17px"'))
    # left
    o.append(txt(60,176,'NEW CODE','k')); o.append(box(60,200,640,440,fill=SP,stroke=SP,r=18))
    o.append(f'<text x="92" y="262" class="h" style="font-size:30px;fill:{AL}">Fails on the first one</text>')
    for i,l in enumerate(['A new hard-coded hex value','A new font family or font size','A ramp token in component CSS','A new raw <button>','A component that is not in the spec']):
        o.append(f'<rect x="92" y="{314+i*58-11}" width="10" height="10" fill="{AL}"/><text x="118" y="{314+i*58}" class="n" style="fill:{AL};font-weight:500;font-size:17px">{l.replace("<","&lt;").replace(">","&gt;")}</text>')
    o.append(txt(740,176,'OLDER CODE, STILL TO MIGRATE','k'))
    o.append(box(740,200,800,440))
    rows=[('hard-coded hex values',115),('direct ramp color references',257),('raw buttons',83),('px font sizes',69),('font-family values',2)]
    mx=257
    for i,(n,v) in enumerate(rows):
        y=262+i*72
        o.append(txt(772,y,n,'n'))
        o.append(f'<rect x="772" y="{y+14}" width="{int(560*v/mx)+4}" height="22" rx="4" fill="{EU}"/>')
        o.append(f'<text x="{772+int(560*v/mx)+16}" y="{y+32}" class="h" style="font-size:22px">{v}</text>')
    o.append(txt(60,700,'Counts as of 2026-12-13, from npm run ds:check. Raw buttons are mostly chips, tabs, rows and keyboard keys that have no shared component yet.','s','style="font-size:16px"'))
    return page(''.join(o),W,H)
for n,f,w,h in [('01-tokens-three-layers',d1,1600,900),('02-ai-ready-loop',d2,1600,900),('03-check-and-baseline',d3,1600,760)]:
    open(f'/tmp/work/dg/{n}.html','w').write(f()); 
