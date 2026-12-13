import { forwardRef, type ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'focal' | 'tonal' | 'secondary' | 'card' | 'cardTonal';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; block?: boolean; density?: 'compact' }

/* One primary per screen. `focal` is the Amber action on a Spruce zone. `card` and `cardTonal` are the compact primary and tonal actions inside a Kitt offer card. */
export const Button = forwardRef<HTMLButtonElement, Props>(function Button({ variant = 'primary', block = false, density, className = '', children, ...rest }, ref) {
  const base = variant === 'card' ? 'ss-primary' : variant === 'cardTonal' ? 'hk-tonal' : `btn ${variant}${block ? ' block' : ''}`;
  return <button ref={ref} type="button" className={`${base} ${className}`.trim()} data-density={density} {...rest}>{children}</button>;
});
