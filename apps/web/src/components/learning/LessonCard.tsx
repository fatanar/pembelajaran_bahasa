'use client';

import React from 'react';
import Link from 'next/link';
import { Play, CheckCircle, Zap } from 'lucide-react';
import { Lesson } from '../../types';
import { getLessonTypeLabel } from '../../lib/utils';

export interface LessonCardProps {
  lesson: Lesson;
  chapterId: number;
  isCompleted?: boolean;
}

export const LessonCard = ({ lesson, chapterId, isCompleted = false }: LessonCardProps) => {
  return (
    <div
      className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${
        isCompleted
          ? 'bg-emerald-50/50 border-emerald-200'
          : 'bg-white border-gray-200 hover:border-[#1cb0f6] hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-4">
        {/* Number / Status Icon */}
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${
            isCompleted
              ? 'bg-emerald-500 text-white'
              : 'bg-[#1cb0f6] text-white shadow-duo-blue'
          }`}
        >
          {isCompleted ? <CheckCircle className="w-6 h-6" /> : lesson.orderIndex}
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {getLessonTypeLabel(lesson.type)}
            </span>
            <span className="flex items-center gap-1 text-xs font-black text-amber-500">
              <Zap className="w-3.5 h-3.5 fill-amber-500" />
              +{lesson.xpReward} XP
            </span>
          </div>
          <h4 className="font-extrabold text-base text-gray-800">
            {lesson.title}
          </h4>
        </div>
      </div>

      <Link
        href={`/chapters/${chapterId}/lesson/${lesson.id}`}
        className={`px-5 py-2.5 rounded-2xl font-bold uppercase text-xs tracking-wider flex items-center gap-1.5 transition ${
          isCompleted
            ? 'bg-white border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50'
            : 'bg-[#1cb0f6] hover:bg-[#1899d6] text-white border-b-4 border-[#1899d6] active:border-b-0 shadow-sm'
        }`}
      >
        <Play className="w-3.5 h-3.5 fill-current" />
        <span>{isCompleted ? 'Ulangi' : 'Mulai'}</span>
      </Link>
    </div>
  );
};

export default LessonCard;
