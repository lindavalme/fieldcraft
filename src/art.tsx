import type { Item } from './model';

/* Card art: the wash generator. It returns an SVG string, which the Art component renders. */
const SIZE = { tall: [176, 201], wide: [272, 153], sq: [100, 100] } as const;
export type ArtMode = keyof typeof SIZE;
const WASH: Record<string, string> = { breath: 'slate', med: 'blush', act: 'blush', coc: 'slate', skill: 'terracotta', course: 'terracotta' };
const hash = (s: string) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = (seed: number) => () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
const n = (v: number) => +(+v).toFixed(1);
export const typeOf = (it: { type: string }) => (WASH[it.type] ? it.type : 'act');
let uid = 0;
export function washSvg(it: { t: string; type: string }, mode: ArtMode = 'tall') {
  const [w, h] = SIZE[mode], k = WASH[typeOf(it)], R = rnd(hash(it.t)), id = `wg${++uid}`, sq = mode === 'sq', tall = mode === 'tall';
  const g = tall ? [0, 0, 0.35 + R() * 0.1, 0.85] : [0, 0.1 + R() * 0.3, 1, 0.5 + R() * 0.35];
  const stops = `<stop offset="0" style="stop-color:var(--wash-${k}-hue);stop-opacity:1"/><stop offset=".42" style="stop-color:var(--wash-${k}-hue);stop-opacity:.68"/><stop offset=".74" style="stop-color:var(--wash-${k}-hue);stop-opacity:.28"/><stop offset="1" style="stop-color:var(--wash-${k}-hue);stop-opacity:0"/>`;
  const fv = 'abc'[hash(it.t) % 3], pad = sq ? 0 : 24;
  const body = `<rect x="${-pad}" y="${-pad}" width="${w + pad * 2}" height="${h + pad * 2}" fill="url(#${id})"${sq ? '' : ` filter="url(#flow-${fv})"`}/>`;
  return `<svg class="art-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="${n(g[0])}" y1="${n(g[1])}" x2="${n(g[2])}" y2="${n(g[3])}">${stops}</linearGradient></defs>${body}<rect width="${w}" height="${h}" fill="none" filter="url(#paper-grain)"/></svg>`;
}
const paperVars = (t: string) => { const h = hash(t); return { ['--px' as string]: `${h % 101}%`, ['--py' as string]: `${(h >>> 8) % 101}%`, ['--pmx' as string]: h & 1024 ? -1 : 1, ['--pmy' as string]: h & 2048 ? -1 : 1 }; };

/* A container with the wash drawn inside it. `cls` names the container (card image, thumbnail). */
export function Art({ it, mode, cls, children }: { it: Pick<Item, 't' | 'type'>; mode: ArtMode; cls: string; children?: React.ReactNode }) {
  return (
    <span className={`${cls} art${mode === 'sq' ? '' : ' art-paper'}`} data-format={typeOf(it)} style={mode === 'sq' ? undefined : paperVars(it.t)}>
      <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: washSvg(it, mode) }} />
      {children}
    </span>
  );
}
