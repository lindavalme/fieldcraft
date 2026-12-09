import { prefersReducedMotion } from './lib';

/* The pin hop: remember where the pin is before a step is finished, then fly it to the new step after the trail redraws (js/pathway.js trHopFrom, trFly). */
export const hop: { from: null | { x: number; y: number; sc: number }; pop: number | null } = { from: null, pop: null };

export function hopFrom() {
  hop.from = null;
  const n = document.querySelector<HTMLElement>('#grow-body .ps-step.now .ps-node');
  if (!n || prefersReducedMotion()) return;
  const r = n.getBoundingClientRect();
  if (!r.width) return;
  hop.from = { x: r.left + r.width / 2, y: r.top + r.height / 2, sc: r.width / n.offsetWidth || 1 };
}

export function hopFly(): boolean {
  const from = hop.from; hop.from = null;
  if (!from) return false;
  const n = document.querySelector<HTMLElement>('#grow-body .ps-step.now .ps-node');
  const pin = n?.querySelector<HTMLElement>('.ps-pin'), rip = n?.querySelector<HTMLElement>('.ps-rip');
  if (!n || !pin || !pin.animate) return false;
  const r = n.getBoundingClientRect(), dx = (from.x - (r.left + r.width / 2)) / from.sc, dy = (from.y - (r.top + r.height / 2)) / from.sc;
  if (Math.abs(dy) > 400 || Math.abs(dy) < 4) return false;
  const dist = Math.abs(dy), dur = Math.round(560 + Math.min(dist, 300) * 0.9), lift = 16 + Math.min(dist, 200) * 0.1;
  pin.classList.add('hop'); rip?.classList.add('hop');
  document.documentElement.style.setProperty('--tr-hop', dur + 'ms');
  const an = pin.animate([
    { offset: 0, transform: `translate(${dx}px,${dy}px) scale(1.1,.86)` },
    { offset: 0.15, transform: `translate(${dx * 0.85}px,${dy * 0.85 - lift * 0.4}px) scale(.93,1.12)` },
    { offset: 0.5, transform: `translate(${dx * 0.5}px,${dy * 0.5 - lift}px) scale(.95,1.08)` },
    { offset: 0.88, transform: 'translate(0,0) scale(1.12,.86)' },
    { offset: 1, transform: 'none' },
  ], { duration: dur, easing: 'cubic-bezier(.45,0,.25,1)' });
  const land = () => { const b = document.createElement('i'); b.className = 'ps-burst'; n.appendChild(b); b.addEventListener('animationend', () => b.remove()); };
  an.onfinish = land;
  return true;
}
