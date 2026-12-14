import { useEffect, useRef, useState } from 'react';
import { TextLink } from '../components/TextLink';
import { IconButton } from '../components/IconButton';
import { scrollToEnd } from '../scrollToEnd';
import { Sheet } from '../components/Sheet';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Composer } from '../components/Composer';
import { TrustLine } from '../components/PrivacyTag';
import { KittFace } from '../components/KittFace';
import { useApp } from '../store';
import { useAdvance } from '../advance';
import { BRIEFS, GENERIC_OPENER, HINTS, LEVEL_D, LINES, NAMES, OPENERS, PERSONAS, SCENES, WK_SAY, roleLabel } from '../data';
import { prefersReducedMotion } from '../lib';
import { Chip } from '../components/Chip';

type Msg = { id: number; kind: 'me' | 'char' | 'whisper'; text: string };
let dbMeta = 'Dana · 1 min';

function Typing() { return <div className="typing" role="status" aria-label="Typing"><span className="ty-dots"><i /><i /><i /></span></div>; }

/* The role-play: a scene note, Kitt's whispers, the other person's replies, a timer, Finish for the debrief. */
function Role() {
  const { s, d } = useApp();
  const c = s.rcfg, name = NAMES[c.persona];
  const sceneName = c.scene === 'Something else' ? (c.custom.trim() || 'Something else') : c.scene;
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const t0 = useRef(Date.now()), turn = useRef(0), hint = useRef(0), id = useRef(0), end = useRef<HTMLDivElement>(null);
  const push = (kind: Msg['kind'], text: string) => setMsgs(m => [...m, { id: ++id.current, kind, text }]);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  useEffect(() => {
    push('whisper', 'I’ll stay quiet unless you tap Get a hint. Start whenever you’re ready.');
    setTyping(true);
    later(() => { setTyping(false); push('char', OPENERS[c.scene] ?? GENERIC_OPENER); }, 1300);
    const ts = timers.current;
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { scrollToEnd(end.current, prefersReducedMotion()); }, [msgs.length, typing]);
  const send = (text: string) => {
    push('me', text); setTyping(true);
    later(() => {
      setTyping(false); push('char', LINES[c.level][turn.current % 3]); turn.current++;
      if (turn.current === 3) later(() => push('whisper', 'Strong place to land. Tap End when you want a debrief.'), 700);
    }, 1400);
  };
  const finish = () => {
    timers.current.forEach(clearTimeout);
    if (c.side) d({ type: 'sideEnd' });
    dbMeta = `${name} · ${Math.max(1, Math.round((Date.now() - t0.current) / 60000))} min`;
    d({ type: 'sheet', sheet: 'debrief' });
  };
  const n = name, r = roleLabel(c.persona).toLowerCase();
  const brief = (BRIEFS[c.scene] ?? 'A talk with {n}, your {r}. Say what you saw, what it caused, then ask.').replace('{n}', n).replace('{r}', r);
  return (
    <>
      <div className="rbar">
        <button type="button" className="r-back" onClick={() => { d({ type: 'scene', scene: null }); d({ type: 'tab', tab: 'discover' }); }}><Icon name="back" />Back</button>
        <h1 className="r-title" id="r-scene">{sceneName}</h1>
        <Button variant="secondary" density="compact" aria-label="Finish rehearsal and get feedback" onClick={finish}>Finish</Button>
      </div>
      <div className="rthread" id="r-thread" role="log" aria-live="polite" aria-label="Practice conversation">
        <div className="r-note"><span className="r-tape" aria-hidden="true" /><h2>The scene</h2>
          {c.scene === 'Something else' && <p className="r-custom">{sceneName}</p>}
          <p>{c.side ? `Your first feedback talk with ${n}, a ${r}.` : brief}{c.side && <> <TextLink className="r-change" onClick={() => d({ type: 'sheet', sheet: 'setup' })}>Change</TextLink></>}</p><p className="r-sub">{roleLabel(c.persona)} · {c.level}</p></div>
        {msgs.map(m => m.kind === 'me' ? <div key={m.id} className="m-me">{m.text}</div>
          : m.kind === 'char' ? <div key={m.id} className="m-char"><span className="who">{name} (played by Kitt)</span>{m.text}</div>
          : <div key={m.id} className="m-whisper"><KittFace avatar /><span className="sr-only">Kitt: </span>{m.text}</div>)}
        {typing && <Typing />}
        <div ref={end} />
      </div>
      <div className="rdock">
        <div className="rchips"><Chip onClick={() => { push('whisper', HINTS[hint.current % 3]); hint.current++; }}><Icon className="icf" name="bulb" />Get a hint</Chip></div>
        <Composer placeholder={`Reply to ${name}`} label="Your reply" onSend={send} />
        <TrustLine />
      </div>
    </>
  );
}

export function RehearseView() {
  const { s } = useApp();
  const on = s.scene === 'role';
  return <section id="v-role" className={`view${on ? ' on' : ''}`} aria-hidden={!on}>{on && <Role key={s.rcfg.key} />}</section>;
}

/* Set the scene: used by the side step (built from the chat, editable). */
export function SetupSheet() {
  const { s, d } = useApp();
  const [scene, setScene] = useState(s.rcfg.scene), [who, setWho] = useState(s.rcfg.persona), [lvl, setLvl] = useState(s.rcfg.level), [custom, setCustom] = useState('');
  const start = () => { d({ type: 'rcfg', patch: { scene, persona: who, level: lvl, custom, side: s.rcfg.side, key: s.rcfg.key + 1 } }); d({ type: 'scene', scene: 'role' }); };
  const opt = (on: boolean, label: string, click: () => void, extra = '') => <button key={label} type="button" className={`opt${on ? ' on' : ''}${extra}`} onClick={click}>{label}</button>;
  return (
    <Sheet name="setup" label="Set the scene" paper>
      <h2>Set the scene</h2>
      <p className="sub">Pick a situation. You’ll practice with Kitt, then get feedback.</p>
      <div className="q">What’s the situation?</div>
      <div className="opts">{SCENES.map(x => opt(scene === x, x, () => setScene(x), x === 'Something else' ? ' opt-else' : ''))}</div>
      <div className="else-field" hidden={scene !== 'Something else'}><input className="fld" type="text" placeholder="Describe the situation…" autoComplete="off" aria-label="Describe the situation" value={custom} onChange={e => setCustom(e.target.value)} onKeyDown={e => e.key === 'Enter' && start()} /></div>
      <div className="q">Who are you talking to?</div>
      <div className="opts">{PERSONAS.map(x => opt(who === x, x, () => setWho(x)))}</div>
      <div className="q">How tough are they?</div>
      <div className="opts seg">{(['Open', 'Guarded', 'Resistant'] as const).map(x => opt(lvl === x, x, () => setLvl(x)))}</div>
      <p className="sub">{LEVEL_D[lvl]}</p>
      <Button block onClick={start}>Start practice</Button>
    </Sheet>
  );
}

export function DebriefSheet() {
  const { s, d } = useApp();
  const toPath = () => { d({ type: 'scene', scene: null }); d({ type: 'tab', tab: 'pathway' }); };
  return (
    <Sheet name="debrief" label="Debrief" paper>
      <div className="db-page">
        <h2>Debrief</h2>
        <p className="sub">{dbMeta}</p>
        <h3 className="db-h">What worked</h3><p>You opened with the impact instead of a verdict.</p>
        <h3 className="db-h">Try next time</h3><p>Ask what they saw before you explain your view.</p>
        <h3 className="db-h">Take into the real one</h3><p>Open with one specific moment, then ask how it looked to them.</p>
        <p className="db-moved">This moved Giving feedback +1. <TextLink className="db-link" onClick={() => { d({ type: 'scene', scene: null }); d({ type: 'tab', tab: 'insights' }); }}>See it on Insights</TextLink></p>
      </div>
      <Button block onClick={toPath}>Back to your pathway</Button>
      <Button variant="secondary" block onClick={() => { d({ type: 'scene', scene: null }); d({ type: 'sub', sub: 'reflect', from: 'Discover' }); }}>Write a short reflection</Button>
      <TextLink className="db-again" onClick={() => { d({ type: 'sheet', sheet: null }); d({ type: 'rcfg', patch: { key: s.rcfg.key + 1 } }); }}>Run it again</TextLink>
      <div className="db-strip"><div className="ksb-edge" aria-hidden="true" /><div className="db-strip-z"><button type="button" className="ksb-ask" onClick={() => d({ type: 'kittReq', req: 'debrief' })}><KittFace avatar />Ask Kitt</button></div></div>
    </Sheet>
  );
}

/* The AI-off version of Rehearse: written examples, no Kitt. Notes are private and held in memory only. */
export function Walkthrough() {
  const { s, d, toast } = useApp();
  const advance = useAdvance();
  const on = s.sub === 'walk';
  const [step, setStep] = useState(0), [pick, setPick] = useState(-1), [note, setNote] = useState('');
  useEffect(() => { if (on) { setStep(0); setPick(-1); setNote(''); } }, [on]);
  const save = () => { if (!note.trim()) return false; d({ type: 'wnotes', notes: [note.trim(), ...s.wnotes] }); setNote(''); return true; };
  const back = () => { if (step) setStep(0); else if (s.subFrom === 'Home') { d({ type: 'sub', sub: null }); d({ type: 'tab', tab: 'home' }); } else { d({ type: 'sub', sub: null }); d({ type: 'tab', tab: s.subFrom === 'Pathway' ? 'pathway' : 'discover' }); } };
  const priv = <p className="sb-priv"><b>Private to you.</b> <button className="lnk" type="button" onClick={() => d({ type: 'sheet', sheet: 'privacy' })}>What does this mean?</button></p>;
  const own = pick === 2, said = pick === 0 ? WK_SAY[0] : pick === 1 ? WK_SAY[1] : '';
  return (
    <section id="v-walk" className={`view sub${on ? ' on' : ''}`} aria-hidden={!on}>
      <div className="sb-bar"><button type="button" className="sb-back" onClick={back}><Icon name="back" /><span>{step ? 'Back' : s.subFrom}</span></button></div>
      <div className="sb-body" id="walk-body">{on && (step === 0 ? (
        <>
          <div className="r-note"><span className="r-tape" aria-hidden="true" /><h2>The scene · Step 1 of 2</h2><p>Your first feedback 1:1 with Dana, a former peer. Say what you saw, what it caused, then ask.</p></div>
          <div className="m-char"><span className="who">Dana, in the example</span>Hey. You wanted to talk?</div>
          <h3 className="wk-q" id="wk-q">What would you say?</h3>
          <div className="wk-opts" role="radiogroup" aria-labelledby="wk-q">{WK_SAY.map((t, i) => <button key={i} type="button" className="wk-slip" role="radio" aria-checked={pick === i} onClick={() => setPick(i)}>{t}</button>)}</div>
          <Button block className="wk-go" disabled={pick < 0} onClick={() => setStep(1)}>See what Dana might say</Button>
        </>
      ) : (
        <>
          <div className="r-note"><span className="r-tape" aria-hidden="true" /><h2>The scene · Step 2 of 2</h2><p>{own ? 'You wrote your own line.' : 'You said ' + said}</p></div>
          <div className="m-char"><span className="who">Dana might say</span>I didn’t realize. Is that a big deal?</div>
          <div className="wk-listen"><Icon name="bulb" /><p><b>Listen for</b> whether she’s curious or defending herself. Your next line can invite her view.</p></div>
          <div className="wk-paper"><label htmlFor="wk-note">Your notes</label><textarea id="wk-note" rows={3} placeholder="What would you say next?" value={note} onChange={e => setNote(e.target.value)} /><TextLink className="wk-save" onClick={() => { if (save()) toast('Note saved'); }}>Save note</TextLink></div>
          {s.wnotes.length > 0 && <ul className="wk-notes" aria-label="Saved notes">{s.wnotes.map((n, i) => <li key={i}><span>{n}</span><IconButton label="Delete note" onClick={() => { d({ type: 'wnotes', notes: s.wnotes.filter((_, j) => j !== i) }); toast('Note deleted'); }}><Icon name="trash" /></IconButton></li>)}</ul>}
          {priv}
          <Button block className="wk-go" onClick={() => { save(); advance(); }}>Finish walkthrough</Button>
        </>
      ))}</div>
    </section>
  );
}
