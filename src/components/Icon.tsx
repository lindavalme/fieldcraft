import { ICONS_LUCIDE } from '../icons';

const FILLED = new Set(['play', 'playfill', 'bookmarkfill']);

/* Lucide icon. Stroke, caps and fill rules are fixed here. */
export function Icon({ name, className }: { name: string; className?: string }) {
  const svg = `<svg viewBox="0 0 24 24" fill="${FILLED.has(name) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS_LUCIDE[name] ?? ''}</svg>`;
  return <span className={className} data-i={name} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
