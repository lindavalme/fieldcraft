import type { AreaName } from '../data';

export interface Score { n: AreaName; v: number }

/* The six scores as a radar, on a 0 to 100 scale.  */
export function Radar({ scores, mark, best, className = '', ghost, onPick }: { scores: Score[]; mark?: AreaName; best?: AreaName; className?: string; ghost?: number[]; onPick?: (n: AreaName) => void }) {
  const cx = 180, cy = 164, R = 82, n = scores.length;
  const pt = (i: number, r: number): [number, number] => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const poly = (pts: [number, number][]) => pts.map(q => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  const ring = (k: number) => <polygon className="rd-ring" points={poly(scores.map((_, i) => pt(i, R * k)))} />;
  const desc = scores.map(s => `${s.n} ${s.v}`).join(', ');
  return (
    <svg className={`rd ${className}`.trim()} viewBox="0 0 360 330" role={onPick ? 'group' : 'img'} aria-label={`Radar chart of your six areas: ${desc}`}>
      {ring(0.33)}{ring(0.66)}{ring(1)}
      {scores.map((_, i) => { const q = pt(i, R); return <line key={i} className="rd-spoke" x1={cx} y1={cy} x2={q[0].toFixed(1)} y2={q[1].toFixed(1)} />; })}
      {ghost && <polygon className="rd-ghost" points={poly(ghost.map((v, i) => pt(i, (R * v) / 100)))} />}
      <polygon className="rd-shape" points={poly(scores.map((s, i) => pt(i, (R * s.v) / 100)))} />
      {scores.map((s, i) => {
        const q = pt(i, (R * s.v) / 100);
        const hot = s.n === mark || s.n === best;
        return <circle key={s.n} className={`rd-dot${s.n === mark ? ' go' : s.n === best ? ' top' : ''}`} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={hot ? 6 : 3.5} />;
      })}
      {scores.map((s, i) => {
        const q = pt(i, R + 16), dx = q[0] - cx;
        const anchor = Math.abs(dx) < 8 ? 'middle' : dx > 0 ? 'start' : 'end';
        const w = s.n.split(' ');
        const lines = w.length > 1 && s.n.length > 12 ? [w[0], w.slice(1).join(' ')] : [s.n];
        const y = q[1] + (i === 0 ? -10 : 0) - (lines.length - 1) * 7;
        return (
          <text key={s.n} className="rd-lab" {...(onPick ? { role: 'button', tabIndex: 0, 'aria-label': `${s.n} ${s.v}`, 'aria-description': 'out of 100', onClick: () => onPick(s.n), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(s.n); } } } : {})} x={q[0].toFixed(1)} y={y.toFixed(1)} textAnchor={anchor}>
            {lines.map((l, j) => <tspan key={j} x={q[0].toFixed(1)} dy={j ? 14 : 4}>{l + ' '}</tspan>)}
            <tspan className="rd-v" x={q[0].toFixed(1)} dy={14}>{s.v}</tspan>
          </text>
        );
      })}
    </svg>
  );
}
