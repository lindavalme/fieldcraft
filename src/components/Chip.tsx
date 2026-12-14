import type { ButtonHTMLAttributes } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { on?: boolean }

/* A small pill for choosing or filtering: Kitt's reply choices, Discover filters, Get a hint. `on` marks the chosen one. */
export function Chip({ on = false, className = '', children, ...rest }: Props) {
  return <button type="button" className={`chip${on ? ' on' : ''} ${className}`.trim()} {...rest}>{children}</button>;
}
