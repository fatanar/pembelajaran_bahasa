'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: 'emerald' | 'blue' | 'purple' | 'amber' | 'rose';
  subtitle?: string;
}

export const StatsCard = ({
  title,
  value,
  icon: Icon,
  color = 'emerald',
  subtitle,
}: StatsCardProps) => {
  const colorStyles = {
    emerald: 'bg-emerald-500/10 text-emerald-500 border-emerald-200',
    blue: 'bg-blue-500/10 text-blue-500 border-blue-200',
    purple: 'bg-purple-500/10 text-purple-500 border-purple-200',
    amber: 'bg-amber-500/10 text-amber-500 border-amber-200',
    rose: 'bg-rose-500/10 text-rose-500 border-rose-200',
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 flex items-center justify-between shadow-sm">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
          {title}
        </p>
        <h3 className="text-3xl font-black text-gray-900 leading-none">
          {value}
        </h3>
        {subtitle && (
          <p className="text-xs text-gray-500 font-semibold mt-1.5">{subtitle}</p>
        )}
      </div>

      <div className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center shrink-0 ${colorStyles[color]}`}>
        <Icon className="w-7 h-7" />
      </div>
    </div>
  );
};

export default StatsCard;
