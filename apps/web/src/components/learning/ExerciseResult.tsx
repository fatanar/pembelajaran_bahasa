'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { Trophy, Zap, Heart, RotateCcw, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

export interface ExerciseResultProps {
  score: number;
  totalQuestions: number;
  hearts: number;
  xpGained: number;
  chapterId: number;
  onRestart: () => void;
}

export const ExerciseResult = ({
  score,
  totalQuestions,
  hearts,
  xpGained,
  chapterId,
  onRestart,
}: ExerciseResultProps) => {
  const isPassed = hearts > 0;

  useEffect(() => {
    if (isPassed) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Confetti fallback
      }
    }
  }, [isPassed]);

  return (
    <div className="max-w-md mx-auto text-center py-10 px-4 animate-in fade-in zoom-in-95 duration-300">
      {/* Icon Banner */}
      <div className="mb-6">
        <div
          className={`w-24 h-24 mx-auto rounded-3xl flex items-center justify-center shadow-lg ${
            isPassed
              ? 'bg-[#58cc02] text-white shadow-duo-green'
              : 'bg-[#ff4b4b] text-white shadow-duo-red'
          }`}
        >
          {isPassed ? (
            <Trophy className="w-12 h-12" />
          ) : (
            <RotateCcw className="w-12 h-12" />
          )}
        </div>
      </div>

      <h2 className="text-3xl font-black text-gray-900 mb-2">
        {isPassed ? 'Latihan Selesai! 🎉' : 'Jangan Menyerah! 💪'}
      </h2>
      <p className="text-gray-600 font-semibold mb-8">
        {isPassed
          ? 'Kerja bagus! Kamu telah menyelesaikan latihan ini dengan gemilang.'
          : 'Nyawamu habis. Coba pelajari materinya kembali dan ulangi latihan.'}
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3.5">
          <Zap className="w-5 h-5 mx-auto text-amber-500 fill-amber-500 mb-1" />
          <div className="text-xl font-black text-amber-600">+{xpGained}</div>
          <div className="text-xs font-bold text-amber-700/70 uppercase">XP</div>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5">
          <Trophy className="w-5 h-5 mx-auto text-emerald-500 mb-1" />
          <div className="text-xl font-black text-emerald-600">{score}</div>
          <div className="text-xs font-bold text-emerald-700/70 uppercase">Skor</div>
        </div>

        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3.5">
          <Heart className="w-5 h-5 mx-auto text-rose-500 fill-rose-500 mb-1" />
          <div className="text-xl font-black text-rose-600">{hearts}</div>
          <div className="text-xs font-bold text-rose-700/70 uppercase">Sisa Nyawa</div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        {isPassed ? (
          <Link href={`/chapters/${chapterId}`} className="block w-full">
            <Button variant="primary" fullWidth size="lg">
              <span>Lanjutkan</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        ) : (
          <Button variant="danger" fullWidth size="lg" onClick={onRestart}>
            <span>Coba Lagi</span>
            <RotateCcw className="w-5 h-5 ml-2" />
          </Button>
        )}

        <Link href={`/chapters/${chapterId}`} className="block w-full">
          <Button variant="outline" fullWidth size="md">
            Kembali ke Bab
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ExerciseResult;
