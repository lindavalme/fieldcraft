import { useMemo } from 'react';
import { TextLink } from '../components/TextLink';
import { useCountWhen } from '../lib';
import { typeWhy } from './Results';
import { Radar, type Score } from '../components/Radar';
import { Toggle } from '../components/Toggle';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { Sheet } from '../components/Sheet';
import { ItemRow } from '../components/Items';
import { AREAS, PTYPES, SCALE, type AreaName } from '../data';
import { DIMS, itemByKey, AREA_PICKS, type Item } from '../model';
import { useApp } from '../store';

const MOVED = { n: 'Giving feedback' as AreaName, d: 1 };
const avg = (k: 'a' | 'b') => Math.round(DIMS.reduce((t, d) => t + d[k], 0) / DIMS.length);
const keyOf = (n: AreaName, hi: AreaName, lo: AreaName) => n === hi ? <i className="az-key st" aria-hidden="true" /> : n === lo ? <i className="az-key go" aria-hidden="true" /> : null;

export function Insights() {
  const { s, d } = useApp();
  const v = avg('b');
  const hi = DIMS.reduce((a, x) => (x.b > a.b ? x : a)), lo = DIMS.reduce((a, x) => (x.b < a.b ? x : a));
  const view = s.fview;
  const t = PTYPES.navigator;
  typeWhy.n = t.name; typeWhy.t = `Your type comes from your strongest area, ${hi.n}.`;
  const cnt = useCountWhen(v, 3800, s.tab === 'insights');
  const scores: Score[] = DIMS.map(x => ({ n: x.n, v: x.b }));
  const rows = useMemo(() => DIMS.slice().sort((a, b) => Number(b.n === MOVED.n) - Number(a.n === MOVED.n) || b.b - a.b), []);
  return (
    <div className="page h2body" id="ins-page">
      <div className="h2-zone" id="ins-zone">
        <div className="bar">
          <span className="vmark" role="img" aria-label="Fieldcraft" /><span className="sp" />
          <button type="button" className="av" aria-label="Settings" onClick={() => d({ type: 'sub', sub: 'settings', from: 'Insights' })}><Icon name="settings" /></button>
        </div>
        <h1 className="pz-eb ins-eb">Resilience score</h1>
        <div className="in-big" role="img" aria-label={`${v} out of 100`}><span className={`in-num${cnt.landed ? ' land' : ''}`} aria-hidden="true">{cnt.n}</span><span className="in-of" aria-hidden="true">/100</span></div>
        <p className="in-line">Your last session moved {MOVED.n} +{MOVED.d}. <button type="button" className="in-why" onClick={() => d({ type: 'sheet', sheet: 'why' })}>Why?</button></p>
        <div className="ins-typewrap">
          <button type="button" className="ins-type" onClick={() => d({ type: 'toast', text: 'The full report is not part of this prototype' })}>
            <span className="ins-tic" aria-hidden="true"><Icon name={t.icon} /></span>
            <span className="ins-tt"><small>Today you are</small><b>{t.name}</b></span>
            <Icon className="icf" name="arrow" /><span className="sr-only">See what this means for you</span>
          </button>
          <TextLink onSpruce className="ins-whyt" aria-haspopup="dialog" onClick={() => d({ type: 'sheet', sheet: 'type' })}>Why this type?</TextLink>
        </div>
      </div>
      <div className="h2-edge" aria-hidden="true" />
      <div className="h2-page">
        <div className="sh in-sh">
          <div className="az-eb az-eb2 in-lab">Your six areas</div>
          <Toggle<'radar' | 'list'> label="Scores view" value={view} onChange={x => d({ type: 'fview', v: x })} options={[{ value: 'radar', label: 'Radar', icon: 'radar' }, { value: 'list', label: 'List', icon: 'list' }]} />
        </div>
        <div id="dims">
          {view === 'list' ? rows.map(x => {
            const mv = x.n === MOVED.n;
            return (
              <div key={x.n} className={`dim${mv ? ' mv' : ''}`} role="button" tabIndex={0} style={{ ['--a' as string]: `${x.a}%`, ['--b' as string]: `${x.b}%` }} onClick={() => d({ type: 'sheet', sheet: 'area', area: x.n })}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); d({ type: 'sheet', sheet: 'area', area: x.n }); } }}>
                <div className="top"><span className="dn">{keyOf(x.n, hi.n, lo.n)}{x.n}</span><span>{mv && <em className="es-chip">+{MOVED.d} new</em>}<i className="es-mvn">{x.b}</i></span></div>
                <div className="mt"><div className="band" /><div className="tick" /></div>
              </div>
            );
          }) : <div className="ins-rad"><Radar scores={scores} mark={lo.n} best={hi.n} ghost={DIMS.map(x => x.a)} onPick={n => d({ type: 'sheet', sheet: 'area', area: n })} /></div>}
        </div>
        <p className="legend">
          <span className="az-key st" aria-hidden="true" />Strongest <span className="az-key go" aria-hidden="true" />A good place to start
          <br />{view === 'radar' ? 'Dashed line: your first check in September. Tap an area to see more.' : 'The mark on each line is where your last check put you.'}
        </p>
        <div className="group">Progress this quarter</div>
        {['Completed 3 courses', 'Finished Listening without fixing · helped lift Giving feedback', 'Reached stage 2 on your pathway'].map(m => (
          <div key={m} className="ms"><Icon className="ck" name="check" /><span>{m}</span></div>
        ))}
      </div>
    </div>
  );
}

export function WhySheet() {
  const { s, d } = useApp();
  return (
    <Sheet name="why" label="Why these moved" paper className="sheet-folded">
      <h2>Why these moved</h2>
      <p className="sub">From your last session</p>
      <h3 className="why-h">What counted</h3>
      <p className="why-p">Finishing “Give tough feedback”{s.prefs.ai ? ' with Kitt' : ''}. It adds up to 1 point to {MOVED.n}, the area it builds. Smaller steps carry forward until they make a whole point.</p>
      <h3 className="why-h">Why only a little</h3><p className="why-p">Practice moves a score one small step at a time. An area can gain at most 2 points a week.</p>
      <h3 className="why-h">What brings it down</h3><p className="why-p">Nothing but a new check. Missed weeks never lower a score.</p>
      <Button block onClick={() => d({ type: 'sheet', sheet: null })}>Close</Button>
    </Sheet>
  );
}

export function AreaSheet() {
  const { s, d } = useApp();
  const dim = DIMS.find(x => x.n === s.area) ?? DIMS[0];
  const hi = DIMS.reduce((a, x) => (x.b > a.b ? x : a)), lo = DIMS.reduce((a, x) => (x.b < a.b ? x : a));
  const items = (AREA_PICKS[dim.n] ?? []).map(k => itemByKey(k)).filter((x): x is Item => !!x);
  const qi = AREAS.findIndex(q => q[0] === dim.n);
  const ans = SCALE.reduce((a, o) => (Math.abs(o[1] - dim.a) < Math.abs(a[1] - dim.a) ? o : a));
  const ai = s.prefs.ai;
  return (
    <Sheet name="area" label={`About ${dim.n}`}>
      <h2 id="fac-t">{dim.n}</h2>
      {(dim === hi || dim === lo) && <p className="fac-k" id="fac-k">{dim === hi ? <><i className="az-key st" aria-hidden="true" />Strongest</> : <><i className="az-key go" aria-hidden="true" />A good place to start</>}</p>}
      <div className="fac-tn" id="fac-s">
        <p className="fac-sc"><b>{dim.b}</b> out of 100</p>
        <div className="dim fac-dim" style={{ ['--a' as string]: `${dim.a}%`, ['--b' as string]: `${dim.b}%` }}><div className="mt"><div className="band" /><div className="tick" /></div></div>
        <div className="fac-ends"><span>First check, September · {dim.a}</span><span>Now · {dim.b} <em className="es-chip">+{dim.b - dim.a}</em></span></div>
      </div>
      <p className="fac-w">{dim.w[s.prefs.role]}</p>
      {qi >= 0 && <div className="fac-said"><div className="az-eb">What you told us</div><p className="fac-q">“{AREAS[qi][1]}”</p><p className="fac-a">Your first answer: <b>{ans[0]}</b></p></div>}
      <div id="fac-list">{items.length > 0 && <><div className="group">Build it</div>{items.map(i => <ItemRow key={i.key} it={i} eyebrow={false} save={false} />)}</>}</div>
      {ai && <Button block onClick={() => d({ type: 'toast', text: 'Practice with Kitt is in the main prototype' })}>Practice this with Kitt</Button>}
      <Button block variant={ai ? 'secondary' : 'primary'} onClick={() => d({ type: 'sheet', sheet: null })}>Close</Button>
    </Sheet>
  );
}
