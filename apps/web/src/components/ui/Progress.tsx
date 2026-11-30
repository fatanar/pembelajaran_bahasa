'use client';

import React from 'react';
import { cn } from '../../lib/utils';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  color?: 'green' | 'blue' | 'yellow' | 'red';
  size?: 'sm' | 'md' | 'lg';
}

export const Progress = ({
  value,
  color = 'green',
  size = 'md',
  className,
  ...props
}: ProgressProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const colors = {
    green: 'bg-[#58cc02]',
    blue: 'bg-[#1cb0f6]',
    yellow: 'bg-[#ffc800]',
    red: 'bg-[#ff4b4b]',
  };

  const sizes = {
    sm: 'h-2',
    md: 'h-4',
    lg: 'h-6',
  };

  return (
    <div
      className={cn('w-full bg-gray-200 rounded-full overflow-hidden p-0.5', sizes[size], className)}
      {...props}
    >
      <div
        className={cn('h-full rounded-full transition-all duration-500 ease-out', colors[color])}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
};

export default Progress;
