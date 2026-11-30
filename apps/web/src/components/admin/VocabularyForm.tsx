'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Vocabulary, Chapter } from '../../types';

export interface VocabularyFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  chapters: Chapter[];
  initialData?: Vocabulary | null;
  isLoading?: boolean;
}

export const VocabularyForm = ({
  isOpen,
  onClose,
  onSubmit,
  chapters,
  initialData,
  isLoading = false,
}: VocabularyFormProps) => {
  const [formData, setFormData] = useState({
    chapterId: chapters[0]?.id || 1,
    word: '',
    reading: '',
    meaning: '',
    example: '',
    exampleMeaning: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        chapterId: initialData.chapterId,
        word: initialData.word,
        reading: initialData.reading,
        meaning: initialData.meaning,
        example: initialData.example || '',
        exampleMeaning: initialData.exampleMeaning || '',
      });
    } else if (chapters.length > 0) {
      setFormData({
        chapterId: chapters[0].id,
        word: '',
        reading: '',
        meaning: '',
        example: '',
        exampleMeaning: '',
      });
    }
  }, [initialData, chapters, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      chapterId: Number(formData.chapterId),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Kosakata: ${initialData.word}` : 'Tambah Kosakata (Kotoba) Baru'}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Bab Minna no Nihongo
          </label>
          <select
            required
            value={formData.chapterId}
            onChange={(e) => setFormData({ ...formData, chapterId: parseInt(e.target.value, 10) })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 bg-white"
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                Bab {ch.number}: {ch.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Kata (Kanji / Kana)
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: 先生"
              value={formData.word}
              onChange={(e) => setFormData({ ...formData, word: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Cara Baca (Hiragana)
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: せんせい"
              value={formData.reading}
              onChange={(e) => setFormData({ ...formData, reading: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Arti Bahasa Indonesia
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Guru / Dosen"
            value={formData.meaning}
            onChange={(e) => setFormData({ ...formData, meaning: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Contoh Kalimat (Jepang)
          </label>
          <input
            type="text"
            placeholder="Contoh: 田中さんは先生です。"
            value={formData.example}
            onChange={(e) => setFormData({ ...formData, example: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Arti Contoh Kalimat
          </label>
          <input
            type="text"
            placeholder="Contoh: Saudara Tanaka adalah seorang guru."
            value={formData.exampleMeaning}
            onChange={(e) => setFormData({ ...formData, exampleMeaning: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Button variant="outline" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="primary" size="sm" type="submit" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : initialData ? 'Perbarui Kosakata' : 'Simpan Kosakata'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default VocabularyForm;
