'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, CheckCircle2, ChevronRight, BookOpen, Layers } from 'lucide-react';
import { Chapter } from '../../types';
import Progress from '../ui/Progress';

export interface ChapterCardProps {
  chapter: Chapter;
  isUnlocked: boolean;
  progressPercentage: number;
}

export const ChapterCard = ({
  chapter,
  isUnlocked,
  progressPercentage = 0,
}: ChapterCardProps) => {
  const isCompleted = progressPercentage >= 100;

  return (
    <div
      className={`relative bg-white rounded-3xl border-2 transition-all duration-200 overflow-hidden ${
        isUnlocked
          ? 'border-gray-200 hover:border-[#58cc02] hover:shadow-lg'
          : 'border-gray-200 opacity-60 bg-gray-50'
      }`}
    >
      {/* Top Banner with Chapter Number */}
      <div
        className={`px-6 py-4 flex items-center justify-between ${
          isCompleted
            ? 'bg-emerald-500 text-white'
            : isUnlocked
            ? 'bg-gray-100 text-gray-800'
            : 'bg-gray-200 text-gray-500'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-lg ${
              isCompleted
                ? 'bg-white text-emerald-600'
                : isUnlocked
                ? 'bg-[#58cc02] text-white'
                : 'bg-gray-300 text-gray-600'
            }`}
          >
            {chapter.number}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest opacity-80 block">
              Minna no Nihongo
            </span>
            <h3 className="font-extrabold text-base leading-tight">
              Bab {chapter.number}
            </h3>
          </div>
        </div>

        {isCompleted ? (
          <div className="flex items-center gap-1 font-bold text-xs bg-white/20 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-4 h-4" />
            <span>Selesai</span>
          </div>
        ) : !isUnlocked ? (
          <div className="flex items-center gap-1 font-bold text-xs bg-gray-300 text-gray-600 px-2.5 py-1 rounded-full">
            <Lock className="w-4 h-4" />
            <span>Terkunci</span>
          </div>
        ) : (
          <div className="text-xs font-extrabold text-[#58cc02]">
            {Math.round(progressPercentage)}%
          </div>
        )}
      </div>

      {/* Body Content */}
      <div className="p-6">
        <div className="mb-4">
          <h4 className="text-lg font-black text-gray-800 mb-1">
            {chapter.title}
          </h4>
          <p className="text-sm font-semibold text-gray-500 mb-2">
            {chapter.titleJa}
          </p>
          <p className="text-xs text-gray-600 line-clamp-2">
            {chapter.description}
          </p>
        </div>

        {/* Progress Bar */}
        {isUnlocked && (
          <div className="mb-5">
            <Progress value={progressPercentage} size="sm" color="green" />
          </div>
        )}

        {/* Meta tags */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-6">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {chapter._count?.lessons || 0} Pelajaran
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            {chapter._count?.vocabulary || 0} Kosakata
          </span>
        </div>

        {/* Action Button */}
        {isUnlocked ? (
          <Link
            href={`/chapters/${chapter.id}`}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold uppercase text-xs tracking-wider bg-[#58cc02] hover:bg-[#46a302] text-white border-b-4 border-[#46a302] active:border-b-0 shadow-sm transition"
          >
            <span>{progressPercentage > 0 ? 'Lanjutkan Belajar' : 'Mulai Bab Ini'}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <button
            disabled
            className="w-full py-3 px-4 rounded-2xl font-bold uppercase text-xs tracking-wider bg-gray-200 text-gray-400 cursor-not-allowed"
          >
            Selesaikan Bab Sebelumnya
          </button>
        )}
      </div>
    </div>
  );
};

export default ChapterCard;
