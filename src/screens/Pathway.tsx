import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { CONTENT } from '../content';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Sheet } from '../components/Sheet';
import { MODE_LABEL, ROLES, orgIdxOf, SKILL_ALL, fmtMin, modeOf, pathModel, stepMeta, stepName, stepRem, type ModelPart, type ModelStep, type PathModel, type StepType } from '../model';
import { useApp } from '../store';
import { useAdvance } from '../advance';
import { hop, hopFly } from '../hop';
import { READS } from '../data';


const STEP_WASH: Record<StepType, string> = { Course: 'terracotta', Skill: 'terracotta', Activity: 'blush', Practice: 'blush', 'Check-in': 'slate' };
const NrRow = ({ cls, onClick, node, children, meta, expanded }: { cls: string; onClick: () => void; node: ReactNode; children: ReactNode; meta?: string; expanded?: boolean }) => (
  <button type="button" className={`nr-row ${cls}`} onClick={onClick} aria-expanded={expanded}>
    <span className="nr-col">{node}</span><span className="nr-t">{children}</span>{meta && <span className="ps-m">{meta}</span>}
  </button>
);
const OrgChip = ({ x }: { x: ModelStep }) => x.org ? <span className="tags"><span className="tag">From your org</span>{x.req && <span className="tag tag-q">Required</span>}</span> : null;
const PinSvg = () => (<><span className="ps-pin"><svg viewBox="0 0 28 36" aria-hidden="true"><path d="M14 36C14 36 2 23 2 14a12 12 0 1 1 24 0c0 9-12 22-12 22z" /><circle cx="14" cy="14" r="4.5" /></svg></span><i className="ps-rip" /></>);

function stepAbout(x: ModelStep, ai: boolean) {
  if (x.type === 'Practice') return ai ? 'The same practice for everyone: a teammate keeps missing handoffs. Find the real cause.' : 'Walk through it before the real one.';
  if (x.type === 'Check-in') return 'A few quick questions on this part.';
  return SKILL_ALL.find(s => s.t === x.t)?.d ?? '';
}

function Step({ x, onOpen, onGo, ai, done }: { x: ModelStep; onOpen: () => void; onGo: () => void; ai: boolean; done: number }) {
  const now = x.st === 'now', practice = x.type === 'Practice' || x.type === 'Check-in';
  const node = <span className="ps-node" data-st={x.st} aria-hidden="true">{now ? <PinSvg /> : x.st === 'done' ? <Icon name="check" /> : null}</span>;
  const text = (<><span className="sr-only">{x.st === 'done' ? 'Done. ' : now ? 'Current step. ' : ''}</span>{stepName(x)}<OrgChip x={x} /></>);
  if (!now) {
    const meta = x.st === 'done' ? '' : practice ? fmtMin(x.min) : stepMeta(x);
    return <li className={`ps-step ${x.st}${hop.pop === x.i ? ' pop' : ''}`}><NrRow cls="ps-b" onClick={onOpen} node={node} meta={meta}>{text}</NrRow></li>;
  }
  const about = stepAbout(x, ai), time = (x.p ?? 0) > 0 ? `${fmtMin(stepRem(x))} left` : fmtMin(x.min);
  return (
    <li className={`ps-step now${hop.pop === x.i ? ' pop' : ''}`}>
      <span className="nr-col">{node}</span>
      <div className="ps-note" data-wash={STEP_WASH[x.type]}>
        <button type="button" className="ps-b" onClick={onOpen}>
          <span className="ps-top">Next up</span><span className="ps-t">{text}</span>
          <span className="ps-meta">{x.type === 'Check-in' ? 'Check in' : MODE_LABEL[modeOf(x)]} · {time}</span>
          {about && <span className="ps-about">{about}</span>}
        </button>
        {(x.p ?? 0) > 0 && <div className="ps-bar" role="img" aria-label={`${x.p} percent done`}><i style={{ width: `${x.p}%` }} /></div>}
        <Button block className="ps-go" onClick={onGo}>{(x.p ?? 0) > 0 || done ? 'Continue' : 'Start'}</Button>
      </div>
    </li>
  );
}

const Folded = ({ cls, li, node, words, onClick }: { cls: string; li: string; node: ReactNode; words: string; onClick: () => void }) => (
  <li className={li}><NrRow cls={cls} onClick={onClick} node={node} expanded={false}><span className="pw-words">{words}</span><i className="pw-chev" aria-hidden="true" /></NrRow></li>
);

interface TrailProps { m: PathModel; onOpen: () => void; onGo: () => void; ai: boolean }
const sway = (y: number) => 12 * Math.sin(y / 46);

function Trail({ m, onOpen, onGo, ai }: TrailProps) {
  const { s, d } = useApp();
  const [all, setAll] = useState(false), [unfold, setUnfold] = useState(false), [past, setPast] = useState(false);
  const root = useRef<HTMLOListElement>(null);
  const sigs = useRef<string[]>([]);
  const [road, setRoad] = useState<{ vb: string; bed: string[]; off: string[]; on: string[]; sig: string } | null>(null);
  const now = m.parts.find(p => p.st === 'now'), fin = !m.next, later = m.parts.filter(p => p.st === 'next');
  const fold = !all && !!now && later.length > 1, hidden = fold ? later.slice(1) : [];
  const nDone = m.parts.filter(p => p.st === 'done').length;
  const key = (p: ModelPart) => `${s.prefs.role}:${s.prefs.primary}:${s.prefs.pprog}:${p.n}`;

  /* One road through every stop, drawn from where the stops actually are. */
  useLayoutEffect(() => {
    const el = root.current; if (!el) return;
    const draw = () => {
      const nodes = [...el.querySelectorAll<HTMLElement>('[data-st]')].filter(n => n.offsetWidth);
      const pos = (n: HTMLElement) => { let x = n.offsetWidth / 2, y = n.offsetHeight / 2; let e: HTMLElement | null = n; while (e && e !== el) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent as HTMLElement | null; } return { x, y, st: n.dataset.st, n }; };
      const pts = nodes.map(pos);
      if (pts.length < 2 || !el.offsetHeight) return;
      pts.forEach(p => p.n.parentElement?.style.setProperty('--dx', `${sway(p.y).toFixed(1)}px`));
      const f = (v: number) => v.toFixed(1);
      const bed: string[] = [], off: string[] = [], on: string[] = []; let sig = '';
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1]; if (b.y - a.y < 4) continue;
        const dy = b.y - a.y, k = Math.max(6, Math.round(dy / 4));
        let dd = `M${f(a.x + sway(a.y))} ${f(a.y)}`;
        for (let j = 1; j <= k; j++) { const t = j / k, y = a.y + dy * t; dd += ` L${f(a.x + (b.x - a.x) * t + sway(y))} ${f(y)}`; }
        sig += dd; bed.push(dd); (b.st === 'next' ? off : on).push(dd);
      }
      /* if two draws keep swapping between two shapes, keep the first (the nodes shift by --dx, which can feed back into their measured position) */
      if (sigs.current[1] === sig) return;
      sigs.current = [sig, sigs.current[0]];
      setRoad(r => (r && r.sig === sig ? r : { vb: `0 0 ${el.offsetWidth} ${el.offsetHeight}`, bed, off, on, sig }));
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(el);
    document.fonts?.ready.then(draw);
    return () => ro.disconnect();
  });

  useLayoutEffect(() => { hopFly(); if (hop.pop !== null) { const t = window.setTimeout(() => { hop.pop = null; }, 1800); return () => clearTimeout(t); } }, [m.done]);
  useLayoutEffect(() => {
    if (s.tab !== 'pathway' || !root.current) return;
    const el = root.current; el.classList.remove('tr-in'); void el.offsetWidth; el.classList.add('tr-in');
  }, [s.tab]);

  const list = (p: ModelPart, extra?: ReactNode) => (
    <ul className="ps-list">{extra}{p.steps.map(x => (<Fragment key={x.i}><Step x={x} ai={ai} done={m.done} onOpen={onOpen} onGo={onGo} />{x.st === 'now' && s.side.items.map(si => (<li key={si.id} className="ps-side"><span className="nr-col" aria-hidden="true"><i className="ps-br" /></span><button type="button" className="ps-sb" onClick={() => d({ type: 'tab', tab: 'home' })}><Icon className="ss-ic" name="branch" /><span className="ss-t"><b>{si.t}</b><small>Side step · {si.when}</small></span></button></li>))}</Fragment>))}</ul>
  );
  const rows: ReactNode[] = [];
  if (now && nDone > 1) rows.push(<Folded key="past" cls="pw-past" li="pt-past" node={<span className="pt-node" data-st="done" aria-hidden="true"><Icon name="check" /></span>} words={`${past ? 'Hide' : 'Show'} ${nDone} finished parts`} onClick={() => setPast(v => !v)} />);
  m.parts.filter(p => !hidden.includes(p)).forEach(p => {
    const factor = CONTENT.factors[p.f];
    if (p === now) {
      const doneInPart = p.steps.filter(x => x.st === 'done');
      const showDone = unfold || doneInPart.length < 2;
      const visible = { ...p, steps: showDone ? p.steps : p.steps.filter(x => x.st !== 'done') };
      rows.push(
        <li key={p.n} className="pt-cur">
          <div className="pt-curh">
            <span className="nr-col"><span className="pt-node" data-st="done" aria-hidden="true">{p.n}</span></span>
            <div className="pt-curt"><h2 className="ps-h"><span className="sr-only">Part {p.n}, {p.done} of {p.total} done: </span>{p.title}</h2><p className="ps-goal">{factor.goal}</p></div>
          </div>
          {list(visible, doneInPart.length >= 2 ? <Folded cls="pw-steps" li="ps-folded" node={<span className="ps-node" data-st="done" aria-hidden="true"><Icon name="check" /></span>} words={`${unfold ? 'Hide' : 'Show'} ${doneInPart.length} finished steps`} onClick={() => setUnfold(v => !v)} /> : null)}
        </li>,
      );
    } else {
      if (p.st === 'done' && !past && nDone > 1 && now) return;
      const open = !!s.partOpen[key(p)], done = p.st === 'done';
      rows.push(
        <li key={p.n} className={`pt-line ${p.st}`}>
          <NrRow cls="pt-head" onClick={() => d({ type: 'part', key: key(p) })} expanded={open} node={<span className="pt-node" data-st={done ? 'done' : 'next'} aria-hidden="true">{done ? <Icon name="check" /> : p.n}</span>}>
            <span className="sr-only">Part {p.n}{done ? ', done' : ''}: </span>{p.title}
          </NrRow>
          {open && list(p)}
        </li>,
      );
    }
  });
  if (fold) rows.push(<Folded key="more" cls="" li="pt-rest" node={<span className="pt-node small" data-st="next" aria-hidden="true" />} words={`Show ${hidden.length} more part${hidden.length > 1 ? 's' : ''}`} onClick={() => setAll(true)} />);
  rows.push(<li key="fin" className="pt-fin"><span className="nr-col"><span className="pt-fern" data-st={fin ? 'done' : 'next'} aria-hidden="true" /></span><b>{fin ? 'You finished every part' : 'Finish'}</b></li>);
  return (
    <ol className="pt-trail tr-in" ref={root}>
      {road && (
        <svg className="tr-svg" aria-hidden="true" viewBox={road.vb}>
          {road.bed.map((p, i) => <path key={`b${i}`} d={p} className="tr-bed" />)}
          {road.off.map((p, i) => <path key={`f${i}`} d={p} className="tr-off" />)}
          {road.on.map((p, i) => <path key={`n${i}`} d={p} pathLength={1} className={`tr-on${hop.pop !== null && i === road.on.length - 1 ? ' tr-fresh' : ''}`} style={{ ['--d' as string]: i }} />)}
        </svg>
      )}
      {rows.map((r, i) => <Fragment key={i}>{r}</Fragment>)}
    </ol>
  );
}

export function Pathway() {
  const { s, d, toast } = useApp();
  const m = pathModel(s.prefs), ai = s.prefs.ai;
  const advance = useAdvance();
  if (m.noPath || !m.path) return <div className="pw-empty"><h2>What do you want to work toward?</h2><p>Pick a pathway to get started.</p></div>;
  const name = m.path.name.replace(/ pathway$/i, '');
  const now = m.parts.find(p => p.st === 'now'), fin = !m.next;
  const stat = now ? `Part ${now.n} of ${m.parts.length}` : fin ? 'All parts done' : `${m.parts.length} parts`;
  const onGo = () => {
    const n = m.next; if (!n) return;
    if (n.type === 'Practice') {
      if (ai) { d({ type: 'rcfg', patch: { scene: 'Find the real cause', persona: 'A teammate', level: 'Guarded', custom: '', side: false, key: s.rcfg.key + 1 } }); d({ type: 'scene', scene: 'role' }); }
      else d({ type: 'sub', sub: 'walk', from: 'Pathway' });
      return;
    }
    if (n.type === 'Skill' && READS[n.t] && modeOf(n) === 'read') { d({ type: 'scene', scene: 'article', art: { id: 'meetings', step: n.t } }); return; }
    advance();
  };
  const onOpen = () => toast('Skill opens here');
  return (
    <>
      <div className="h2-zone pz-zone">
        <div className="bar"><span className="vmark" role="img" aria-label="Fieldcraft" /><span className="sp" /><button type="button" className="av" aria-label="Settings" onClick={() => d({ type: 'sub', sub: 'settings', from: 'Pathway' })}><Icon name="settings" /></button></div>
        <button type="button" className="pz-name" aria-haspopup="dialog" aria-label={`Your pathway: ${name}. Switch pathway`} onClick={() => d({ type: 'sheet', sheet: 'switch' })}><b>{name}</b><span className="pz-chev" aria-hidden="true" /></button>
        <p className="pz-sub">
          <span className="pz-segs" aria-hidden="true">{m.parts.map(p => <i key={p.n} className={p.st} style={p.st === 'now' ? { ['--p' as string]: `${Math.round((p.done / p.total) * 100)}%` } : undefined} />)}</span>
          <span>{stat} · {m.done} done, {m.total - m.done} to go</span>
        </p>
      </div>
      <div className="h2-edge" aria-hidden="true" />
      <div className="h2-page pz-page"><Trail m={m} onOpen={onOpen} onGo={onGo} ai={ai} /></div>
    </>
  );
}

export function SwitchSheet() {
  const { s, d } = useApp();
  const [pick, setPick] = useState<number>(s.prefs.primary);
  const m = pathModel(s.prefs), cur = s.prefs.primary;
  const ok = pick !== cur;
  return (
    <Sheet name="switch" label="Switch pathway">
      <h2>Switch pathway</h2>
      {ROLES[s.prefs.role].paths.map((q, i) => {
        const dn = i === cur ? m.done : q.at, pt = q.parts[q.steps[Math.min(dn, q.steps.length - 1)]?.part ?? 0];
        return (
          <button key={q.name} type="button" className={`gl-row${pick === i ? ' on' : ''}`} aria-pressed={pick === i} onClick={() => setPick(i)}>
            <span>{i === orgIdxOf(s.org, s.prefs) && <span className="fc-tag">From your employer</span>}<b>{q.name}</b><small>Next up: {pt.title} · {Math.round((Math.min(dn, q.steps.length) / q.steps.length) * 100)}% complete</small></span>
            <span className="gl-ck">{pick === i && <Icon name="check" />}</span>
          </button>
        );
      })}
      <p className="pc-note">{pick === cur ? 'This is your current pathway.' : ''}</p>
      <Button block disabled={!ok} onClick={() => { d({ type: 'prefs', patch: { primary: pick as 0 | 1, pdone: null } }); d({ type: 'sheet', sheet: null }); d({ type: 'toast', text: `Switched to ${ROLES[s.prefs.role].paths[pick].name}` }); }}>Switch to this pathway</Button>
      {!s.prefs.ai && <p className="sub">Not on the list? Browse everything in Discover.</p>}
    </Sheet>
  );
}

export function PartDoneSheet() {
  const { s, d } = useApp();
  const m = pathModel(s.prefs), n = Number(s.area);
  const pt = m.parts.find(p => p.n === n) ?? m.parts[0];
  const next = m.parts.find(p => p.st === 'now');
  const f = CONTENT.factors[pt.f];
  const did = pt.steps.filter(q => q.type !== 'Check-in');
  const v = { ['--t' as string]: `var(--part-${f.tk}-surface)`, ['--m' as string]: `var(--part-${f.tk}-mid)`, ['--i' as string]: `var(--part-${f.tk}-ink)` };
  return (
    <Sheet name="part" label={`Part ${pt.n} done`}>
      <div className="pr-done" style={v}>
        <span className="pr-big"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: f.g }} /></span>
        <h2 id="part-h">Part {pt.n} done</h2>
        <p className="sub">You’re better equipped to {f.out}.</p>
        {did.length > 0 && <ul className="pr-did" aria-label="What you finished">{did.map(q => <li key={q.t}><span className="pc-node"><Icon name="check" /></span>{q.t}</li>)}</ul>}
        <Button block onClick={() => d({ type: 'sheet', sheet: null })}>{next ? `Continue to Part ${next.n}: ${CONTENT.factors[next.f].title}` : 'See your pathway'}</Button>
      </div>
    </Sheet>
  );
}
