import { typeWhy } from './Results';
import { TextLink } from '../components/TextLink';
import { SubView } from '../components/SubView';
import { Sheet } from '../components/Sheet';
import { Icon } from '../components/Icon';
import { Button } from '../components/Button';
import { useApp } from '../store';

export function Settings() {
  const { s, d } = useApp();
  const row = (label: string, onClick: () => void, small?: string) => (
    <button type="button" className="set-row" onClick={onClick}><span>{label}{small && <small>{small}</small>}</span><Icon name="back" /></button>
  );
  return (
    <SubView name="settings" back={s.subFrom}>
      <h1 className="sb-h">Settings</h1>
      <div className="set-list mt-12">
        {row('Kept notes', () => d({ type: 'sub', sub: 'kept', from: 'Settings' }), s.kept.length ? `${s.kept.length} ${s.kept.length === 1 ? 'note' : 'notes'}` : 'None yet')}
        {row('How your privacy works', () => d({ type: 'sheet', sheet: 'privacy' }))}
        {row('See the intro again', () => d({ type: 'flow', flow: 'intro' }))}
        {row('Credits', () => d({ type: 'sub', sub: 'credits', from: 'Settings' }))}
      </div>
    </SubView>
  );
}

export function TypeSheet() {
  const { d } = useApp();
  return (
    <Sheet name="type" label="Why this type" paper>
      <h2>Why this type?</h2>
      <p className="sub">{typeWhy.n}</p>
      <p className="why-p">{typeWhy.t}</p>
      <p className="why-p">It can change as your scores do.</p>
      <Button block onClick={() => d({ type: 'sheet', sheet: null })}>Got it</Button>
    </Sheet>
  );
}

export function PrivacySheet() {
  const { s, d } = useApp();
  return (
    <Sheet name="privacy" label="Private to you" paper>
      <h2 id="priv-h">Private to you</h2>
      <div className="priv-rows">
        <div className="db plain"><i aria-hidden="true" /><div><span>Your employer cannot see your conversations, notes, reflections, check-in answers or focus areas.</span></div></div>
        <div className="db plain"><i aria-hidden="true" /><div><span>They only see combined Resilience scores, overall and for the six areas, for groups of 7 or more people.</span></div></div>
        {s.prefs.ai && <div className="db plain"><i aria-hidden="true" /><div><span>Details that could identify you are removed before your messages reach Kitt.</span></div></div>}
        <div className="db plain"><i aria-hidden="true" /><div><span>You can delete your conversations and notes at any time, in Settings under Kept notes.</span></div></div>
      </div>
      <Button block onClick={() => d({ type: 'sheet', sheet: null })}>Got it</Button>
      <p className="priv-pol"><TextLink onClick={() => d({ type: 'toast', text: 'The privacy policy is not part of this prototype' })}>Privacy policy</TextLink></p>
    </Sheet>
  );
}
