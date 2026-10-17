'use client';

import type { ButtonHTMLAttributes, ReactElement } from 'react';

export type ButtonProps = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'type' | 'className' | 'disabled' | 'onClick'
>;

function Button({
  children,
  type = 'button',
  className = '',
  disabled = false,
  onClick,
}: ButtonProps): ReactElement {
  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export { Button };
