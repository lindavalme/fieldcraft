import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { CHECKINS, NEW_STEP, NOTE_ASK, NEXT_UP, SKIP_LINE, type HomeKind, type Pill as PillT } from '../data';
import { Button } from '../components/Button';
import { PrivLine } from '../components/PrivLine';
import { Pill } from '../components/Pill';
import { Icon } from '../components/Icon';
import { KittFace } from '../components/KittFace';
import { Thread } from '../components/Thread';
import { Composer } from '../components/Composer';
import type { KittThread } from '../kitt';
import type { SideItem } from '../store';
import { prefersReducedMotion } from '../lib';

export type HomeState = 'rest' | 'chat' | 'note' | 'band';
export interface HomeModel { s: HomeState; answered: boolean; skipped: boolean; undo: boolean; saved: boolean; savedFirst?: boolean }
export const HOME_START: HomeModel = { s: 'rest', answered: false, skipped: false, undo: false, saved: false };

interface Props {
  onPractice: () => void; onOpen: () => void; onRead: (title: string) => void; onWalk: () => void; onKept: () => void; onPrivacy: () => void;
  home: HomeModel; kind: HomeKind; ai: boolean; side: SideItem[];
  thread: KittThread; threadHere: boolean; card: ReactNode;
  onPill: (p: PillT) => void; onSkip: () => void; onUndo: () => void; onResume: () => void; onCollapse: () => void;
  org?: string | null; onOrg?: () => void;
  onFreeText: (t: string) => void; onSettings: () => void; onWrite: () => void; onSave: (text: string) => void; onSideStart: (x: SideItem) => void;
}

const LEAF = (
  <svg className="hk-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
);

/* Drag up on the sheet's grab bar or the Next up peek row to collapse or open it; a tap still works (js/kit.js). */
function useUpDrag(fn: () => void) {
  const y0 = useRef<number | null>(null), id = useRef(0), dragged = useRef(false);
  return {
    onPointerDown: (e: React.PointerEvent) => { y0.current = e.clientY; id.current = e.pointerId; dragged.current = false; },
    onPointerMove: (e: React.PointerEvent) => { if (y0.current === null || e.pointerId !== id.current) return; if (y0.current - e.clientY > 36) { dragged.current = true; y0.current = null; fn(); } },
    onPointerUp: () => { y0.current = null; },
    onClickCapture: (e: React.MouseEvent) => { if (dragged.current) { e.stopPropagation(); e.preventDefault(); } dragged.current = false; },
  };
}

export function Home(p: Props) {
  const { home, kind, ai, side, thread, threadHere, card } = p;
  const zone = useRef<HTMLDivElement>(null), lastH = useRef(0), lastS = useRef<HomeState>(home.s);
  const [note, setNote] = useState('');
  const grabDrag = useUpDrag(p.onCollapse), peekDrag = useUpDrag(home.s === 'chat' ? p.onCollapse : p.onSkip);

  /* The sheet slides from its old height to its new one (360 ms), and the torn edge rides with it. Reduced motion: no slide. */
  useLayoutEffect(() => {
    const z = zone.current; if (!z) return;
    const h1 = z.offsetHeight, h0 = lastH.current;
    if (lastS.current !== home.s && h0 && h1 !== h0 && !prefersReducedMotion()) z.animate([{ height: `${h0}px`, minHeight: 0 }, { height: `${h1}px`, minHeight: 0 }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
    lastH.current = h1; lastS.current = home.s;
  });

  const c = CHECKINS[kind];
  const step = kind === 'new' ? { kick: 'First up', title: NEW_STEP.title, meta: NEW_STEP.meta } : NEXT_UP;
  const { s } = home;
  /* with AI off a check-in has no chat: the pills answer it and a note box is the way to say more */
  const label = ai ? <div className="h2-kit"><KittFace /><span>Kitt</span></div> : <div className="h2-kit">{LEAF}<span>Check-in</span></div>;
  const tall = ai && (s === 'rest' || s === 'band');
  const skipBtn = <button type="button" className="tlink on-spruce hk-skip" onClick={p.onSkip}>Skip for now</button>;
  let body: ReactNode;
  const first = kind === 'new' && s === 'rest';
  const quick = (ph: string) => <div className="composer hk-quick"><div className="field"><textarea rows={1} enterKeyHint="enter" placeholder={ph} aria-label={ph.replace('Or w', 'W')} onFocus={p.onWrite} /></div></div>;
  if (first) {
    body = (
      <>
        {label}
        <p className="hk-ctx" id="hk-ctx">Your pathway is ready, Sam. First up:</p>
        <p className="hk-q" id="hk-q">{NEW_STEP.title}</p><p className="h2-small hk-newmeta">{NEW_STEP.meta}</p>
        <Button variant="focal" block onClick={() => p.onRead(NEW_STEP.title)}>Start reading</Button>
        {ai ? <Composer placeholder="Or tell me what’s on your mind" label="Reply to Kitt" onSend={p.onFreeText} onOpen={p.onOpen} /> : quick('Or write what’s on your mind')}
      </>
    );
  } else if (s === 'rest') {
    body = (
      <>
        {label}
        {c.ctx && <p className="hk-ctx" id="hk-ctx">{c.ctx}</p>}
        <p className="hk-q" id="hk-q">{c.q}</p>
        <div className="hk-pills" role="group" aria-labelledby={c.ctx ? 'hk-ctx hk-q' : 'hk-q'}>{c.pills.map(x => <Pill key={x.id} onClick={() => p.onPill(x)}>{x.label}</Pill>)}</div>
        {ai ? <Composer placeholder="Or say it in your own words" label="Reply to Kitt" onSend={p.onFreeText} onOpen={p.onOpen} /> : (kind !== 'moved' && quick('Or write a note'))}
        {skipBtn}
      </>
    );
  } else if (s === 'chat') {
    body = <>{label}{threadHere && <div className="hk-slot"><Thread thread={thread} card={card} /></div>}</>;
  } else if (s === 'note') {
    body = (
      <>
        {label}
        <label className="hk-ask" htmlFor="hk-note">{NOTE_ASK[kind]}</label>
        <textarea id="hk-note" className="hk-ta" autoFocus rows={4} enterKeyHint="enter" placeholder="Write as much or as little as you like." value={note} onChange={e => setNote(e.target.value)} />
        <div className="hk-row"><Pill solid disabled={!note.trim()} onClick={() => { p.onSave(note); setNote(''); }}>Save to Kept notes</Pill>{skipBtn}</div>
        <PrivLine spruce onOpen={p.onPrivacy} />
      </>
    );
  } else {
    const nu = (
      <div className="hk-nu">
        <div className="h2-eb">{step.kick}</div><h2 className="h2-title">{step.title}</h2><p className="h2-small">{step.meta}</p>
        <Button variant="focal" block onClick={() => p.onRead(step.title)}>{kind === 'new' ? 'Start reading' : 'Start'}</Button>
      </div>
    );
    body = home.undo ? (
      <>{ai && label}<div className="hk-undo">{ai && <p>{SKIP_LINE}</p>}<button type="button" className="tlink on-spruce hk-lnk" onClick={p.onUndo}>Undo</button></div>{nu}</>
    ) : home.skipped ? (
      <><p className="hk-done hk-resume"><button type="button" className="tlink on-spruce hk-lnk" onClick={p.onResume}>Resume check-in</button></p>{nu}</>
    ) : (
      <><p className="hk-done"><svg className="hk-ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m8 12.5 3 3 5-6" /></svg><span>{ai ? 'Thanks for checking in.' : 'Thanks. That is everything for today.'}</span></p>{nu}</>
    );
  }
  const rows = side.length > 0 && (
    <div className="ss-rows">
      {side.map(x => (
        <div key={x.id} className="ss-row">
          <Icon className="ss-ic" name="branch" />
          <span className="ss-t"><b>{x.t}</b><small>Side step · {x.when}</small></span>
          <button type="button" className="ss-go" aria-label={`Start: ${x.t}, side step`} onClick={() => p.onSideStart(x)}>Start</button>
        </div>
      ))}
    </div>
  );
  const firstRow = (
    <div className="ss-rows"><div className="ss-row"><Icon className="ss-ic" name="mic" /><span className="ss-t"><b>Practice a hard conversation</b><small>Whenever you like · 15 min · Kitt plays the other person</small></span><button type="button" className="ss-go" aria-label="Start: practice a hard conversation" onClick={p.onPractice}>Start</button></div></div>
  );
  const firstRowOff = (
    <div className="ss-rows"><div className="ss-row"><Icon className="ss-ic" name="steps" /><span className="ss-t"><b>Walk through a hard conversation</b><small>Whenever you like · Work through an example, one step at a time</small></span><button type="button" className="ss-go" aria-label="Start: walk through a hard conversation" onClick={p.onWalk}>Start</button></div></div>
  );
  const nextCard = (
    <>
      <div className="h2-eb">{step.kick}</div><h2 className="h2-title">{step.title}</h2><p className="h2-small">{step.meta}</p><Button block onClick={() => p.onRead(step.title)}>Start</Button>
    </>
  );
  return (
    <div className="page h2body">
      <div ref={zone} className={`h2-zone hz-${s}${tall ? ' hz-tall' : ''}`}>
        <div className="bar">
          <span className="vmark" role="img" aria-label="Fieldcraft" /><span className="sp" />
          <button type="button" className="av" aria-label="Settings" onClick={p.onSettings}><Icon name="settings" /></button>
        </div>
        {body}
        {s === 'chat' && <button type="button" className="hk-grab" aria-label="Collapse chat" aria-expanded="true" onClick={p.onCollapse} {...grabDrag} />}
      </div>
      <div className="h2-edge" aria-hidden="true" />
      <div className="h2-page">
        {p.org && s !== 'chat' && s !== 'note' && <button type="button" className="fc-org" aria-haspopup="dialog" onClick={p.onOrg}><span><span className="fc-tag">New from your employer</span><b>{p.org}</b></span><i aria-hidden="true">›</i></button>}
        {s === 'chat' || s === 'note' ? (
          <button type="button" className="hk-peek" onClick={s === 'chat' ? p.onCollapse : p.onSkip} {...peekDrag}><span><span className="hk-peek-eb">Next up</span>{kind === 'new' ? NEW_STEP.title : NEXT_UP.title}</span><span aria-hidden="true">›</span></button>
        ) : s === 'rest' ? (<>{first ? (ai ? firstRow : firstRowOff) : nextCard}{rows}</>) : (
          <>{rows}{home.saved && <p className="hk-saved">Saved to <button type="button" className="lnk" onClick={p.onKept}>Kept notes</button>. {home.savedFirst ? <>You can find all your notes in <button type="button" className="lnk" onClick={p.onSettings}>Settings</button>.</> : 'Private to you.'}</p>}</>
        )}
      </div>
    </div>
  );
}
