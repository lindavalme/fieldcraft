import html
R='/home/user/fieldcraft/design/assets/fonts/'
SP,AL,AM,EU='#0E2229','#FAF9F6','#F59E0B','#3A5F56'
btn=open('/tmp/work/btn.txt').read().rstrip('\n').split('\n')
out=open('/tmp/work/dscheck.txt').read().rstrip('\n').split('\n')
def e(s): return html.escape(s)
left=''.join(f'<div class="ln"><span class="no">{5+i}</span><span class="tx">{e(l)}</span></div>' for i,l in enumerate(btn))
# keep the real "ghost" line: highlight variant row in terminal only
term=''
for l in out:
    if l.startswith('[components]'): term+=f'<div class="t fail">{e(l)}</div>'
    elif l.strip()=='' : term+='<div class="t">&nbsp;</div>'
    else: term+=f'<div class="t">{e(l)}</div>'
page=f'''<!doctype html><meta charset=utf-8><style>
@font-face{{font-family:Lit;src:url({R}Literata-Medium.woff);font-weight:500}}
@font-face{{font-family:IS;src:url({R}InstrumentSans-Medium.woff);font-weight:500}}
@font-face{{font-family:IS;src:url({R}InstrumentSans-SemiBold.woff);font-weight:600}}
body{{margin:0;background:{AL};width:1600px;height:900px;position:relative;font-family:IS}}
.h{{position:absolute;left:60px;top:40px;font:500 36px Lit;color:{SP}}}
.p{{position:absolute;top:150px;height:680px;border-radius:16px;box-sizing:border-box}}
.lab{{position:absolute;top:118px;font:600 13px IS;letter-spacing:.12em;color:{EU}}}
.L{{left:60px;width:760px;background:#fff;border:1.5px solid #C9CCCB;padding:24px 22px}}
.R{{left:860px;width:680px;background:{SP};padding:24px 28px}}
.cap{{font:500 14px IS;color:#4A5A5F;margin-bottom:14px}}
.ln{{display:flex;gap:14px;font:12.5px/1.55 "DejaVu Sans Mono",monospace;color:{SP}}}
.no{{width:22px;text-align:right;color:#8A9598;flex:none}}.tx{{white-space:pre-wrap;word-break:break-word}}
.R .cap{{color:#B9C4C6}}
.t{{font:13.5px/1.6 "DejaVu Sans Mono",monospace;color:{AL};white-space:pre-wrap;word-break:break-word;margin-bottom:2px}}
.cmd{{font:600 14px "DejaVu Sans Mono",monospace;color:{AL};margin-bottom:10px}}
.fail{{border-left:4px solid {AM};padding-left:12px;margin:14px 0 14px -16px}}
.diff{{margin-top:18px;padding-top:16px;border-top:1px solid #3A4E55}}
.d{{font:12.5px/1.6 "DejaVu Sans Mono",monospace;color:#B9C4C6;white-space:pre-wrap;word-break:break-word}}
.foot{{position:absolute;left:60px;top:850px;font:15px IS;color:#4A5A5F}}
</style>
<div class=h>Rules an agent can read, and a check that runs</div>
<div class=lab style="left:60px">THE RULES: ONE ENTRY IN design/components.json</div>
<div class=lab style="left:860px">THE CHECK: npm run ds:check AFTER A DELIBERATE BREAK</div>
<div class="p L"><div class=cap>Button, lines 5 to 17: props, variants, states, tokens, use and avoid.</div>{left}</div>
<div class="p R"><div class=cap>An undocumented variant was added to src/components/Button.tsx (line 3):</div>
<div class=d style="color:#9ED0C5">+ type Variant = 'primary' | 'focal' | 'tonal' | 'secondary' | 'card' | 'cardTonal' | 'ghost';</div>
<div class=diff><div class=cmd>$ npm run ds:check</div>{term}</div></div>
<div class=foot>Real file text and real command output from the repository. The break was made in a scratch copy and not committed.</div>
'''
open('/tmp/work/comp.html','w').write(page)
