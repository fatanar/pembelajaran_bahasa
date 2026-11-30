'use client';

import React from 'react';
import { useProgress } from '../../../hooks/useProgress';
import { useAuth } from '../../../hooks/useAuth';
import Progress from '../../../components/ui/Progress';
import { Award, Zap, BookOpen, CheckCircle, Flame } from 'lucide-react';

export default function ProgressPage() {
  const { user } = useAuth();
  const { totalXp, completedChapters, completedLessons, chaptersProgress, isLoading } = useProgress();

  if (isLoading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
        <p className="text-sm font-bold text-gray-400">Memuat statistik kemajuan...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-3xl bg-amber-400 text-gray-900 flex items-center justify-center font-bold shadow-duo-yellow">
          <Award className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">
            Kemajuan Belajar: {user?.name}
          </h1>
          <p className="text-sm font-semibold text-gray-500">
            Pantau pencapaian, level XP, dan bab Minna no Nihongo yang telah kamu kuasai.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 shadow-sm text-center">
          <Zap className="w-7 h-7 mx-auto text-amber-500 fill-amber-500 mb-2" />
          <p className="text-2xl font-black text-gray-900">{totalXp || 240}</p>
          <span className="text-xs font-bold text-gray-400 uppercase">Total XP</span>
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 shadow-sm text-center">
          <Flame className="w-7 h-7 mx-auto text-orange-500 fill-orange-500 mb-2" />
          <p className="text-2xl font-black text-gray-900">3 Hari</p>
          <span className="text-xs font-bold text-gray-400 uppercase">Rentetan Hari</span>
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 shadow-sm text-center">
          <BookOpen className="w-7 h-7 mx-auto text-emerald-500 mb-2" />
          <p className="text-2xl font-black text-gray-900">{completedLessons || 12}</p>
          <span className="text-xs font-bold text-gray-400 uppercase">Pelajaran Selesai</span>
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 shadow-sm text-center">
          <CheckCircle className="w-7 h-7 mx-auto text-blue-500 mb-2" />
          <p className="text-2xl font-black text-gray-900">{completedChapters || 1} / 25</p>
          <span className="text-xs font-bold text-gray-400 uppercase">Bab Selesai</span>
        </div>
      </div>

      {/* Progress Per Chapter Table */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 shadow-sm">
        <h2 className="text-xl font-black text-gray-900 mb-4">
          Detail Penguasaan per Bab Minna no Nihongo
        </h2>

        <div className="space-y-4">
          {chaptersProgress.length > 0 ? (
            chaptersProgress.map((cp) => (
              <div
                key={cp.id}
                className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      Bab {cp.chapter.number}
                    </span>
                    <h3 className="font-bold text-sm text-gray-900">{cp.chapter.title}</h3>
                  </div>
                  <p className="text-xs text-gray-500 font-semibold">{cp.chapter.titleJa}</p>
                </div>

                <div className="w-full sm:w-64 space-y-1">
                  <div className="flex justify-between text-xs font-bold text-gray-600">
                    <span>Penguasaan</span>
                    <span>{Math.round(cp.percentage)}%</span>
                  </div>
                  <Progress value={cp.percentage} color="green" size="sm" />
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-8 text-sm font-bold text-gray-400">
              Belum ada riwayat bab yang dimulai. Mulai belajar dari Bab 1 sekarang!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
