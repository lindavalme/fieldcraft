import { useEffect, useMemo, useState } from 'react';
import { AREAS, AREA_HELPS, AREA_LINE, AREA_TYPE, PTYPES, SAMPLE_ANSWERS, SCALE } from '../data';
import type { Score } from '../components/Radar';
import { Radar } from '../components/Radar';
import { Toggle } from '../components/Toggle';
import { Button } from '../components/Button';
import { PrivLine } from '../components/PrivLine';
import { Icon } from '../components/Icon';
import { KittFace } from '../components/KittFace';
import { prefersReducedMotion, useCountUp } from '../lib';

/* The "gathering" screen: Kitt, three dots, then the results. */
export function Gathering({ onDone }: { onDone: () => void }) {
  const [mood, setMood] = useState<'thinking' | 'listening'>('thinking');
  useEffect(() => {
    const calm = prefersReducedMotion();
    const flip = calm ? 0 : window.setInterval(() => setMood(m => (m === 'thinking' ? 'listening' : 'thinking')), 700);
    const done = window.setTimeout(onDone, calm ? 700 : 1900);
    return () => { clearInterval(flip); clearTimeout(done); };
  }, [onDone]);
  return (
    <div className="az-zone sp az-gather" role="status">
      <KittFace mood={mood} className="az-gk" />
      <h1 className="az-h">Putting your starting point together.</h1>
      <p className="az-p">Just a moment.</p>
      <span className="typing"><span className="ty-dots" aria-hidden="true"><i /><i /><i /></span></span>
    </div>
  );
}

type View = 'radar' | 'bars';

/* The text the "Why this type?" sheet shows, set when the results page draws. */
export const typeWhy = { n: '', t: '' };

export function Results({ answers = SAMPLE_ANSWERS as readonly number[], goLabel = 'See my first step', onGo, picks = [], onPriv, onWhy }: { onWhy?: () => void; onPriv?: () => void; answers?: readonly number[]; goLabel?: string; onGo?: () => void; picks?: string[] }) {
  const [view, setView] = useState<View>('radar');
  const [seq, setSeq] = useState(!prefersReducedMotion());
  useEffect(() => { if (!seq) return; const t = window.setTimeout(() => setSeq(false), 6200); return () => clearTimeout(t); }, [seq]);
  const scores: Score[] = useMemo(() => AREAS.map((a, i) => ({ n: a[0], v: SCALE[answers[i] ?? 2][1] })), [answers]);
  const avg = Math.round(scores.reduce((t, s) => t + s.v, 0) / scores.length);
  const top = scores.reduce((a, s) => (s.v > a.v ? s : a));
  const low = scores.filter(s => s !== top).reduce((a, s) => (s.v < a.v ? s : a));
  const even = top.v === low.v;
  const type = PTYPES[AREA_TYPE[top.n]];
  typeWhy.n = type.name; typeWhy.t = even ? 'Your six areas are even, so this is the type we start you with.' : `Your type comes from your strongest area, ${top.n}.`;
  const [landed, setLanded] = useState(false);
  const shown = useCountUp(avg, 3800, () => setLanded(true));

  return (
    <>
      <div className="az-zone sp">
        <div className="bar az-top-bar"><span className="vmark" role="img" aria-label="Fieldcraft" /></div>
        <div className="az-hero">
          <div className="az-ty">
            <span className="az-tk">Today you are</span>
            <span className="az-tic"><Icon name={type.icon} /></span>
            <b>{type.name.split(' ').map((w, i) => (i ? w : <span key={i}>{w}<br /></span>))}</b>
          </div>
        </div>
        <p className="az-p az-td">{type.d}{' '}
          <button type="button" className="az-why" aria-haspopup="dialog" onClick={onWhy}>Why this type?</button>
        </p>
      </div>
      <div className="az-edge sp" aria-hidden="true" />
      <div className="az-pg">
        <div className="az-vh">
          <div className="az-sc">
            <span className="az-sl">Resilience score</span>
            <span className="az-nr" role="img" aria-label={`${avg} out of 100`}>
              <span className={`az-num${landed ? ' land' : ''}`} aria-hidden="true"><b className="az-gh">{avg}</b><b className="az-live">{shown}</b></span>
              <span className="az-of" aria-hidden="true">/100</span>
            </span>
          </div>
          <Toggle<View> label="View your six areas as" value={view} onChange={setView}
            options={[{ value: 'radar', label: 'Radar', icon: 'radar' }, { value: 'bars', label: 'Bars', icon: 'list' }]} />
        </div>
        <p className="az-basis">Based on your answers. It moves as you practice.</p>
        <div className="az-bars" hidden={view === 'radar'}>
          {scores.map((s, i) => (
            <div key={s.n} className={`az-bar${s.n === low.n && !even ? ' go' : ''}`} style={{ ['--i' as string]: i }}>
              <span>{s.n}</span><b>{s.v}</b><div className="az-trk"><i style={{ width: `${s.v}%` }} /></div>
            </div>
          ))}
        </div>
        <div className={`az-rad${seq ? ' seq' : ''}`} hidden={view !== 'radar'}>
          <Radar scores={scores} mark={even ? undefined : low.n} best={even ? undefined : top.n} />
        </div>
        <div className="az-cards">
          {even ? (
            <div className="az-res"><div className="az-eb">Where you are</div><b>Even across the six areas</b><span>Any of them is a good place to start.</span></div>
          ) : (
            <>
              <div className="az-res"><div className="az-eb"><i className="az-key top" aria-hidden="true" />Strongest</div><b>{top.n} · {top.v}</b><span>{AREA_LINE[top.n]}</span></div>
              <div className="az-res"><div className="az-eb"><i className="az-key go" aria-hidden="true" />A good place to start</div><b>{low.n} · {low.v}</b><span>{AREA_HELPS[low.n]}</span></div>
            </>
          )}
        </div>
        {picks.length > 0 && <p className="az-lead">You picked {picks.length < 2 ? picks.join('') : picks.slice(0, -1).join(', ') + ' and ' + picks[picks.length - 1]}. They help suggest your pathway next.</p>}
        <Button block className="az-go" onClick={onGo}>{goLabel}</Button>{onPriv && <PrivLine onOpen={onPriv} />}
      </div>
    </>
  );
}
