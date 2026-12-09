import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Slow to start, quick through the middle, then easing into a near trickle at the end (2026-12-08). */
export const countEase = (k: number) => 1 - Math.pow(1 - Math.pow(k, 1.3), 2);

/* The count: quick jumps in threes up to a few short of the end, then single steps that slow down ("oh... there's more...").
   Returns the number to show `t` ms in, and COUNT_MS is how long the whole thing takes. */
const TAIL = [120, 160, 210, 280, 370, 490, 650];   /* gaps between the last single steps */
const HEAD_MS = 1600;
export const COUNT_MS = HEAD_MS + TAIL.reduce((a, b) => a + b, 0);
export function countAt(to: number, t: number): number {
  if (to < 14) return Math.round(to * Math.min(1, t / COUNT_MS));
  const base = to - TAIL.length;
  if (t < HEAD_MS) { const u = t / HEAD_MS; return Math.min(base, Math.floor((base * Math.pow(u, 1.6)) / 3) * 3); }
  let at = HEAD_MS, v = base;
  for (const g of TAIL) { at += g; if (t >= at) v++; else break; }
  return v;
}

/* Counts from 0 to `to` with an ease-out, then calls `onDone`. With reduced motion it shows the final number at once. */
export function useCountUp(to: number, ms: number, onDone?: () => void) {
  const [n, setN] = useState(prefersReducedMotion() ? to : 0);
  useEffect(() => {
    if (prefersReducedMotion()) { setN(to); onDone?.(); return; }
    let raf = 0;
    const t0 = performance.now() + 350;   /* a beat for the page to settle before the count starts */
    const tick = (t: number) => {
      const el = Math.max(0, t - t0);
      setN(countAt(to, el));
      if (el < COUNT_MS) raf = requestAnimationFrame(tick); else onDone?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, ms]);
  return n;
}

/* Like useCountUp, but starts the first time `on` turns true (a tab that was hidden), and reports when it lands. */
export function useCountWhen(to: number, ms: number, on: boolean) {
  const [n, setN] = useState(to), [landed, setLanded] = useState(false);
  const played = useRef(false);
  useLayoutEffect(() => {
    if (!on || played.current) return;
    played.current = true;
    if (prefersReducedMotion()) return;
    setN(0);
    let raf = 0; const t0 = performance.now() + 350;
    const tick = (t: number) => { const el = Math.max(0, t - t0); setN(countAt(to, el)); if (el < COUNT_MS) raf = requestAnimationFrame(tick); else setLanded(true); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to, ms]);
  return { n, landed };
}
