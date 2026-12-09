export type KittMood = 'calm' | 'listening' | 'thinking' | 'encouraging';

/* Kitt's face. `avatar` is the small head used at 24 to 26px; the rest are the expression poses. */
export function KittFace({ mood = 'calm', avatar = false, className = '' }: { mood?: KittMood; avatar?: boolean; className?: string }) {
  return <span className={`k-face ${avatar ? 'k-av' : 'k-live'} ${className}`.trim()} data-k={mood} aria-hidden="true" />;
}
