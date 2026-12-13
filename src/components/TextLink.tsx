import type { ButtonHTMLAttributes } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { onSpruce?: boolean }

/* A quiet text action: underlined, no fill. Use `onSpruce` on a Spruce zone. Never sits beside a button, except Save to Kept notes and Skip. */
export function TextLink({ onSpruce = false, className = '', children, ...rest }: Props) {
  return <button type="button" className={`tlink${onSpruce ? ' on-spruce' : ''} ${className}`.trim()} {...rest}>{children}</button>;
}
