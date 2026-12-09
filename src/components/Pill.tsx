import type { ButtonHTMLAttributes } from 'react';

/* The contrasting reply pills in the check-in. */
export function Pill({ solid = false, className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { solid?: boolean }) {
  return <button type="button" className={`hk-pill${solid ? ' solid' : ''} ${className}`.trim()} {...rest} />;
}
