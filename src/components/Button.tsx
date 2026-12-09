import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'focal' | 'tonal' | 'secondary';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; block?: boolean; density?: 'compact' }

/* One primary per screen. `focal` is the Amber action on a Spruce zone. */
export function Button({ variant = 'primary', block = false, density, className = '', children, ...rest }: Props) {
  return <button type="button" className={`btn ${variant}${block ? ' block' : ''} ${className}`.trim()} data-density={density} {...rest}>{children}</button>;
}
