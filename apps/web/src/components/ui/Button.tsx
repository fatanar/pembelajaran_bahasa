'use client';

import React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'warning' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-bold uppercase tracking-wider transition-all duration-150 active:translate-y-1 select-none disabled:opacity-50 disabled:pointer-events-none rounded-2xl cursor-pointer';

    const variants = {
      primary:
        'bg-[#58cc02] hover:bg-[#46a302] text-white border-b-4 border-[#46a302] active:border-b-0 shadow-sm',
      secondary:
        'bg-[#1cb0f6] hover:bg-[#1899d6] text-white border-b-4 border-[#1899d6] active:border-b-0 shadow-sm',
      danger:
        'bg-[#ff4b4b] hover:bg-[#ea2b2b] text-white border-b-4 border-[#ea2b2b] active:border-b-0 shadow-sm',
      warning:
        'bg-[#ffc800] hover:bg-[#e5a500] text-gray-900 border-b-4 border-[#e5a500] active:border-b-0 shadow-sm',
      outline:
        'bg-white hover:bg-gray-100 text-gray-700 border-2 border-gray-300 border-b-4 active:border-b-2',
      ghost:
        'bg-transparent hover:bg-gray-100 text-gray-700 active:bg-gray-200',
    };

    const sizes = {
      sm: 'text-xs px-3 py-1.5 min-h-[36px]',
      md: 'text-sm px-5 py-3 min-h-[48px]',
      lg: 'text-base px-8 py-4 min-h-[56px]',
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
