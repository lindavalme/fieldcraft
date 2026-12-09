import { useMemo, useState, type ReactNode } from 'react';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { Sheet } from '../components/Sheet';
import { ItemRow, SaveButton, SkillCard } from '../components/Items';
import { washSvg } from '../art';
import { AREAS, type AreaName } from '../data';
import { ACT_META, RECENT, planKeys, rowMatchesFilter } from '../discover';
import { CONTENT } from '../content';
import { bld, curPath, fmtIcon, fmtLabel, itemByKey, itemsAll, SKILLS, type Item } from '../model';
import { searchItems } from '../search';
import { useApp } from '../store';

const CHIPS = ['All', 'Skills', 'Activities', 'Short Reads', 'Calm and focus'] as const;
type Chip = (typeof CHIPS)[number];
const SAVED_TYPE: Record<Chip, string[] | null> = { All: null, Skills: ['skill'], Activities: ['act'], 'Short Reads': ['coc'], 'Calm and focus': ['breath', 'med'] };
const onKey = (fn: () => void) => (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

const Head = ({ title, sub, go, label }: { title: string; sub?: string; go?: () => void; label?: string }) => (
  <div className="sh"><div><div className="group">{title}</div>{sub && <small>{sub}</small>}</div>{go && <button type="button" className="sh-go" aria-label={label} onClick={go}><Icon name="arrow" /></button>}</div>
);

function ActivityRow({ x }: { x: Item }) {
  const { toast } = useApp();
  const go = () => toast('Activity opens here');
  return (
    <div className="srow arow" role="button" tabIndex={0} onClick={go} onKeyDown={onKey(go)}>
      <Icon className="atile" name="steps" />
      <span className="arow-t"><span className="eyebrow">{bld(x.f)}</span><b>{x.t}</b><span className="cfoot"><span className="meta">{fmtLabel(x.fmt)} · {ACT_META(x)}</span><SaveButton k={x.key} /></span></span>
    </div>
  );
}
function MindCard({ it }: { it: Item }) {
  const { toast } = useApp();
  const go = () => toast('Guided breathing and meditations are not in this prototype yet');
  return (
    <div className="mcard art" data-tier="3" role="button" tabIndex={0} onClick={go} onKeyDown={onKey(go)}>
      <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: washSvg(it, 'tall') }} />
      <Icon className="mc-play" name="playfill" />
      <span className="mc-body"><span className="mc-t">{it.t}</span><span className="mc-f"><span className="mc-m"><Icon name={fmtIcon(it.fmt)} />{fmtLabel(it.fmt)} · {it.min} min</span><SaveButton k={it.key} /></span></span>
    </div>
  );
}
function RecentRow({ r }: { r: { key: string; when: string; p?: number } }) {
  const { toast, d } = useApp();
  const it = itemByKey(r.key); if (!it) return null;
  const go = () => it.type === 'coc' ? d({ type: 'scene', scene: 'article', art: { id: r.key.replace('coc:', ''), step: null } }) : toast('Skill opens here');
  return (
    <div className="rrow" role="button" tabIndex={0} onClick={go} onKeyDown={onKey(go)}>
      <span className="thumb"><span className="art"><span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: washSvg(it, 'sq') }} /></span>{r.p ? <i className="pb" style={{ ['--w' as string]: `${r.p}%` }} /> : null}</span>
      <span className="rt"><b>{it.t}</b><span className="meta">{fmtLabel(it.fmt)} · {r.p ? `${r.p}% complete` : r.when}</span></span>
      <Icon className="rplay" name="playfill" />
    </div>
  );
}

export function Discover() {
  const { s, d, toast } = useApp();
  const ai = s.prefs.ai;
  const [tab, setTab] = useState<'foryou' | 'browse' | 'saved'>('foryou');
  const [chip, setChip] = useState<Chip>('All');
  const [schip, setSchip] = useState<Chip>('All');
  const [q, setQ] = useState('');
  const fil = s.filters;
  const nFil = fil.fmt.length + (fil.len ? 1 : 0) + fil.fac.length;
  const items = useMemo(itemsAll, []);
  const searching = q.trim().length >= 2;
  const res = searching ? searchItems(s.prefs, q, { limit: 40, prefix: !/\s$/.test(q) }) : [];
  const pass = (it: Item) => rowMatchesFilter(it, fil);

  /* For you */
  const forYou = () => {
    const seen = new Set<string>(), take = (k?: string) => { if (!k || seen.has(k)) return false; seen.add(k); return true; };
    RECENT.filter(x => x.p).forEach(x => take(x.key));
    const recent = RECENT.filter(x => x.p || take(x.key));
    const plan = planKeys(s.prefs);
    const pool = items.filter(x => ['skill', 'act', 'coc', 'breath', 'med'].includes(x.type) && !plan.has(x.key)).sort((a, b) => a.min - b.min);
    const picks = ['skill', 'act', 'coc', 'breath', 'med'].map(t => pool.find(x => x.type === t && take(x.key))).filter((x): x is Item => !!x);
    pool.forEach(x => { if (picks.length < 5 && !picks.includes(x) && take(x.key)) picks.push(x); });
    picks.sort((a, b) => a.min - b.min);
    const more: Item[] = [];
    items.forEach(x => { if (s.prefs.pathway === 'set' && more.length < 3 && (x.type === 'skill' || x.type === 'act') && x.f && ROLE_FOCUS(s.prefs).includes(x.f as AreaName) && !plan.has(x.key) && take(x.key)) more.push(x); });
    return (
      <>
        {ai ? (
          <div className="feat-sheet"><button type="button" className="inv feat" onClick={() => { d({ type: 'rcfg', patch: { side: false } }); d({ type: 'sheet', sheet: 'setup' }); }}>
            <span className="fbg fk" aria-hidden="true" />
            <span className="ft"><span className="ftitle">Practice a hard conversation</span><span className="fsub">Then get feedback.</span><span className="fcta">Rehearse with Kitt</span></span>
          </button></div>
        ) : (
          <div><button type="button" className="feat-walk" onClick={() => d({ type: 'sub', sub: 'walk', from: 'Discover' })}>
            <span className="fw-eb">Walkthrough</span><span className="fw-t">Practice a hard conversation</span><span className="fw-s">Work through an example, one step at a time. Write your own lines as you go.</span><span className="fw-go">Start<Icon name="arrow" /></span>
          </button></div>
        )}
        {picks.length > 0 && <><Head title="Quick starts" sub="Fit one in between meetings" /><div className="skrail">{picks.map(it => <SkillCard key={it.key} it={it} quick />)}</div></>}
        {recent.length > 0 && <><div className="sh"><div className="group">Recent</div><button type="button" className="sh-go" aria-label="See all recent activity" onClick={() => toast('Recent activity is not part of this prototype')}><Icon name="history" /></button></div>{recent.map(r => <RecentRow key={r.key} r={r} />)}</>}
        {more.length > 0 && <><Head title="More for your pathway" sub={curPath(s.prefs).name} go={() => { setTab('browse'); setChip('All'); }} label="See all in Browse" /><div className="skrail">{more.map(it => <SkillCard key={it.key} it={it} quick />)}</div></>}
      </>
    );
  };

  /* Browse */
  const browse = () => {
    const show = (c: Chip) => chip === 'All' || chip === c;
    const skills = SKILLS.map(sk => items.find(i => i.key === `skill:${sk.t}`)!).filter(pass);
    const acts = items.filter(i => i.type === 'act').filter(pass), cocs = items.filter(i => i.type === 'coc').filter(pass);
    const meds = items.filter(i => i.type === 'med').filter(pass), brs = items.filter(i => i.type === 'breath').filter(pass);
    const seeAll = (c: Chip) => () => setChip(c);
    const shelves: ReactNode[] = [];
    if (show('Skills') && skills.length) shelves.push(<div key="sk"><Head title="Skills" sub="Short lessons that build one ability" go={seeAll('Skills')} label="See all Skills" /><div className={`skrail${chip === 'Skills' ? ' stack' : ''}`}>{skills.map(it => <SkillCard key={it.key} it={it} />)}</div></div>);
    if (show('Activities') && acts.length) shelves.push(<div key="ac"><Head title="Activities" sub="Do it now. Done in 15 minutes or less" go={seeAll('Activities')} label="See all Activities" />{acts.map(x => <ActivityRow key={x.key} x={x} />)}</div>);
    if (show('Short Reads') && cocs.length) shelves.push(<div key="co"><Head title="Short Reads" sub="Quick reads, listens and watches for your day" go={seeAll('Short Reads')} label="See all Short Reads" />{cocs.map(x => <ItemRow key={x.key} it={x} />)}</div>);
    if (show('Calm and focus') && (meds.length || brs.length)) shelves.push(
      <div key="mi">
        {meds.length > 0 && <><Head title="Meditate" sub="Reset your mind in 5 to 10 minutes" go={seeAll('Calm and focus')} label="See all meditations" /><div className="skrail mrail">{meds.map(it => <MindCard key={it.key} it={it} />)}</div></>}
        {brs.length > 0 && <><Head title="Breathe" sub="Calm your body in a few minutes" go={seeAll('Calm and focus')} label="See all breathing exercises" /><div className="skrail mrail">{brs.map(it => <MindCard key={it.key} it={it} />)}</div></>}
      </div>,
    );
    return (
      <>
        <div className="fchips">{CHIPS.map(n => <button key={n} type="button" className={`chip ${n === chip ? 'on' : ''}`} onClick={() => setChip(n)}>{n}</button>)}</div>
        {shelves}
        {nFil > 0 && shelves.length === 0 && <div className="empty">No matches. Try clearing a filter.</div>}
      </>
    );
  };

  /* Saved */
  const saved = () => {
    const list = s.saved.slice().reverse().map(itemByKey).filter((x): x is Item => !!x);
    const tf = SAVED_TYPE[schip];
    const shown = list.filter(i => (!tf || tf.includes(i.type)) && pass(i));
    return (
      <>
        {list.length > 0 && <div className="fchips">{CHIPS.map(n => <button key={n} type="button" className={`chip ${n === schip ? 'on' : ''}`} onClick={() => setSchip(n)}>{n}</button>)}</div>}
        <div className="saved-list">{shown.map(i => <ItemRow key={i.key} it={i} type />)}</div>
        {s.saved.length === 0 && <div className="empty">Nothing saved yet. Tap the bookmark on anything to keep it here.</div>}
        {s.saved.length > 0 && shown.length === 0 && <div className="empty">No saved items match. Try another type or clear a filter.</div>}
      </>
    );
  };

  return (
    <>
      <div className="bar"><span className="vmark" role="img" aria-label="Fieldcraft" /><span className="sp" /><button type="button" className="av" aria-label="Settings" onClick={() => d({ type: 'sub', sub: 'settings', from: 'Discover' })}><Icon name="settings" /></button></div>
      <div className="sr-only" role="status" aria-live="polite">{searching ? `${res.length} results for ${q}` : ''}</div>
      <div className={`page${searching ? ' dsearching' : ''}${tab === 'browse' && chip !== 'All' ? ' filtered' : ''}`} id="disc-body">
        <h1 className="m-display">Discover</h1>
        <div className="searchrow">
          <div className="search hm-search dsearch" role="search">
            <Icon className="icf" name="search" />
            <label className="sr-only" htmlFor="d-q">Search Discover</label>
            <input id="d-q" type="search" placeholder="Search Discover" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} value={q}
              onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') { if (q) { setQ(''); e.preventDefault(); } else (e.target as HTMLInputElement).blur(); } else if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />
            {q && <button type="button" className="hm-x" aria-label="Clear search" onClick={() => setQ('')}><Icon name="close" /></button>}
          </div>
          <button type="button" className={`fbtn${nFil ? ' on' : ''}`} aria-label="Filters" hidden={tab === 'foryou'} onClick={() => d({ type: 'sheet', sheet: 'filter' })}><Icon className="icf" name="sliders" /><b className="cnt" hidden={!nFil}>{nFil}</b></button>
        </div>
        <div className="dtabs" role="tablist">
          {([['foryou', 'For you'], ['browse', 'Browse'], ['saved', 'Saved']] as const).map(([k, l]) => (
            <button key={k} type="button" className={`dtab ${k === tab ? 'on' : ''}`} role="tab" aria-selected={k === tab} onClick={() => setTab(k)}>{l}{k === 'saved' && s.saved.length > 0 && <span className="n">{s.saved.length}</span>}</button>
          ))}
        </div>
        {searching ? (
          <div id="d-res">
            {res.length > 0 ? <><p className="d-count" aria-hidden="true">{res.length} {res.length === 1 ? 'result' : 'results'} for “{q.trim()}”</p>{res.map(r => <ItemRow key={r.key} it={r} type eyebrow={false} save={r.type !== 'course'} />)}</>
              : <div className="d-none"><h2>No results for “{q.trim()}”</h2><p>Check the spelling, or try a different word, like stress, feedback or focus.</p><Button variant="secondary" onClick={() => setQ('')}>Browse everything</Button>{ai && <Button variant="secondary" onClick={() => toast('Ask Kitt is in the main prototype')}>Ask Kitt instead</Button>}</div>}
          </div>
        ) : tab === 'foryou' ? forYou() : tab === 'browse' ? browse() : saved()}
      </div>
    </>
  );
}

const ROLE_FOCUS = (p: import('../model').Prefs) => (p.role === 'leader' ? ['Handling disagreements', 'Staying calm', 'Handing off work'] : ['Staying calm', 'Speaking up', 'Handling disagreements']);
void CONTENT; void AREAS;

export function FilterSheet() {
  const { s, d } = useApp();
  const f = s.filters;
  const tog = (k: 'fmt' | 'fac', v: string) => d({ type: 'filters', f: { ...f, [k]: f[k].includes(v) ? f[k].filter(x => x !== v) : [...f[k], v] } });
  const opt = (on: boolean, label: string, fn: () => void) => <button key={label} type="button" className={`opt${on ? ' on' : ''}`} aria-pressed={on} onClick={fn}>{label}</button>;
  const n = f.fmt.length + (f.len ? 1 : 0) + f.fac.length;
  return (
    <Sheet name="filter" label="Filters">
      <h2>Filters</h2>
      <p className="sub">Narrow what you see in Browse and Saved.</p>
      <div className="q">Format</div>
      <div className="opts">{['read', 'watch', 'listen', 'practice'].map(k => opt(f.fmt.includes(k), fmtLabel(k), () => tog('fmt', k)))}</div>
      <div className="q">What you want to build</div>
      <div className="opts">{AREAS.map(a => opt(f.fac.includes(a[0]), a[0], () => tog('fac', a[0])))}</div>
      <div className="q">Length</div>
      <div className="opts">{([['lt5', 'Under 5 min'], ['5-15', '5 to 15 min'], ['gt15', 'Over 15 min']] as const).map(([k, l]) => opt(f.len === k, l, () => d({ type: 'filters', f: { ...f, len: f.len === k ? null : k } })))}</div>
      <Button block onClick={() => d({ type: 'sheet', sheet: null })}>{n ? 'Show results' : 'Show results'}</Button>
      <Button block variant="secondary" onClick={() => d({ type: 'filters', f: { fmt: [], fac: [], len: null } })}>Clear all</Button>
    </Sheet>
  );
}
