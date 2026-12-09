import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { useApp, type SubName } from '../store';

/* A screen pushed over the tabs, with a Back row. */
export function SubView({ name, back, onBack, children }: { name: Exclude<SubName, null>; back: string; onBack?: () => void; children: ReactNode }) {
  const { s, d } = useApp();
  const on = s.sub === name;
  return (
    <section id={`v-${name}`} className={`view sub${on ? ' on' : ''}`} aria-hidden={!on}>
      <div className="sb-bar"><button type="button" className="sb-back" onClick={onBack ?? (() => d({ type: 'sub', sub: null }))}><Icon name="back" /><span>{back}</span></button></div>
      <div className="sb-body">{on && children}</div>
    </section>
  );
}
