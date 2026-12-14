import type { ButtonHTMLAttributes } from 'react';

type Variant = 'goal' | 'focus' | 'scenario' | 'step';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant: Variant; on?: boolean }

const BASE: Record<Variant, string> = { goal: 'gl-row', focus: 'fc-row', scenario: 'sc-row', step: 'nr-row' };

/* A full-width tappable row: a pathway to choose, a focus area, a scenario or an expandable step. `on` marks the chosen or current one. */
export function Row({ variant, on = false, className = '', children, ...rest }: Props) {
  return <button type="button" className={`${BASE[variant]}${on ? ' on' : ''} ${className}`.trim()} {...rest}>{children}</button>;
}
