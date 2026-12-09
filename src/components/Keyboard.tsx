import { useEffect, useRef, useState } from 'react';

/* The prototype phone keyboard (js/keyboard.js). It shows while a text field has focus; its keys type into that field. */
const KB = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'back'], ['123', 'space', 'return']];
const isField = (t: EventTarget | null): t is HTMLTextAreaElement | HTMLInputElement =>
  t instanceof HTMLTextAreaElement || (t instanceof HTMLInputElement && ['text', 'search', ''].includes(t.type));

export function Keyboard({ onShow }: { onShow: (on: boolean) => void }) {
  const [on, setOn] = useState(false), [shift, setShift] = useState(true);
  const target = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);
  useEffect(() => {
    const inn = (e: FocusEvent) => { if (isField(e.target) && !e.target.closest('.rx-bar')) { target.current = e.target; setShift(!e.target.value); setOn(true); onShow(true); } };
    const out = (e: FocusEvent) => { if (isField(e.target)) { target.current = null; setOn(false); onShow(false); } };
    document.addEventListener('focusin', inn); document.addEventListener('focusout', out);
    return () => { document.removeEventListener('focusin', inn); document.removeEventListener('focusout', out); };
  }, [onShow]);
  const type = (k: string) => {
    const i = target.current; if (!i) return;
    if (k === 'shift') { setShift(s => !s); return; }
    if (k === '123') return;
    if (k === 'return') { i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return; }
    let v = i.value;
    if (k === 'back') v = v.slice(0, -1); else if (k === 'space') v += ' '; else { v += shift ? k.toUpperCase() : k; setShift(false); }
    const proto = i instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(i, v);
    i.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const send = target.current?.enterKeyHint === 'send';
  return (
    <div className={`kbd${on ? ' on' : ''}${shift ? ' shift' : ''}`} id="kbd" aria-hidden="true" onMouseDown={e => e.preventDefault()}>
      {KB.map((r, ri) => (
        <div key={ri} className="kr">
          {r.map(k => k === 'shift' ? <button key={k} type="button" className="sp" onClick={() => type(k)} tabIndex={-1}>⇧</button>
            : k === 'back' ? <button key={k} type="button" className="sp" onClick={() => type(k)} tabIndex={-1}>⌫</button>
            : k === '123' ? <button key={k} type="button" className="sp" onClick={() => type(k)} tabIndex={-1}>123</button>
            : k === 'space' ? <button key={k} type="button" className="space" onClick={() => type(k)} tabIndex={-1}>space</button>
            : k === 'return' ? <button key={k} type="button" className="go" onClick={() => type(k)} tabIndex={-1}>{send ? 'send' : 'search'}</button>
            : <button key={k} type="button" className="lt" onClick={() => type(k)} tabIndex={-1}>{k}</button>)}
        </div>
      ))}
    </div>
  );
}
