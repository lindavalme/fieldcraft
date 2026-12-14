import type { ButtonHTMLAttributes } from 'react';

type Kind = 'bar' | 'segment';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { kind?: Kind; on?: boolean }

/* `bar` is a bottom navigation tab. `segment` is one tab in a row of views on a screen, such as the Discover tabs, and carries the tab role. */
export function TabButton({ kind = 'bar', on = false, className = '', children, ...rest }: Props) {
  const base = kind === 'bar' ? 'tab' : 'dtab';
  const aria = kind === 'segment' ? { role: 'tab', 'aria-selected': on } : {};
  return <button type="button" className={`${base}${on ? ' on' : ''} ${className}`.trim()} {...aria} {...rest}>{children}</button>;
}
