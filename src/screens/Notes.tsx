import { useEffect, useRef, useState } from 'react';
import { SubView } from '../components/SubView';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { useApp } from '../store';
import { prefersReducedMotion } from '../lib';

export function Priv({ className = 'sb-priv' }: { className?: string }) {
  const { d } = useApp();
  return <p className={className}><b>Private to you.</b> <button className="lnk" type="button" onClick={() => d({ type: 'sheet', sheet: 'privacy' })}>What does this mean?</button></p>;
}
const ord = (n: number) => { const q = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (q[(v - 20) % 10] || q[v] || q[0]); };
const NOTE_Q = ['What happened', 'What I noticed in myself', 'What I will try next time'];

export function Kept() {
  const { s, d, toast } = useApp();
  const [more, setMore] = useState(-1);
  const from = s.subFrom;
  const back = () => { if (from === 'Settings') d({ type: 'sub', sub: 'settings', from: 'Home' }); else { d({ type: 'sub', sub: null }); d({ type: 'tab', tab: 'home' }); } };
  return (
    <SubView name="kept" back={from === 'Settings' ? 'Back' : from} onBack={back}>
      {s.kept.length === 0 ? (
        <div className="k-empty"><h1 className="sb-h">Kept</h1>
          <div className="k-mid"><div className="k-art" aria-hidden="true"><span className="k-wash" /><span className="k-fern" /></div><h2>No kept notes yet</h2><p>Notes you save from check-ins, and reflections you fold and keep, land here. Only you can see them.</p></div><Priv /></div>
      ) : (
        <>
          <h1 className="sb-h">Kept notes</h1>
          <p className="sb-lead tight"><b>Private to you.</b> <button className="lnk" type="button" onClick={() => d({ type: 'sheet', sheet: 'privacy' })}>What does this mean?</button></p>
          <div className="k-list">{s.kept.map((n, i) => (
            <div key={n.d + n.t} className={`k-row${more === i ? ' open' : ''}`}>
              <button type="button" className="k-open" aria-label={`Open note: ${n.t}, ${n.d}`} onClick={() => d({ type: 'sub', sub: 'note', from: 'Kept', ix: i })}><span className="k-th" aria-hidden="true" /><div className="k-t"><b>{n.d}</b><span>{n.t}</span></div></button>
              <button type="button" className="k-more" aria-label="Note options" onClick={() => setMore(more === i ? -1 : i)}>⋯</button>
              <div className="k-del">
                <Button variant="secondary" density="compact" onClick={() => { d({ type: 'kept', notes: s.kept.filter((_, j) => j !== i) }); setMore(-1); toast('Deleted'); }}>Delete for good</Button>
                <Button variant="secondary" density="compact" onClick={() => setMore(-1)}>Cancel</Button>
              </div>
            </div>
          ))}</div>
        </>
      )}
    </SubView>
  );
}

export function Note() {
  const { s, d, toast } = useApp();
  const [sure, setSure] = useState(false);
  const n = s.kept[s.noteIx];
  useEffect(() => setSure(false), [s.noteIx, s.sub]);
  return (
    <SubView name="note" back="Kept notes" onBack={() => d({ type: 'sub', sub: 'kept', from: s.subFrom === 'Kept' ? 'Settings' : s.subFrom })}>
      {n && <>
        <div className="rf-sheet kn-sheet">
          <div className="rf-meta"><span>{n.d.split(',')[0]}</span><span>{n.d.split(',').slice(1).join(',').trim()}</span></div>
          <h1>{n.t}</h1>
          {NOTE_Q.map((q, k) => <div key={q}><div className="rf-q">{q}</div><p className={`kn-a${n.a[k] ? '' : ' empty'}`}>{n.a[k] || 'Nothing written'}</p></div>)}
        </div>
        <div className="kn-foot">
          <Priv className="sb-priv rf-priv" />
          <div className="kn-del">
            <div hidden={sure}><Button variant="secondary" block onClick={() => setSure(true)}>Delete this note</Button></div>
            <div className="kn-sure" hidden={!sure}><p>Delete this note for good? This cannot be undone.</p>
              <div className="kn-btns"><Button onClick={() => { d({ type: 'kept', notes: s.kept.filter((_, j) => j !== s.noteIx) }); d({ type: 'sub', sub: 'kept' }); toast('Deleted'); }}>Delete for good</Button><Button variant="secondary" onClick={() => setSure(false)}>Cancel</Button></div></div>
          </div>
        </div>
      </>}
    </SubView>
  );
}

export function Credits() {
  const { d, s } = useApp();
  const a = (h: string, t: string) => <a href={h} target="_blank" rel="noopener">{t}</a>;
  return (
    <SubView name="credits" back="Settings" onBack={() => d({ type: 'sub', sub: 'settings', from: s.subFrom })}>
      <h1 className="sb-h">Credits</h1>
      <p className="sb-lead">Fieldcraft uses these illustrations, photographs, icons and fonts.</p>
      <div className="cr-sprig" aria-hidden="true" />
      <div className="cr-grp"><h2>Illustrations</h2><p>Kitt and the leaf and plant drawings were made with AI image tools.</p></div>
      <div className="cr-grp"><h2>Photographs</h2><p>Torn-paper edges by {a('https://unsplash.com/@thatmattlane', 'Matt Lane')}. Folded paper by {a('https://unsplash.com/@indieground', 'Indieground Design')}. Crumpled paper by {a('https://unsplash.com/@bartco86', 'Bart Wesolek')}. All on {a('https://unsplash.com', 'Unsplash')}.</p></div>
      <div className="cr-grp"><h2>Icons</h2><p>{a('https://lucide.dev', 'Lucide')}, under the ISC license.</p></div>
      <div className="cr-grp"><h2>Typefaces</h2><p>Instrument Sans and Literata, used under the SIL Open Font License.</p></div>
      <div className="cr-grp"><p className="small">Fieldcraft is a concept prototype. Credits are shown for the artwork in this version.</p></div>
    </SubView>
  );
}

/* Reflection: three prompts, then Fold and keep, which plays the fold-and-seal animation. */
let foldRuns = 0;
export function Reflect() {
  const { s, d } = useApp();
  const on = s.sub === 'reflect';
  const title = 'How did the 1:1 with Dana go?';
  const [v, setV] = useState(['She got quiet when I named the effect.', 'I wanted to fill the silence.', '']);
  const [fold, setFold] = useState<null | { n: number }>(null);
  useEffect(() => { if (on) { setV(['She got quiet when I named the effect.', 'I wanted to fill the silence.', '']); setFold(null); } }, [on]);
  const keep = () => { setFold({ n: s.kept.length + 1 }); d({ type: 'kept', notes: [{ d: 'Thu, Dec 4', t: title, a: v }, ...s.kept] }); };
  const back = () => { d({ type: 'sub', sub: null }); d({ type: 'tab', tab: s.subFrom === 'Discover' ? 'discover' : s.subFrom === 'Pathway' ? 'pathway' : s.subFrom === 'Insights' ? 'insights' : 'home' }); };
  return (
    <section id="v-reflect" className={`view sub${on ? ' on' : ''}`} aria-hidden={!on}>
      <div className="sb-bar"><button type="button" className="sb-back" onClick={back}><Icon name="back" /><span>Back</span></button><span className="sb-note">Draft saved</span></div>
      <div className="sb-body" id="rf-body">
        <div className="rf-sheet">
          <div className="rf-meta"><span>Thursday</span><span>Dec 4</span></div>
          <h1 id="rf-title">{title}</h1>
          {NOTE_Q.map((q, i) => <div key={q}><label className="rf-q" htmlFor={`rf-${i + 1}`}>{q}</label><textarea id={`rf-${i + 1}`} rows={2} value={v[i]} onChange={e => setV(x => x.map((y, j) => (j === i ? e.target.value : y)))} /></div>)}
        </div>
        <Button block className="rf-go" onClick={keep}>Fold and keep</Button>
        <Priv className="sb-priv rf-priv" />
      </div>
      <div className={`fs${fold ? ' on' : ''}`} id="fs" aria-live="polite">{fold && <Fold title={title} rows={NOTE_Q.map((q, i) => [q, v[i]] as [string, string])} n={fold.n} />}</div>
    </section>
  );
}

export function Fold({ title, rows, n, onHome }: { title: string; rows: [string, string][]; n: number; onHome?: () => void }) {
  const { d } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const c = <><div className="meta"><span>Thursday</span><span>Dec 4</span></div><h2>{title}</h2>
    {rows.map(([q, t]) => <div key={q}><div className="eye">{q}</div><div className="line">{t}</div></div>)}</>;
  useEffect(() => {
    const f = (id: string) => root.current!.querySelector<HTMLElement>('#' + id)!, E = 'cubic-bezier(.4,0,.2,1)';
    const anims: Animation[] = [];
    const K = foldRuns++ ? 0.27 : 0.53;
    const A = (el: HTMLElement, kf: Keyframe[], delay: number, dur: number, ease?: string) => {
      const lin = ease === 'linear' && dur < 300;
      const a = el.animate(kf, { delay: delay * (lin ? 1 : K), duration: Math.max(1, dur * (lin ? 1 : K)), fill: 'forwards', easing: ease || E }); anims.push(a); return a;
    };
    const host = root.current!.closest<HTMLElement>('.fs')!; host.onclick = () => anims.forEach(a => a.playState === 'running' && a.finish());
    const env = [f('fs-eb'), f('fs-ef'), f('fs-fbox'), f('fs-seal')];
    if (prefersReducedMotion()) {
      f('fs-sheet').style.display = 'none';
      env.forEach(e => A(e, [{ opacity: 0, transform: 'translateY(-40px)' }, { opacity: 1, transform: 'translateY(-40px)' }], 0, 200, 'linear'));
      f('fs-flap').style.transform = 'rotateX(0deg)'; f('fs-flap').style.background = '#D9BD8F'; f('fs-fbox').style.zIndex = '4';
      A(f('fs-kept'), [{ opacity: 0 }, { opacity: 1 }], 100, 200, 'linear');
      return () => { host.onclick = null; anims.forEach(a => a.cancel()); };
    }
    [f('fs-eb'), f('fs-ef'), f('fs-fbox')].forEach(e => A(e, [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }], 300, 700));
    A(f('fs-pB'), [{ transform: 'rotateX(0deg) translateZ(0)' }, { transform: 'rotateX(-180deg) translateZ(2px)' }], 0, 760, 'cubic-bezier(.45,.05,.25,1)');
    A(f('fs-pT'), [{ transform: 'rotateX(0deg) translateZ(0)' }, { transform: 'rotateX(180deg) translateZ(4px)' }], 520, 760, 'cubic-bezier(.45,.05,.25,1)');
    A(f('fs-ssh'), [{ opacity: 1, height: '360px' }, { opacity: 1, height: '120px', top: '120px' }], 0, 1280, 'cubic-bezier(.45,.05,.25,1)');
    const sh = f('fs-sheet');
    /* one continuous path: a small tilt as it lifts, then down into the envelope, easing out at the end */
    A(sh, [{ transform: 'translate(0,0) scale(1) rotate(0deg)', easing: 'cubic-bezier(.3,0,.4,1)' }, { offset: 0.18, transform: 'translate(0,-6px) scale(1) rotate(-1.5deg)', easing: 'cubic-bezier(.45,0,.3,1)' }, { offset: 0.6, transform: 'translate(0,150px) scale(.62) rotate(0deg)', easing: 'cubic-bezier(.3,0,.2,1)' }, { transform: 'translate(0,262px) scale(.62) rotate(0deg)' }], 900, 2100, 'linear');
    A(f('fs-flap'), [{ transform: 'rotateX(180deg)', background: '#9A7545' }, { transform: 'rotateX(90deg)', background: '#9A7545', offset: 0.5 }, { transform: 'rotateX(89deg)', background: '#D9BD8F', offset: 0.51 }, { transform: 'rotateX(0deg)', background: '#D9BD8F' }], 2900, 560, 'cubic-bezier(.45,.05,.25,1)');
    A(f('fs-fbox'), [{ zIndex: 1 }, { zIndex: 1, offset: 0.4 }, { zIndex: 4, offset: 0.41 }, { zIndex: 4 }], 2900, 560, 'linear');
    A(f('fs-seal'), [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1.12)', offset: 0.6 }, { opacity: 1, transform: 'scale(1)' }], 3350, 460, 'cubic-bezier(.3,1.4,.5,1)');
    env.forEach(e => A(e, [{ transform: 'translateY(0)' }, { transform: 'translateY(-40px)' }], 3700, 620, 'cubic-bezier(.3,0,.2,1)'));
    A(sh, [{ opacity: 1 }, { opacity: 0 }], 2900, 1, 'linear');
    A(f('fs-kept'), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], 3800, 520, 'cubic-bezier(.2,.8,.2,1)');
    return () => { host.onclick = null; anims.forEach(a => a.cancel()); };
  }, []);
  return (
    <div className="fs-stage" ref={root}>
      <div className="fs-sheet" id="fs-sheet"><div className="fs-ssh" id="fs-ssh" />
        <div className="fs-panel fs-pM"><div className="fs-face"><div className="fs-c">{c}</div></div></div>
        <div className="fs-panel fs-pB" id="fs-pB"><div className="fs-face"><div className="fs-c">{c}</div></div><div className="fs-face back" /></div>
        <div className="fs-panel fs-pT" id="fs-pT"><div className="fs-face"><div className="fs-c">{c}</div></div><div className="fs-face back" /></div></div>
      <div className="fs-eb" id="fs-eb"><div className="back" /><div className="gr" /></div>
      <div className="fs-flapbox" id="fs-fbox"><div className="fs-flap" id="fs-flap" /></div>
      <div className="fs-ef" id="fs-ef"><div className="lip" /><div className="front" /><div className="gr" /></div>
      <div className="fs-seal" id="fs-seal"><i /></div>
      <div className="fs-kept" id="fs-kept"><h1>Kept</h1><p>Your note is folded and stored in kept notes. It is the {ord(n)} one. You can find all your notes in Settings.</p><Priv />
        <div className="fs-btns"><Button block onClick={() => { onHome?.(); d({ type: 'sub', sub: null }); d({ type: 'tab', tab: 'home' }); }}>Back to Home</Button><button type="button" className="lnk fs-open" onClick={() => { onHome?.(); d({ type: 'sub', sub: 'kept', from: 'Home' }); }}>Open kept notes</button></div></div>
    </div>
  );
}
