import { useEffect, useRef, type ReactNode } from 'react';
import type { KittThread } from '../kitt';
import { Thread } from './Thread';
import { KittFace } from './KittFace';
import { Icon } from './Icon';

/* The strip above the tab bar is the collapsed edge of the sheet; tapping it, or dragging it up, raises the sheet. Drag the handle, header or top of the chat down to close it. */
export function AskKitt({ available, open, back, thread, card, onOpen, onClose, onHistory, onNew }: {
  available: boolean; open: boolean; back: string; thread: KittThread; card?: ReactNode; onOpen: () => void; onClose: () => void; onHistory: () => void; onNew: () => void;
}) {
  const backBtn = useRef<HTMLButtonElement>(null), sb = useRef<HTMLDivElement>(null), dim = useRef<HTMLButtonElement>(null);
  const live = useRef({ open, onOpen, onClose }); live.current = { open, onOpen, onClose };
  useEffect(() => {
    if (!open) return;
    /* Only take focus if it is not already in the sheet: stealing it from the composer drops the keyboard. */
    const t = window.setTimeout(() => { if (!sb.current?.contains(document.activeElement)) backBtn.current?.focus({ preventScroll: true }); }, 60);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => { clearTimeout(t); window.removeEventListener('keydown', esc); };
  }, [open, onClose]);

  /* The sheet follows the finger and settles open or closed by how far and how fast it moved (js/kit.js sheetDrag). Written straight to the element during the drag, not to state. */
  useEffect(() => {
    const el = sb.current, dm = dim.current; if (!el || !dm) return;
    const screen = el.closest<HTMLElement>('.screen')!, tabs = screen.querySelector<HTMLElement>('.tabs');
    type G = { y0: number; y: number; at: number; v: number; k: number; touch: boolean; wasOpen: boolean; moved: boolean; max: number; pos: number };
    let g: G | null = null, dragged = 0;
    const scale = () => screen.getBoundingClientRect().width / screen.offsetWidth || 1;
    const start = (y: number, touch: boolean) => { g = { y0: y, y, at: performance.now(), v: 0, k: scale(), touch, wasOpen: live.current.open, moved: false, max: 0, pos: 0 }; };
    const move = (y: number) => {
      if (!g) return;
      const dy = (y - g.y0) / g.k;
      if (!g.moved) {
        if (Math.abs(dy) < 6) return;
        if (g.wasOpen ? dy < 0 : dy > 0) { g = null; return; }
        g.moved = true;
        if (!g.wasOpen) live.current.onOpen();
        g.max = el.offsetHeight - (tabs?.offsetHeight ?? 0) - parseFloat(getComputedStyle(screen).getPropertyValue('--strip-h'));
        el.classList.add('dragging'); screen.classList.add('kdrag');
      }
      const raw = (g.wasOpen ? 0 : g.max) + dy, now = performance.now();
      g.pos = raw < 0 ? raw * 0.15 : Math.min(raw, g.max);
      g.v = (y - g.y) / g.k / Math.max(1, now - g.at); g.y = y; g.at = now;
      el.style.transform = `translateY(${g.pos}px)`;
      const p = Math.max(0, Math.min(1, 1 - g.pos / g.max)); dm.style.opacity = String(p); if (tabs) tabs.style.opacity = String(1 - p);
    };
    const end = () => {
      const x = g; g = null; if (!x || !x.moved) return;
      const p = 1 - x.pos / x.max, v = performance.now() - x.at > 120 ? 0 : x.v;
      const opens = v < -0.4 ? true : v > 0.4 ? false : x.wasOpen ? p > 0.75 : p > 0.25;
      el.classList.remove('dragging'); screen.classList.remove('kdrag'); void el.offsetWidth;
      el.style.transform = ''; dm.style.opacity = ''; if (tabs) tabs.style.opacity = '';
      dragged = Date.now();
      if (!opens) live.current.onClose(); else if (!x.wasOpen) backBtn.current?.focus({ preventScroll: true });
    };
    const kmain = () => el.querySelector<HTMLElement>('.kmain');
    const down = (e: PointerEvent) => {
      if (e.button || g) return;
      const t = e.target as HTMLElement, chat = e.pointerType === 'mouse' && t.closest('.kmain') && !t.closest('button,a') && (kmain()?.scrollTop ?? 0) <= 0;
      if (!live.current.open || t.closest('.ksb-edge,.ksb-grab,.ksb-top') || chat) start(e.clientY, false);
    };
    const pm = (e: PointerEvent) => { if (g && !g.touch) move(e.clientY); };
    const pu = () => { if (g && !g.touch) end(); };
    const ts = (e: TouchEvent) => { if (live.current.open && !g && e.touches.length === 1 && (e.target as HTMLElement).closest('.kmain') && (kmain()?.scrollTop ?? 0) <= 0) start(e.touches[0].clientY, true); };
    const tm = (e: TouchEvent) => { if (!g || !g.touch) return; move(e.touches[0].clientY); if (g && e.cancelable && e.touches[0].clientY > g.y0) e.preventDefault(); };
    const te = () => { if (g && g.touch) end(); };
    const click = (e: MouseEvent) => { if (Date.now() - dragged < 300 && (el.contains(e.target as Node) || e.target === dm)) { e.stopPropagation(); e.preventDefault(); } };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', pm); addEventListener('pointerup', pu); addEventListener('pointercancel', pu);
    el.addEventListener('touchstart', ts, { passive: true }); el.addEventListener('touchmove', tm, { passive: false }); el.addEventListener('touchend', te); el.addEventListener('touchcancel', te);
    addEventListener('click', click, true);
    return () => {
      el.removeEventListener('pointerdown', down); removeEventListener('pointermove', pm); removeEventListener('pointerup', pu); removeEventListener('pointercancel', pu);
      el.removeEventListener('touchstart', ts); el.removeEventListener('touchmove', tm); el.removeEventListener('touchend', te); el.removeEventListener('touchcancel', te);
      removeEventListener('click', click, true);
    };
  }, []);

  return (
    <>
      <button ref={dim} type="button" className="kdim" aria-label="Close Kitt" tabIndex={-1} onClick={onClose} />
      <div ref={sb} className={`ksb${available || open ? ' avail' : ''}${open ? ' open' : ''}`} role="dialog" aria-label="Kitt, chat" aria-modal={open || undefined}>
        <div className="ksb-edge" aria-hidden="true" />
        <div className="ksb-z">
          <button type="button" className="ksb-ask" onClick={onOpen}><KittFace avatar />Ask Kitt</button>
          <div className="ksb-in">
            <div className="ksb-grab" aria-hidden="true" />
            <div className="ksb-top">
              <button ref={backBtn} type="button" className="ksb-back" onClick={onClose}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                <span>Back to {back}</span>
              </button>
              <span className="sp" />
              <button type="button" className="ib" aria-label="Chat history" onClick={onHistory}><Icon name="history" /></button>
              <button type="button" className="ib" aria-label="New chat" onClick={onNew}><Icon name="compose" /></button>
            </div>
            <div className="ksb-slot">{open && <Thread thread={thread} card={card} />}</div>
          </div>
        </div>
      </div>
    </>
  );
}
