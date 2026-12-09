import { useEffect, useRef, type ReactNode } from 'react';
import { useApp, type SheetName } from '../store';

/* A bottom sheet over the shared scrim. Escape, the grab bar and the scrim close it. */
/* Closing a sheet normally just hides it; the debrief takes Sam to the pathway, the same place Back to your pathway goes. */
export function useCloseSheet() {
  const { s, d } = useApp();
  return () => { if (s.sheet === 'debrief') { d({ type: 'scene', scene: null }); d({ type: 'tab', tab: 'pathway' }); } else { d({ type: 'sheet', sheet: null }); d({ type: 'drawer', on: false }); } };
}
export function Sheet({ name, label, paper = false, children, className = '' }: { name: Exclude<SheetName, null>; label: string; paper?: boolean; children: ReactNode; className?: string }) {
  const { s, d } = useApp();
  const on = s.sheet === name;
  const close = useCloseSheet();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!on) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && name !== 'debrief') d({ type: 'sheet', sheet: null }); };
    window.addEventListener('keydown', esc);
    const t = window.setTimeout(() => ref.current?.querySelector<HTMLElement>('button:not(.grab)')?.focus({ preventScroll: true }), 60);
    return () => { window.removeEventListener('keydown', esc); clearTimeout(t); };
  }, [on, d, name]);
  return (
    <div ref={ref} className={`sheet${paper ? ' sheet-paper' : ''}${on ? ' on' : ''} ${className}`.trim()} role="dialog" aria-modal="true" aria-label={label} aria-hidden={!on}>
      <button type="button" className="grab" aria-label="Close" onClick={close} />
      {on && children}
    </div>
  );
}
export function Scrim() {
  const { s } = useApp();
  const close = useCloseSheet();
  return <div className={`scrim${s.sheet || s.drawer ? ' on' : ''}`} onClick={close} />;
}
export function Toast() {
  const { s } = useApp();
  return <div className={`toast${s.toast ? ' on' : ''}`} role="status" aria-live="polite">{s.toast}</div>;
}
