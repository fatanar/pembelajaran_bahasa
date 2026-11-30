'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Lesson, Chapter, LessonType } from '../../types';

export interface LessonFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  chapters: Chapter[];
  initialData?: Lesson | null;
  isLoading?: boolean;
}

export const LessonForm = ({
  isOpen,
  onClose,
  onSubmit,
  chapters,
  initialData,
  isLoading = false,
}: LessonFormProps) => {
  const [formData, setFormData] = useState<{
    chapterId: number;
    title: string;
    type: LessonType;
    orderIndex: number;
    content: string;
    xpReward: number;
    isPublished: boolean;
  }>({
    chapterId: chapters[0]?.id || 1,
    title: '',
    type: 'VOCABULARY',
    orderIndex: 1,
    content: '',
    xpReward: 10,
    isPublished: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        chapterId: initialData.chapterId,
        title: initialData.title,
        type: initialData.type,
        orderIndex: initialData.orderIndex || 1,
        content: initialData.content || '',
        xpReward: initialData.xpReward || 10,
        isPublished: initialData.isPublished !== undefined ? initialData.isPublished : true,
      });
    } else if (chapters.length > 0) {
      setFormData({
        chapterId: chapters[0].id,
        title: '',
        type: 'VOCABULARY',
        orderIndex: 1,
        content: '',
        xpReward: 10,
        isPublished: true,
      });
    }
  }, [initialData, chapters, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      chapterId: Number(formData.chapterId),
      orderIndex: Number(formData.orderIndex),
      xpReward: Number(formData.xpReward),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Pelajaran: ${initialData.title}` : 'Tambah Pelajaran Baru'}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Pilih Bab Minna no Nihongo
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

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Judul Pelajaran
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Kosakata Dasar 1"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Tipe Pembelajaran
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as LessonType })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 bg-white"
            >
              <option value="VOCABULARY">Kosakata (Kotoba)</option>
              <option value="GRAMMAR">Tata Bahasa (Bunpo)</option>
              <option value="READING">Membaca (Dokkai)</option>
              <option value="LISTENING">Mendengar (Choukai)</option>
              <option value="KANJI">Kanji</option>
              <option value="CONVERSATION">Percakapan (Kaiwa)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Hadiah XP
            </label>
            <input
              type="number"
              min="5"
              step="5"
              required
              value={formData.xpReward}
              onChange={(e) => setFormData({ ...formData, xpReward: parseInt(e.target.value, 10) })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Urutan Pelajaran dalam Bab
          </label>
          <input
            type="number"
            min="1"
            required
            value={formData.orderIndex}
            onChange={(e) => setFormData({ ...formData, orderIndex: parseInt(e.target.value, 10) })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Penjelasan Materi (Opsional)
          </label>
          <textarea
            rows={3}
            placeholder="Catatan tambahan bagi murid..."
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <input
            type="checkbox"
            id="lessonPublished"
            checked={formData.isPublished}
            onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300"
          />
          <label htmlFor="lessonPublished" className="text-sm font-bold text-gray-700">
            Publikasikan pelajaran ini
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Button variant="outline" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="primary" size="sm" type="submit" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : initialData ? 'Perbarui Pelajaran' : 'Simpan Pelajaran'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default LessonForm;
