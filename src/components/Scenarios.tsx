import { useState } from 'react';
import { Row } from './Row';
import { COVER } from '../mode';

export type ScenarioId = 'intro' | 'results' | 'new' | 'home' | 'rehearse' | 'after' | 'moved' | 'pathway' | 'orgafter' | 'orgbefore';
interface Item { id: ScenarioId; title: string; line: string }

const STORY: Item[] = [
  { id: 'intro', title: 'Get started', line: 'Sam signs up and answers a few short questions.' },
  { id: 'results', title: 'See a starting point', line: 'Sam gets a baseline and a suggested pathway.' },
  { id: 'new', title: 'First day', line: 'Home offers one thing to read and one way to talk to Kitt.' },
  { id: 'home', title: 'The day before the talk', line: 'Kitt checks in and offers a side step for the talk with Dana.' },
  { id: 'rehearse', title: 'Practice the talk', line: 'Sam rehearses with a stand-in for Dana, then reviews it.' },
  { id: 'after', title: 'After the talk', line: 'Kitt asks how it went and offers a private reflection.' },
  { id: 'moved', title: 'See what changed', line: 'Insights shows which area moved and why.' },
];
const MORE: Item[] = [
  { id: 'orgafter', title: 'Employer adds a pathway', line: 'A quiet notice on Home. Sam chooses whether to switch.' },
  { id: 'orgbefore', title: 'Employer sets the pathway first', line: 'Onboarding starts from the pathway an employer assigned.' },
  { id: 'pathway', title: 'Ask Kitt from Pathway', line: 'Kitt opens from any screen except Home.' },
];

export function Scenarios({ ai, onPick, onAi }: { ai: boolean; onPick: (id: ScenarioId) => void; onAi: () => void }) {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState<ScenarioId | null>(COVER ? 'intro' : null);
  const go = (id: ScenarioId) => { setCur(id); onPick(id); setOpen(false); };
  const i = STORY.findIndex(x => x.id === cur);
  const item = [...STORY, ...MORE].find(x => x.id === cur);
  const where = item ? (i >= 0 ? `Step ${i + 1} of ${STORY.length}: ${item.title}` : item.title) : 'Not started';
  const row = (x: Item, n?: number) => (
    <li key={x.id}>
      <Row variant="scenario" on={cur === x.id} aria-current={cur === x.id ? 'step' : undefined} onClick={() => go(x.id)}>
        <span className="sc-n" aria-hidden="true">{n ?? '→'}</span>
        <span><b>{x.title}</b><small>{x.line}</small></span>
      </Row>
    </li>
  );
  return (
    <>
      <button type="button" className="sc-open" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>Explore the demo</button>
      <aside className={`sc-panel${open ? ' open' : ''}`} aria-label="Demo guide">
        <div className="sc-head">
          <h2>Explore the demo</h2>
          <button type="button" className="sc-x" aria-label="Close" onClick={() => setOpen(false)}>Close</button>
        </div>
        <p className="sc-intro">This is a working prototype of Fieldcraft, a coaching app for a first-time team lead named Sam. Tap any moment below to load it in the phone, then use the app as you normally would.</p>
        <p className="sc-now" aria-live="polite"><span>Started from</span><b>{where}</b></p>
        <h3 className="sc-sub first">Sam’s week, in order</h3>
        <ol className="sc-list">{STORY.map((x, n) => row(x, n + 1))}</ol>
        <div className="sc-nav">
          <button type="button" className="sc-btn" disabled={i <= 0} onClick={() => go(STORY[Math.max(0, i - 1)].id)}>Back</button>
          <button type="button" className="sc-btn primary" disabled={i >= STORY.length - 1} onClick={() => go(STORY[i + 1].id)}>Next moment</button>
        </div>
        <h3 className="sc-sub">Other things to try</h3>
        <ul className="sc-list">{MORE.map(x => row(x))}</ul>
        <label className="sc-ai">
          <span><b>Kitt, the AI coach</b><small>{ai ? 'On. Switch off to see the same moments without AI. This restarts at Home.' : 'Off. The app still works with its own check-ins and notes. Switching on restarts at Home.'}</small></span>
          <input type="checkbox" role="switch" checked={ai} onChange={() => { onAi(); setOpen(false); }} />
        </label>
        <button type="button" className="sc-restart" onClick={() => go('intro')}>Restart from the beginning</button>
      </aside>
      {open && <button type="button" className="sc-scrim" aria-label="Close scenarios" onClick={() => setOpen(false)} />}
    </>
  );
}
