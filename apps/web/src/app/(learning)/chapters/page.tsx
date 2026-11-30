'use client';

import React, { useState, useEffect } from 'react';
import { chapterApi } from '../../../lib/api';
import { Chapter } from '../../../types';
import ChapterCard from '../../../components/learning/ChapterCard';
import { useProgress } from '../../../hooks/useProgress';
import { MapPin } from 'lucide-react';

export default function ChaptersPage() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { chaptersProgress } = useProgress();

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

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#58cc02] text-white flex items-center justify-center font-bold shadow-duo-green">
          <MapPin className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 leading-tight">
            Peta Pembelajaran Minna no Nihongo
          </h1>
          <p className="text-sm font-semibold text-gray-500">
            Kuasai bab demi bab untuk membuka bab selanjutnya secara berurutan.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-20">
          <div className="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
          <p className="text-sm font-bold text-gray-400">Memuat kurikulum...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
  );
}
