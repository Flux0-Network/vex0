'use client';

import React from 'react';
import './SiteButton.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

export function SiteButton({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'site-btn',
        `site-btn--${variant}`,
        `site-btn--${size}`,
        fullWidth ? 'site-btn--full' : '',
        className,
      ].filter(Boolean).join(' ')}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && <span className="site-btn-spinner" aria-hidden="true" />}
      <span className={loading ? 'site-btn-label--loading' : ''}>{children}</span>
    </button>
  );
}
