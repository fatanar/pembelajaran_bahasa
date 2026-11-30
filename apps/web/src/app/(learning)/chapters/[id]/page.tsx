'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { chapterApi } from '../../../../lib/api';
import { Chapter } from '../../../../types';
import LessonCard from '../../../../components/learning/LessonCard';
import VocabularyCard from '../../../../components/learning/VocabularyCard';
import GrammarCard from '../../../../components/learning/GrammarCard';
import { BookOpen, Languages, FileCode2, ArrowLeft, ExternalLink } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ChapterDetailPage() {
  const params = useParams();
  const chapterId = Number(params.id);

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [activeTab, setActiveTab] = useState<'lessons' | 'vocab' | 'grammar'>('lessons');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!chapterId) return;

    const fetchDetail = async () => {
      try {
        setIsLoading(true);
        const res = await chapterApi.getById(chapterId);
        setChapter(res.data.data);
      } catch (err) {
        console.error('Failed to load chapter detail', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
  }, [chapterId]);

  if (isLoading) {
    return (
      <div className="text-center py-24">
        <div className="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
        <p className="text-sm font-bold text-gray-400">Memuat detail bab...</p>
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-black text-gray-800 mb-2">Bab tidak ditemukan</h2>
        <Link href="/chapters">
          <Button variant="primary">Kembali ke Daftar Bab</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Back link */}
      <Link
        href="/chapters"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-gray-900 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Semua Bab</span>
      </Link>

      {/* Chapter Banner */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider mb-2">
              Bab {chapter.number} • Minna no Nihongo
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">
              {chapter.title}
            </h1>
            <p className="text-lg font-bold text-gray-500 mt-0.5">
              {chapter.titleJa}
            </p>
            <p className="text-sm text-gray-600 font-medium mt-3 max-w-2xl">
              {chapter.description}
            </p>
          </div>

          <a
            href="https://drive.google.com/drive/mobile/folders/1YjJM1RZzCx4gUCx5i3tNoLZojtfhKh9S?usp=drive_link&sort=13&direction=a"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-bold transition shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Keterangan Tata Bahasa (Drive)</span>
          </a>
        </div>

        {/* Tabs switcher */}
        <div className="flex items-center gap-2 border-t border-gray-100 pt-6 mt-6">
          <button
            onClick={() => setActiveTab('lessons')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition ${
              activeTab === 'lessons'
                ? 'bg-[#58cc02] text-white shadow-duo-green'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Pelajaran ({chapter.lessons?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('vocab')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition ${
              activeTab === 'vocab'
                ? 'bg-[#1cb0f6] text-white shadow-duo-blue'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>Kosakata / Kotoba ({chapter.vocabulary?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('grammar')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition ${
              activeTab === 'grammar'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            <span>Tata Bahasa / Bunpo ({chapter.grammar?.length || 0})</span>
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-800">
            Daftar Pelajaran & Latihan Bab {chapter.number}
          </h2>
          {chapter.lessons && chapter.lessons.length > 0 ? (
            <div className="space-y-3">
              {chapter.lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  chapterId={chapter.id}
                  isCompleted={false}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border-2 border-gray-200">
              <p className="text-sm font-bold text-gray-400">
                Belum ada pelajaran yang ditambahkan pada bab ini.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'vocab' && (
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-800">
            Daftar Kosakata (Kotoba) Bab {chapter.number}
          </h2>
          {chapter.vocabulary && chapter.vocabulary.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {chapter.vocabulary.map((vocab) => (
                <VocabularyCard key={vocab.id} vocabulary={vocab} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border-2 border-gray-200">
              <p className="text-sm font-bold text-gray-400">
                Belum ada kosakata untuk bab ini.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'grammar' && (
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-800">
            Pola Tata Bahasa (Bunpo) Bab {chapter.number}
          </h2>
          {chapter.grammar && chapter.grammar.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapter.grammar.map((item) => (
                <GrammarCard key={item.id} grammar={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border-2 border-gray-200">
              <p className="text-sm font-bold text-gray-400">
                Belum ada tata bahasa untuk bab ini.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
