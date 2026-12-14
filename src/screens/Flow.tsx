import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { PrivLine } from '../components/PrivLine';
import { Gathering, Results } from './Results';
import { AREAS, SAMPLE_ANSWERS, SCALE } from '../data';
import { CONTENT } from '../content';
import { ROLES } from '../model';
import { useApp } from '../store';
import { prefersReducedMotion } from '../lib';
import { Row } from '../components/Row';

type Phase = { k: 'intro'; i: number } | { k: 'q'; i: number } | { k: 'gather' } | { k: 'result' } | { k: 'offer' };
const dot = (n: number, k: number) => (n < k ? 'on' : n === k ? 'on cur' : '');
const FC_MAX = 3;
const FC_ICON = ['message', 'scale', 'swap', 'rotate', 'breath', 'mic'];
const inert = (on: boolean) => (on ? { inert: '' as unknown as undefined } : {});

function Dots({ count, at, label, from }: { count: number; at: number; label: string; from: number }) {
  /* drawn at the previous step, then moved to this one so the stretch transitions */
  const [shown, setShown] = useState(from >= 0 ? from : at);
  useEffect(() => { const t = window.setTimeout(() => setShown(at), 30); return () => clearTimeout(t); }, [at]);
  return (
    <div className="az-prog" role="progressbar" aria-valuemin={1} aria-valuemax={count} aria-valuenow={at + 1} aria-valuetext={`Step ${at + 1} of ${count}`} aria-label={label}>
      {Array.from({ length: count }, (_, i) => <i key={i} className={dot(i, shown)} />)}
    </div>
  );
}

export function Flow({ mode, atResults = false }: { mode: 'intro' | 'results'; atResults?: boolean }) {
  const { s, d } = useApp();
  const ai = s.prefs.ai;
  const [ph, setPh] = useState<Phase>(mode === 'intro' && !atResults ? { k: 'intro', i: 1 } : { k: 'gather' });
  const [ans, setAns] = useState<number[]>(mode === 'results' || atResults ? [...SAMPLE_ANSWERS] : []);
  const [still, setStill] = useState(false), [rev, setRev] = useState(false), [prevI, setPrevI] = useState(-1);
  const [pick, setPick] = useState(0), [add, setAdd] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const exit = (tab: 'home' = 'home') => { d({ type: 'flow', flow: null }); d({ type: 'tab', tab }); };
  const pages = ['first', 'focus'];
  const [rose, setRose] = useState(mode !== 'intro');
  useEffect(() => { if (rose) return; const t = window.setTimeout(() => setRose(true), 40); return () => clearTimeout(t); }, [rose]);

  /* ---- intro ---- */
  const introTo = (i: number) => {
    if (ph.k !== 'intro') return;
    if (i > pages.length) { setPrevI(-1); setPh({ k: 'q', i: 0 }); return; }
    setRev(i < ph.i); setPrevI(ph.i - 1); setStill(false); setPh({ k: 'intro', i });
  };
  const root = useRef<HTMLDivElement>(null);
  const fit = useCallback(() => {
    const r = root.current; if (!r || !r.classList.contains('kit')) return;
    const st = r.querySelector<HTMLElement>('.in-stage'), pg = r.querySelector<HTMLElement>('.in-page'), tear = r.querySelector<HTMLElement>('.in-tear'), foot = r.querySelector<HTMLElement>('.in-foot');
    const fw = r.querySelector<HTMLElement>('.in-figwrap'), fig = r.querySelector<HTMLElement>('.in-fig');
    if (!st || !tear || !foot) return;
    st.style.height = ''; if (fw) fw.style.removeProperty('--fh');
    const need = tear.offsetHeight + (pg ? pg.offsetHeight : 0) + 8 + foot.offsetHeight + Math.min(40, Math.round(r.clientHeight * 0.045));
    if (fw && fig) { let fh = fig.offsetHeight; while (st.offsetTop + st.offsetHeight > r.clientHeight - need && fh > 52) { fh -= 6; fw.style.setProperty('--fh', fh + 'px'); } }
    const low = Math.max(st.offsetTop + st.offsetHeight, r.clientHeight - need);
    st.style.height = low - st.offsetTop + 'px'; r.style.setProperty('--in-low', low + 'px');
  }, []);
  useLayoutEffect(() => { fit(); });
  useEffect(() => { window.addEventListener('resize', fit); return () => window.removeEventListener('resize', fit); }, [fit]);
  useEffect(() => { if (ph.k !== 'intro' || still) return; root.current?.querySelector<HTMLElement>(pages[ph.i - 1] === 'kitt' ? '.in-kh' : ph.i ? '.in-h' : '.in-hi')?.focus({ preventScroll: true }); }, [ph, still]); // eslint-disable-line

  /* ---- statements: three to a page ---- */
  const AZP = 3, PAGES = Math.ceil(AREAS.length / AZP);
  const rate = (n: number, v: number) => setAns(a => { const x = [...a]; x[n] = v; return x; });
  /* Between pages the old one eases out in the direction of travel and the new one eases in from the other side. Into and out of the gathering screen it is a soft crossfade. Reduced motion: no animation. */
  const [mv, setMv] = useState<null | { dir: 1 | -1; soft: boolean; at: 'out' | 'in' }>(null);
  const moving = useRef(false);
  const move = useCallback((next: Phase, dir: 1 | -1, soft: boolean) => {
    if (moving.current) return;
    if (prefersReducedMotion()) { setPh(next); return; }
    moving.current = true; setMv({ dir, soft, at: 'out' });
    window.setTimeout(() => { setPh(next); setMv({ dir, soft, at: 'in' }); window.setTimeout(() => { setMv(null); moving.current = false; }, soft ? 500 : 320); }, soft ? 280 : 190);
  }, []);
  const nextPage = (i: number) => { setPrevI(i); if ((i + 1) * AZP >= AREAS.length) move({ k: 'gather' }, 1, true); else move({ k: 'q', i: i + 1 }, 1, false); };
  const qBack = (i: number) => { if (i <= 0) { setStill(true); setPh({ k: 'intro', i: pages.length }); } else { setPrevI(i); move({ k: 'q', i: i - 1 }, -1, false); } };
  const onGather = useCallback(() => move({ k: 'result' }, 1, true), [move]);

  /* ---- offer ---- */
  const main = s.prefs.role === 'leader' ? 0 : 1;
  const paths = ROLES[s.prefs.role].paths;
  const picked = (i: number) => s.focus.map(k => CONTENT.focus[k]).filter(f => f.p.includes(i)).map(f => f.t.toLowerCase());
  const suggest = () => { const a = picked(0).length, b = picked(1).length; return b > a ? 1 : a > b ? 0 : main; };
  const sg = suggest();
  const before = s.org === 'before';
  const effort = (i: number) => `about ${Math.round(paths[i].steps.reduce((x, y) => x + y.min, 0) / 60)} hours`;
  const card = (i: number, tag: string, on: boolean) => {
    const pills = s.focus.map(k => CONTENT.focus[k]).filter(f => f.p.includes(i)).map(f => f.t);
    return (
      <button key={i} type="button" className={`fc-card${on ? ' on' : ''}`} role="radio" aria-checked={on} onClick={() => setPick(i)}>
        <span className="fc-dot" aria-hidden="true"><i><Icon name="check" /></i></span>
        <span className="fc-txt">{tag && <span className="fc-tag">{tag}</span>}<b>{paths[i].name}</b>{pills.length > 0 && <span className="fc-pills"><span className="sr-only">Fits your picks: </span>{pills.map(x => <span key={x} className="fc-pill">{x}</span>)}</span>}<span className="fc-meta">{paths[i].parts.length} parts · {effort(i)}</span></span>
      </button>
    );
  };
  const start = () => {
    d({ type: 'kind', kind: 'new' });
    d({ type: 'prefs', patch: { pathway: 'set', primary: (before ? main : pick) as 0 | 1, npaths: add ? '2' : '1', pprog: 'start', pdone: null } });
    exit();
  };

  const bodyCls = `sb-body flush${(ph.k === 'q' && ph.i === 0 && mode === 'intro') || (ph.k === 'result' && mode === 'intro') ? ' in-drop' : ''}`;
  let inner: React.ReactNode = null;

  if (ph.k === 'intro' || ph.k === 'offer') {
    const offer = ph.k === 'offer', i = offer ? 1 : ph.i, up = rose, kit = !offer && pages[i - 1] === 'first';
    const page = offer ? 'offer' : pages[i - 1];
    const fine = page === 'first' && ai ? 'Kitt is AI, not a therapist. In crisis, call or text 988.' : '';
    const full = s.focus.length >= FC_MAX;
    inner = (
      <div ref={root} className={`in-root${still || offer ? ' still' : ''}${up ? ' up' : ''}${kit ? ' kit' : ''}${offer ? ' offer' : ''}`}>
        <div className="in-head" {...inert(!up || offer)}><div className="in-bar"><button type="button" className="az-back" style={i <= 1 ? { visibility: 'hidden' } : undefined} onClick={() => i > 1 && introTo(i - 1)}><Icon name="back" />Back</button></div>
          </div>
        <div className="in-stage" {...inert(!kit)}>{kit && (ai
          ? <><div className="in-figwrap" aria-hidden="true"><div className="in-sprigs" /><div className="in-fig" /></div><h1 className="in-kh" tabIndex={-1}>Hi {s.prefs.name}, I’m Kitt.</h1><p className="in-ks">I’m here to help you prepare for the <span className="in-ul">conversations that matter<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 6 C 18 2, 34 9, 52 5 S 84 3, 99 6" /></svg></span>.</p></>
          : <><h1 className="in-kh" tabIndex={-1}>Welcome, {s.prefs.name}.</h1><p className="in-ks">Fieldcraft helps you build confidence for the moments that matter, one small step at a time.</p></>)}</div>
        <div className="in-sheet" {...inert(!up)}><span className="in-tear" aria-hidden="true" />
          <div className="in-paper"><div className="in-body">
            {up && <div className={`in-page${rev ? ' rev' : ''}`} key={page}>
              {page === 'first' && <><p className="in-pre in-first">You’re about two minutes from your starting point</p><ol className="in-steps">{['Choose what to focus on', 'Rate six statements', 'Get your starting point and plan'].map((t, k) => <li key={t}><span aria-hidden="true">{k + 1}</span>{t}</li>)}</ol></>}
              {page === 'focus' && <><h1 className="in-h" tabIndex={-1}>What would you like to focus on?</h1><p className="in-p">Pick up to three. They help suggest where to start, and you can change them later.</p>
                <div className="fc-rows" role="group" aria-label="Focus areas">{CONTENT.focus.map((x, k) => { const on = s.focus.includes(k); return <Row key={k} variant="focus" on={on} className={!on && full ? 'dim' : ''} aria-pressed={on} onClick={() => d({ type: 'focus', k })}><span className="fc-ic" aria-hidden="true"><Icon name={FC_ICON[k] || 'spark'} /></span><span className="fc-lb">{x.t}</span><span className="fc-ck" aria-hidden="true"><Icon name="check" /></span></Row>; })}</div>
                <p className="sr-only" id="fc-note" aria-live="polite">{full ? 'Three picked. Unpick one to choose another.' : ''}</p>
                </>}
              {page === 'offer' && (before ? <><h1 className="in-h" tabIndex={-1}>Your pathway</h1><p className="in-p">Your employer added this for you.</p><div className="fc-grp" role="group" aria-label="Your pathway">{card(main, 'From your employer', true)}</div><h2 className="fc-q">Add one that fits your picks?</h2>
                <button type="button" className={`fc-card box${add ? ' on' : ''}`} role="checkbox" aria-checked={add} onClick={() => setAdd(a => !a)}><span className="fc-dot" aria-hidden="true"><i><Icon name="check" /></i></span><span className="fc-txt"><span className="fc-tag">Optional</span><b>{paths[1 - main].name}</b><span className="fc-meta">{paths[1 - main].parts.length} parts · {effort(1 - main)}</span></span></button></>
                : <><h1 className="in-h" tabIndex={-1}>Pick your pathway</h1><p className="in-p">A pathway is a guided plan for building a skill, one short step at a time.</p><div className="fc-grp" role="radiogroup" aria-label="Pathways">{card(sg, 'Suggested', pick === sg)}{card(1 - sg, '', pick === 1 - sg)}</div></>)}
            </div>}
          </div>
          <div className="in-foot"><Button block onClick={offer ? start : () => introTo(i + 1)}>{offer ? (before ? 'Start' : 'Start this pathway') : kit ? 'Let’s start' : 'Next'}</Button><PrivLine onOpen={() => d({ type: 'sheet', sheet: 'privacy' })} /><p className={`in-fine${fine ? '' : ' off'}`}>{fine || '\u00a0'}</p></div></div>
        </div>
      </div>
    );
  } else if (ph.k === 'q') {
    const i = ph.i, first = i * AZP, items = AREAS.slice(first, first + AZP), done = items.every((_, k) => ans[first + k] !== undefined), cur = items.findIndex((_, k) => ans[first + k] === undefined);
    inner = (
      <>
        <div className="az-zone sp"><div className="az-top"><button type="button" className="az-back" onClick={() => qBack(i)}><Icon name="back" />Back</button><span className="az-n">{i + 1} of {PAGES}</span></div>
          <Dots count={PAGES} at={i} from={prevI >= 0 && prevI < PAGES ? prevI : -1} label={`Page ${i + 1} of ${PAGES}`} />
          <p className="az-stmt az-ask">How true is each of these for you?</p></div>
        <div className="az-edge sp" aria-hidden="true" />
        <p className="az-hint az-hint-top">{i === 0 ? 'Pick what feels closest. There are no wrong answers.' : 'Last three.'}</p>
        <div className="az-grid">{items.map((q, k) => { const n = first + k, sel = ans[n]; return (
          <div key={n} className={`az-it${cur >= 0 && k !== cur ? ' dim' : ''}`} role="radiogroup" aria-labelledby={`az-l${n}`}><p className="az-itq" id={`az-l${n}`}>{q[1]}</p>
            <div className="az-scale">{SCALE.map((o, v) => <button key={o[0]} type="button" className="az-pt" role="radio" aria-checked={sel === v} aria-label={o[0]} onClick={() => rate(n, v)}>{v + 1}</button>)}</div>
            <div className="az-ends"><span>Never true</span><span className="az-cap" aria-hidden="true">{sel === undefined ? '' : SCALE[sel][0]}</span><span>Always true</span></div></div>); })}</div>
        <div className="az-foot"><Button block disabled={!done} onClick={() => nextPage(i)}>{(i + 1) * AZP >= AREAS.length ? 'See my starting point' : 'Next'}</Button><PrivLine onOpen={() => d({ type: 'sheet', sheet: 'privacy' })} /></div>
      </>
    );
  } else if (ph.k === 'gather') {
    inner = <Gathering onDone={onGather} />;
  } else {
    inner = <Results onWhy={() => d({ type: 'sheet', sheet: 'type' })} onPriv={mode === 'intro' ? () => d({ type: 'sheet', sheet: 'privacy' }) : undefined} answers={ans} picks={mode === 'intro' ? s.focus.map(k => CONTENT.focus[k].t.toLowerCase()) : []} goLabel={mode === 'intro' ? 'Choose your pathway' : 'See my first step'} onGo={mode === 'intro' ? () => { setPick(before ? main : suggest()); setStill(true); setPh({ k: 'offer' }); } : () => exit()} />;
  }
  return (
    <section className="view sub on" id="v-assess" aria-live="polite">
      <div className={`${bodyCls}${mv ? ` mv-${mv.at}${mv.soft ? ' mv-soft' : ''}` : ''}`} style={mv ? { ['--mx' as string]: `${18 * mv.dir}px` } : undefined} key={ph.k === 'intro' ? 'intro' : ph.k + ('i' in ph ? ph.i : '')}>{inner}</div>
    </section>
  );
}
