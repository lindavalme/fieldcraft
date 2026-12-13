import type { ButtonHTMLAttributes } from 'react';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> { label: string }

/* A round icon-only button. The label is required: it becomes the accessible name. Put an <Icon /> inside. */
export function IconButton({ label, className = '', children, ...rest }: Props) {
  return <button type="button" className={`ib ${className}`.trim()} aria-label={label} {...rest}>{children}</button>;
}
