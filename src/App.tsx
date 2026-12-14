import { flushSync } from 'react-dom';
import { TextLink } from './components/TextLink';
import { Button } from './components/Button';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Home, HOME_START, type HomeModel } from './screens/Home';
import { Pathway, SwitchSheet, PartDoneSheet } from './screens/Pathway';
import { Insights, AreaSheet, WhySheet } from './screens/Insights';
import { Discover, FilterSheet } from './screens/Discover';
import { Settings, PrivacySheet, TypeSheet } from './screens/Settings';
import { Scrim, Toast } from './components/Sheet';
import { AppProvider, useApp, type Tab } from './store';
import { DEFS_SVG } from './defs.html';
import { pathModel, orgIdxOf, ROLES } from './model';
import { RehearseView, SetupSheet, DebriefSheet, Walkthrough } from './screens/Rehearse';
import { Kept, Note, Credits, Reflect, Fold } from './screens/Notes';
import { Article } from './screens/Article';
import { Flow } from './screens/Flow';
import { Drawer } from './components/Drawer';
import { AskKitt } from './components/AskKitt';
import { useKittThread } from './kitt';
import { Keyboard } from './components/Keyboard';
import { Scenarios } from './components/Scenarios';
import { NOTE_ASK, FLOW, GUESS, NOT_SURE, WRAP, type CardKey, CHECKINS, NEW_STEP, SIDE_WHEN, SKIP_LINE, type Pill } from './data';
import { TabBar } from './components/TabBar';
import { Cover } from './components/Cover';
import { FrameBar } from './components/FrameBar';
import { useFitToWindow } from './useFitToWindow';
import { BACK, GATE, EMBED, COVER, FRAMED } from './mode';

export function App() { return <AppProvider><Shell /></AppProvider>; }


function Shell() {
  const { s: app, d: dispatch } = useApp();
  const tab = app.tab;
  const setTab = (t: Tab) => dispatch({ type: 'tab', tab: t });
  const [home, setHome] = useState<HomeModel>(HOME_START);
  const [sheet, setSheet] = useState(false);
  const [covered, setCovered] = useState(COVER);
  const coverBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (covered) coverBtn.current?.focus({ preventScroll: true }); }, [covered]);
  const flow = app.flow, results = flow;
  const thread = useKittThread();
  const timer = useRef(0);

  const ai = app.prefs.ai, kind = app.kind;
  const stripOn = ai && !flow && !app.scene && !app.sub && (tab !== 'home' || (home.s === 'band' && (home.answered || home.skipped)));
  const openSheet = useCallback(() => {
    if (thread.messages.length === 0) thread.say('Hi Sam. What would you like to talk through?');
    setSheet(true);
  }, [thread]);
  const [from, setFrom] = useState<null | 'debrief'>(null);
  const fromRef = useRef(from); fromRef.current = from;
  const closeSheet = () => { setSheet(false); if (fromRef.current === 'debrief') { setFrom(null); dispatch({ type: 'sheet', sheet: 'debrief' }); } else if (home.s === 'chat') toBand(); };
  /* Back first puts the keyboard away, then the sheet closes on the next press. */
  const backOrClose = () => { const a = document.activeElement; if (a instanceof HTMLTextAreaElement && a.closest('.ksb')) { a.blur(); return; } closeSheet(); };
  useEffect(() => {
    if (app.kittReq !== 'debrief') return;
    dispatch({ type: 'kittReq', req: null }); dispatch({ type: 'sheet', sheet: null });
    thread.reset(); setFrom('debrief'); setSheet(true);
    thread.say('Here is what stood out in your rehearsal. What would you like to look at first?', () => {
      if (mood.current !== 'nervous') return;
      thread.say('You told me you were nervous about Dana. How does it feel now?', () => thread.offer([
        { label: 'Calmer', onPick: () => thread.say('Good. That is what the practice is for. Keep the opening you liked best.') },
        { label: 'Still nervous', onPick: () => thread.say('That is fine. One more run of the opening, out loud, usually settles it.') },
      ]));
    });
  }, [app.kittReq]); // eslint-disable-line react-hooks/exhaustive-deps
  const chatTitle = thread.messages.find(m => m.who === 'me')?.text.slice(0, 40) || 'New chat';
  const newChat = () => { dispatch({ type: 'drawer', on: false }); dispatch({ type: 'sess', sess: app.sess, chatLive: true }); thread.reset(); setSheet(true); thread.say('Hi Sam. What would you like to talk through?'); };
  const resume = () => { dispatch({ type: 'drawer', on: false }); setSheet(true); };
  const openSess = (i: number) => {
    const x = app.sess[i]; dispatch({ type: 'drawer', on: false }); thread.reset(); setSheet(true);
    thread.say(`Here’s where we left off in “${x.t}”.`, () => thread.say(x.s, () => thread.say('Want to pick it back up?')));
  };

  const [kb, setKb] = useState(false);
  const [offerCard, setOfferCard] = useState<null | 'side' | 'reflect' | 'talk' | 'feedback' | 'stretched'>(null);
  const toBand = () => {
    setOfferCard(null);
    /* closing the chat before Sam said anything puts the check-in back as it was */
    if (!thread.messages.some(m => m.who === 'me')) { thread.reset(); setHome(HOME_START); return; }
    setHome(h => ({ ...h, s: 'band' }));
  };

  /* Kitt's offer for the talk with Dana: start it, keep it as a side step, or let it go. It never changes the pathway. */
  const sideCard = (
    <div className="hk-sug hk-side">
      <div className="hk-sug-eb">Kitt suggests · Rehearse</div><h3>Practice the talk with Dana</h3><p>15 min · Kitt plays Dana</p>
      <button type="button" className="ss-x" aria-label="No thanks" onClick={() => { thread.add('me', 'No thanks'); setOfferCard(null); dispatch({ type: 'sideNo' }); wrap('Okay. I will not offer that one again.'); }}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      <div className="ss-btns">
        <Button variant="card" onClick={() => { thread.add('me', 'Start practice'); setOfferCard(null); setSheet(false); toBand(); dispatch({ type: 'rcfg', patch: { scene: 'Give tough feedback', persona: 'A former peer', level: 'Guarded', custom: '', side: true, key: app.rcfg.key + 1 } }); dispatch({ type: 'scene', scene: 'role' }); }}>Start practice</Button>
        <Button variant="cardTonal" onClick={() => { thread.add('me', 'Save for later'); setOfferCard(null); dispatch({ type: 'sideAdd', item: { id: 'dana', t: 'Practice the talk with Dana', min: 15, when: SIDE_WHEN } }); wrap('Saved. It waits under Next up, and your pathway stays as it is.'); }}>Save for later</Button>
      </div>
    </div>
  );
  const reflectCard = (
    <div className="hk-sug"><div className="hk-sug-eb">Kitt suggests · Reflection</div><h3>Capture what happened</h3><p>5 min · Kitt asks, you answer</p>
      <Button variant="card" onClick={() => { setOfferCard(null); setSheet(false); toBand(); dispatch({ type: 'sub', sub: 'reflect', from: 'Home' }); }}>Start reflection</Button></div>
  );
  /* New learner: one suggested next step as a card, then two other short options and a way into Discover. */
  const openRead = (id: string, step: string | null) => { setSheet(false); toBand(); dispatch({ type: 'scene', scene: 'article', art: { id, step } }); };
  const FIRST = {
    talk: { eb: 'Kitt suggests · Rehearse', t: 'Practice a hard conversation', m: '15 min · Kitt plays the other person', v: 'Start practice', go: () => { setSheet(false); toBand(); dispatch({ type: 'rcfg', patch: { scene: 'Give tough feedback', persona: 'A teammate', level: 'Guarded', custom: '', side: false } }); dispatch({ type: 'sheet', sheet: 'setup' }); }, skip: 'x', more: ['meetings', 'calm'] },
    feedback: { eb: 'Kitt suggests · Your first step', t: NEW_STEP.title, m: NEW_STEP.meta, v: 'Start', go: () => openRead('meetings', NEW_STEP.title), skip: 'x', more: ['meetings', 'calm'] },
    stretched: { eb: 'Kitt suggests · A short step', t: 'What to do after the sixth interruption', m: '4 min · Read', v: 'Start', go: () => openRead('focus', null), skip: 'focus', more: ['calm', 'purpose'] },
  } as const;
  const firstNode = (k: 'talk' | 'feedback' | 'stretched') => { const f = FIRST[k]; return (<>
    <div className="hk-sug"><div className="hk-sug-eb">{f.eb}</div><h3>{f.t}</h3><p>{f.m}</p>
      <div className="ss-btns"><Button variant="card" onClick={f.go}>{f.v}</Button>
        <button type="button" className="ss-lnk" onClick={() => { setOfferCard(null); thread.add('me', 'Not now'); wrap(WRAP); }}>Not now</button></div></div>
    <TextLink onSpruce className="hk-more-link" onClick={() => { setSheet(false); toBand(); setTab('discover'); }}>Browse more in Discover</TextLink>
  </>); };
  const cardNode = offerCard === 'side' ? sideCard : offerCard === 'reflect' ? reflectCard : offerCard ? firstNode(offerCard) : null;
  /* Kitt's reply to a check-in answer (or typed text): reflect, ask one open question when there is one, then offer one thing. */
  const mood = useRef<string | null>(null);
  const wrap = (line: string) => thread.say(line, () => thread.offer([{ label: 'Back to Home', onPick: () => { setSheet(false); toBand(); } }]));
  const showCard = (card: CardKey) => {
    const wantsSide = kind === 'checkin' && !app.side.declined && app.side.items.length < 2;
    if (card === 'side' && !wantsSide) thread.offer([{ label: 'Practice it', onPick: () => { setSheet(false); toBand(); dispatch({ type: 'rcfg', patch: { scene: 'Give tough feedback', persona: 'A former peer', level: 'Guarded', custom: '', side: true, key: app.rcfg.key + 1 } }); dispatch({ type: 'scene', scene: 'role' }); } }, { label: 'Not now', onPick: () => wrap(WRAP) }]);
    else setOfferCard(card);
  };
  const play = (key: string) => {
    const f = FLOW[key]; if (!f) return;
    if (key === 'ready' || key === 'nervous') mood.current = key;
    setHome(h => ({ ...h, s: 'chat', answered: true }));
    thread.sayAll(f.say, () => {
      if (!f.ask) { showCard(f.card); return; }
      thread.say(f.ask.q, () => thread.offer([
        ...f.ask!.opts.map(o => ({ label: o.label, onPick: () => thread.say(o.say, () => showCard(f.card)) })),
        { label: 'Something else', onPick: elseSay },
      ]));
    });
  };
  const elseSay = () => { thread.say('Okay. What is on your mind?'); setTimeout(() => document.querySelector<HTMLTextAreaElement>('.ksb .kdock textarea')?.focus({ preventScroll: true }), 120); };
  const answer = (p: Pill) => {
    if (!ai && (kind === 'checkin' || kind === 'after') && p.id !== 'insights') { setHome(h => ({ ...h, s: 'note' })); return; }
    if (!ai) { setHome(h => ({ ...h, s: 'band', answered: true })); if (p.id === 'insights') setTab('insights'); return; }
    if (p.id === 'insights') { setHome(h => ({ ...h, s: 'band', answered: true })); setTab('insights'); return; }
    if (p.id === 'gotit') { setHome(h => ({ ...h, s: 'band', answered: true })); return; }
    if (!thread.messages.some(m => m.who === 'kitt')) {   /* a pill tapped on Home: open the chat with the question above Sam's answer, as when the composer is tapped first */
      const c = CHECKINS[kind]; thread.reset(); thread.add('kitt', (c.ctx ? c.ctx + ' ' : '') + c.q); thread.add('me', p.label); setSheet(true);
    }
    if (p.id === 'else') { setHome(h => ({ ...h, s: 'chat', answered: true })); elseSay(); return; }
    if (kind === 'after') {
      setHome(h => ({ ...h, s: 'chat', answered: true }));
      thread.sayAll([p.id === 'better' ? 'I am glad it went better than you expected.' : 'That is hard to sit with, and it says you care how it went.', 'The first few minutes after a talk are the best time to capture what you said and what you noticed.', 'Want to talk it through?'], () => thread.offer([
        { label: 'Talk it through', onPick: () => thread.say('Okay. Let’s write down what happened while it is fresh.', () => setOfferCard('reflect')) },
        { label: 'Later', onPick: () => wrap(SKIP_LINE) },
      ]));
      return;
    }
    play(p.id);
  };
  /* Typed text: pick the closest scripted path, or say honestly that the match is unsure and offer the paths. */
  const typed = (text: string) => {
    const hit = GUESS.find(([re]) => re.test(text));
    const key = hit && (kind !== 'new' || hit[1] !== 'ready') ? hit[1] : null;
    if (key) { play(key); return; }
    thread.say(NOT_SURE, () => thread.offer(CHECKINS.new.pills.map(q => ({ label: q.label, onPick: () => play(q.id) }))));
  };
  useEffect(() => { thread.handler.current = kind === 'after' || !ai ? null : typed; });
  const skip = () => {
    setOfferCard(null);
    setHome({ s: 'band', answered: false, skipped: true, undo: true, saved: false });
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHome(h => ({ ...h, undo: false })), 8000);
  };
  const undo = () => { clearTimeout(timer.current); setHome(HOME_START); };
  const freeText = (t: string) => { thread.reset(); setHome(h => ({ ...h, s: 'chat', answered: true })); setSheet(true); thread.sendFromSam(t); };
  /* tapping the composer opens the chat: Kitt asks the check-in question and the pills become replies */
  const openChat = () => {
    if (home.s !== 'rest' || !ai) return;
    const c = CHECKINS[kind];
    thread.reset();
    /* Same tap, same gesture: render the sheet now and move focus into its composer before the event ends, so the keyboard rises with the sheet (iOS ignores a delayed focus). */
    flushSync(() => { setHome(h => ({ ...h, s: 'chat' })); setSheet(true); });
    document.querySelector<HTMLTextAreaElement>('.ksb.open textarea')?.focus({ preventScroll: true });
    /* The question Sam just saw is already the top of the thread: no typing, no arrival, so the sheet settles in as a continuation. */
    thread.add('kitt', kind === 'new' ? 'Tell me what’s on your mind.' : (c.ctx ? c.ctx + ' ' : '') + c.q);
    thread.offer([...c.pills, ...(kind === 'moved' ? [] : [{ id: 'else', label: 'Something else' }])].map(p => ({ label: p.label, onPick: () => answer(p) })));
  };
  const taught = useRef(false);   /* the first save says where notes live */
  const [homeFold, setHomeFold] = useState<null | { title: string; text: string; n: number }>(null);
  const saveNote = (text: string) => {
    const title = NOTE_ASK[kind] ?? 'Check-in note';
    setHome({ s: 'band', answered: true, skipped: false, undo: false, saved: true, savedFirst: !taught.current }); taught.current = true;
    dispatch({ type: 'kept', notes: [{ d: 'Thu, Dec 4', t: title, a: [text] }, ...app.kept] });
    setHomeFold({ title, text, n: app.kept.length + 1 });   /* the same fold-and-seal as a reflection, over the whole screen */
  };

  const reset = (mode: 'home' | 'pathway' | 'results' | 'ai' | 'after' | 'moved' | 'intro' | 'rehearse' | 'new' | 'orgafter' | 'orgbefore') => {
    setCovered(false); clearTimeout(timer.current); thread.reset(); setSheet(false); setHome(HOME_START); setOfferCard(null); mood.current = null;
    dispatch({ type: 'org', org: mode === 'orgafter' ? 'after' : mode === 'orgbefore' ? 'before' : 'none' });
    if (mode === 'orgafter') { dispatch({ type: 'kind', kind: 'checkin' }); dispatch({ type: 'prefs', patch: { primary: 0 } }); setTab('home'); return; }
    if (mode === 'orgbefore') { dispatch({ type: 'kind', kind: 'checkin' }); dispatch({ type: 'flow', flow: 'intro' }); return; }
    if (mode === 'ai') { dispatch({ type: 'prefs', patch: { ai: !ai } }); dispatch({ type: 'kind', kind: 'checkin' }); setTab('home'); return; }
    if (mode === 'new') { dispatch({ type: 'kind', kind: 'new' }); setTab('home'); return; }
    if (mode === 'after' || mode === 'moved') { dispatch({ type: 'kind', kind: mode }); setTab('home'); return; }
    dispatch({ type: 'kind', kind: 'checkin' });
    if (mode === 'intro') { dispatch({ type: 'flow', flow: 'intro' }); return; }
    if (mode === 'rehearse') { dispatch({ type: 'rcfg', patch: { scene: 'Find the real cause', persona: 'A teammate', level: 'Guarded', custom: '', side: false, key: app.rcfg.key + 1 } }); dispatch({ type: 'scene', scene: 'role' }); return; }
    if (mode === 'results') { [0, 1].forEach(k => { if (!app.focus.includes(k) && app.focus.length < 2) dispatch({ type: 'focus', k }); }); dispatch({ type: 'flow', flow: 'introresults' }); } else { setTab(mode); }
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const [gate, setGate] = useState(GATE);
  useFitToWindow(EMBED ? 24 : 32);

  const orgCount = pathModel(app.prefs).steps.filter(x => x.org && x.st !== 'done').length;
  const inert = sheet ? { inert: '' as unknown as undefined } : {};
  return (
    <div className={`rx${EMBED ? ' embed' : ''}${FRAMED ? ' framed' : ''}`}>
      {FRAMED && <FrameBar />}
      {!EMBED && <Scenarios ai={ai} onPick={reset} onAi={() => reset('ai')} />}
      <div className="dev-wrap" data-embed={EMBED ? '1' : undefined}>
        <div className="device">
          <div className="defs-host" dangerouslySetInnerHTML={{ __html: DEFS_SVG }} />
          <div className={`screen${stripOn ? ' kstrip' : ''}${sheet ? ' kopen' : ''}${flow ? ' home-dark' : ''}${kb ? ' kb' : ''}`} id="screen" {...(covered ? { inert: '' as unknown as undefined } : {})} data-platform="mobile" data-nav="navy" data-bg="glow" data-read="serif" data-titles="all" data-hero="wide" data-mood="morning">
            <div className="bg" /><div className="island" />
            <div className="status"><span>9:41</span><span /></div>
            <section id="v-today" aria-label="Home" className={`view tabbed${tab === 'home' && !app.scene ? ' on' : ''}`} {...inert}>
              <div className="wrap">
                <Home org={app.org === 'after' && !app.orgSeen && orgIdxOf(app.org, app.prefs) >= 0 && orgIdxOf(app.org, app.prefs) !== app.prefs.primary ? ROLES[app.prefs.role].paths[orgIdxOf(app.org, app.prefs)].name : null} onOrg={() => { dispatch({ type: 'orgSeen' }); dispatch({ type: 'sheet', sheet: 'switch' }); }} home={home} kind={kind} ai={ai} side={app.side.items} thread={thread} threadHere={!sheet} card={cardNode}
                  onPill={answer} onSkip={skip} onUndo={undo} onResume={() => setHome(HOME_START)} onCollapse={toBand} onFreeText={freeText} onOpen={openChat} onKept={() => dispatch({ type: 'sub', sub: 'kept', from: 'Home' })} onWalk={() => dispatch({ type: 'sub', sub: 'walk', from: 'Home' })} onPrivacy={() => dispatch({ type: 'sheet', sheet: 'privacy' })} onRead={t => dispatch({ type: 'scene', scene: 'article', art: { id: 'meetings', step: t } })}
                  onPractice={() => dispatch({ type: 'sheet', sheet: 'setup' })} onSettings={() => dispatch({ type: 'sub', sub: 'settings', from: 'Home' })} onWrite={() => setHome(h => ({ ...h, s: 'note' }))} onSave={t => saveNote(t)} onSideStart={() => { dispatch({ type: 'rcfg', patch: { scene: 'Give tough feedback', persona: 'A former peer', level: 'Guarded', custom: '', side: true, key: app.rcfg.key + 1 } }); dispatch({ type: 'scene', scene: 'role' }); }} />
              </div>
            </section>
            <section id="v-grow" aria-label="Pathway" className={`view tabbed pz${tab === 'pathway' && !app.scene ? ' on' : ''}`} {...inert}><div className="page h2body" id="grow-body"><Pathway /></div></section>
            <section id="v-insights" aria-label="Insights" className={`view tabbed pz${tab === 'insights' && !app.scene ? ' on' : ''}`} {...inert}><Insights /></section>
            <section id="v-discover" aria-label="Discover" className={`view tabbed${tab === 'discover' && !app.scene ? ' on' : ''}`} {...inert}><Discover /></section>
            <Settings />
            <Kept /><Note /><Credits /><Reflect /><Walkthrough />
            <RehearseView /><Article />
            {flow && !covered && <Flow key={flow} mode={flow === 'intro' || flow === 'introresults' ? 'intro' : 'results'} atResults={flow === 'introresults'} />}
            <TabBar tab={results ? null : tab} hidden={!!(app.scene || flow || app.sub)} inert={inert} orgCount={orgCount} onTab={setTab} />
            {homeFold && <div className="fs fs-home on" aria-live="polite"><Fold title={homeFold.title} rows={[['What I wrote', homeFold.text]]} n={homeFold.n} onHome={() => setHomeFold(null)} /></div>}
            <Keyboard onShow={setKb} />
            <Scrim /><PrivacySheet /><TypeSheet /><WhySheet /><AreaSheet /><SwitchSheet /><PartDoneSheet /><FilterSheet /><SetupSheet /><DebriefSheet /><Drawer title={chatTitle} onNew={newChat} onResume={resume} onSess={openSess} /><Toast />
            <AskKitt available={stripOn} open={sheet} back={app.scene === 'role' ? 'Rehearse' : BACK[tab]} thread={thread} card={cardNode} onOpen={openSheet} onClose={backOrClose} onHistory={() => dispatch({ type: 'drawer', on: true })} onNew={newChat} />
          </div>
          {covered && <Cover ref={coverBtn} onLoad={() => setCovered(false)} />}
        </div>
        {EMBED && gate && <button type="button" className="egate" onClick={() => setGate(false)}><span>Tap to try the prototype</span></button>}
      </div>
    </div>
  );
}
