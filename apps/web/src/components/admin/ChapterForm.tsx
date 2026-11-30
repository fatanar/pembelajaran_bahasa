'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Chapter } from '../../types';

export interface ChapterFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  initialData?: Chapter | null;
  isLoading?: boolean;
}

export const ChapterForm = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading = false,
}: ChapterFormProps) => {
  const [formData, setFormData] = useState({
    number: 1,
    title: '',
    titleJa: '',
    description: '',
    orderIndex: 1,
    isPublished: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        number: initialData.number,
        title: initialData.title,
        titleJa: initialData.titleJa || '',
        description: initialData.description || '',
        orderIndex: initialData.orderIndex || initialData.number,
        isPublished: initialData.isPublished !== undefined ? initialData.isPublished : true,
      });
    } else {
      setFormData({
        number: 1,
        title: '',
        titleJa: '',
        description: '',
        orderIndex: 1,
        isPublished: true,
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      number: Number(formData.number),
      orderIndex: Number(formData.orderIndex),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Bab ${initialData.number}` : 'Tambah Bab Baru'}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Nomor Bab (Minna no Nihongo)
            </label>
            <input
              type="number"
              min="1"
              max="50"
              required
              value={formData.number}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  number: parseInt(e.target.value, 10),
                  orderIndex: parseInt(e.target.value, 10),
                })
              }
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Urutan Tampil
            </label>
            <input
              type="number"
              min="1"
              required
              value={formData.orderIndex}
              onChange={(e) =>
                setFormData({ ...formData, orderIndex: parseInt(e.target.value, 10) })
              }
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Judul Bab (Romaji / Indonesia)
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Watashi wa Maiku Miraa desu"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Judul Bahasa Jepang (Kanji / Kana)
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: わたしはマイク・ミラーです"
            value={formData.titleJa}
            onChange={(e) => setFormData({ ...formData, titleJa: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Deskripsi / Fokus Pembelajaran
          </label>
          <textarea
            rows={3}
            required
            placeholder="Jelaskan secara singkat materi tata bahasa dan topik bab ini..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <input
            type="checkbox"
            id="isPublished"
            checked={formData.isPublished}
            onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300"
          />
          <label htmlFor="isPublished" className="text-sm font-bold text-gray-700">
            Publikasikan bab ini agar dapat diakses murid
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Button variant="outline" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="primary" size="sm" type="submit" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : initialData ? 'Perbarui Bab' : 'Simpan Bab'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ChapterForm;
