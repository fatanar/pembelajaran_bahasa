'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { chapterApi } from '../../../lib/api';
import { Chapter } from '../../../types';
import { useAuth } from '../../../hooks/useAuth';
import { useProgress } from '../../../hooks/useProgress';
import ChapterCard from '../../../components/learning/ChapterCard';
import KanaChart from '../../../components/learning/KanaChart';
import { Zap, Flame, Award, BookOpen, ExternalLink, ArrowRight } from 'lucide-react';
import Button from '../../../components/ui/Button';

export default function DashboardPage() {
  const { user } = useAuth();
  const { totalXp, completedChapters, chaptersProgress } = useProgress();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'chapters' | 'kana'>('chapters');

  useEffect(() => {
    const fetchChapters = async () => {
      try {
        setIsLoading(true);
        const res = await chapterApi.getAll();
        setChapters(res.data.data || []);
      } catch (err) {
        console.error('Failed to load chapters', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChapters();
  }, []);

  const currentChapter = chapters[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <span className="text-xs font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full inline-block mb-3">
            Minna no Nihongo Shokyu I
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mb-2">
            Konnichiwa, {user?.name || 'Murid'}! こんにちは 🌸
          </h1>
          <p className="text-sm text-emerald-50 font-medium mb-6">
            Siap untuk menambah kosakata dan memahami pola kalimat (bunpo) baru hari ini?
          </p>

          {currentChapter && (
            <Link href={`/chapters/${currentChapter.id}`}>
              <Button variant="warning" size="md">
                <span>Lanjutkan Bab {currentChapter.number}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          )}
        </div>

        {/* Decorative badge */}
        <div className="absolute right-4 bottom-2 text-8xl opacity-20 pointer-events-none select-none">
          🇯🇵
        </div>
      </div>

      {/* Gamification Stats Bar */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-4 sm:p-5 flex items-center gap-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 fill-orange-500" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Rentetan Hari</span>
            <p className="text-xl sm:text-2xl font-black text-gray-800">3 Hari</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-200 p-4 sm:p-5 flex items-center gap-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6 fill-amber-500" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Total XP</span>
            <p className="text-xl sm:text-2xl font-black text-gray-800">{totalXp || 240} XP</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-200 p-4 sm:p-5 flex items-center gap-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Bab Selesai</span>
            <p className="text-xl sm:text-2xl font-black text-gray-800">{completedChapters} Bab</p>
          </div>
        </div>
      </div>

      {/* Bunpo External Google Drive Reference Banner */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-duo-blue">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-base text-blue-900 leading-tight">
              Referensi Tata Bahasa (Bunpo) Minna no Nihongo
            </h3>
            <p className="text-xs font-semibold text-blue-700 mt-0.5">
              Akses buku panduan terjemahan dan penjelasan tata bahasa resmi dalam Bahasa Indonesia.
            </p>
          </div>
        </div>
        <a
          href="https://drive.google.com/drive/mobile/folders/1YjJM1RZzCx4gUCx5i3tNoLZojtfhKh9S?usp=drive_link&sort=13&direction=a"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition shrink-0"
        >
          <span>Buka Google Drive</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b-2 border-gray-200 pb-2">
        <button
          onClick={() => setActiveTab('chapters')}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm uppercase tracking-wider transition ${
            activeTab === 'chapters'
              ? 'bg-[#58cc02] text-white shadow-duo-green'
              : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          Daftar Bab Pembelajaran
        </button>
        <button
          onClick={() => setActiveTab('kana')}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm uppercase tracking-wider transition ${
            activeTab === 'kana'
              ? 'bg-[#1cb0f6] text-white shadow-duo-blue'
              : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          Tabel Huruf Kana (あ/ア)
        </button>
      </div>

      {/* Main Content Area */}
      {activeTab === 'chapters' ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-800">
              Bab Minna no Nihongo (1 - 25)
            </h2>
            <Link
              href="/chapters"
              className="text-xs font-bold text-[#58cc02] hover:underline"
            >
              Lihat Peta Belajar Lengkap →
            </Link>
          </div>

          {isLoading ? (
            <div className="text-center py-16">
              <div className="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
              <p className="text-sm font-bold text-gray-400">Memuat kurikulum...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {chapters.map((chapter, idx) => {
                const prog = chaptersProgress.find((p) => p.chapterId === chapter.id);
                const isUnlocked = idx === 0 || (chaptersProgress[idx - 1]?.percentage || 0) >= 60;
                return (
                  <ChapterCard
                    key={chapter.id}
                    chapter={chapter}
                    isUnlocked={isUnlocked}
                    progressPercentage={prog?.percentage || (idx === 0 ? 30 : 0)}
                  />
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <KanaChart />
      )}
    </div>
  );
}
