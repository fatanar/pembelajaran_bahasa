'use client';

import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card = ({ className, hoverable = false, children, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border-2 border-gray-200 p-5 shadow-sm transition-all',
        hoverable && 'hover:border-gray-300 hover:shadow-md cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
