'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { GrammarPoint, Chapter } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

export interface GrammarFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  chapters: Chapter[];
  initialData?: GrammarPoint | null;
  isLoading?: boolean;
}

export const GrammarForm = ({
  isOpen,
  onClose,
  onSubmit,
  chapters,
  initialData,
  isLoading = false,
}: GrammarFormProps) => {
  const [formData, setFormData] = useState<{
    chapterId: number;
    pattern: string;
    explanation: string;
    orderIndex: number;
    examples: Array<{ japanese: string; romaji?: string; indonesian: string }>;
  }>({
    chapterId: chapters[0]?.id || 1,
    pattern: '',
    explanation: '',
    orderIndex: 1,
    examples: [{ japanese: '', romaji: '', indonesian: '' }],
  });

  useEffect(() => {
    if (initialData) {
      let parsedExamples = [{ japanese: '', romaji: '', indonesian: '' }];
      if (Array.isArray(initialData.examples)) {
        parsedExamples = initialData.examples.map((ex) => ({
          japanese: ex.japanese,
          romaji: ex.romaji || '',
          indonesian: ex.indonesian,
        }));
      } else if (typeof initialData.examples === 'string') {
        try {
          parsedExamples = JSON.parse(initialData.examples);
        } catch {
          parsedExamples = [];
        }
      }
      setFormData({
        chapterId: initialData.chapterId,
        pattern: initialData.pattern,
        explanation: initialData.explanation,
        orderIndex: initialData.orderIndex || 1,
        examples: parsedExamples.length > 0 ? parsedExamples : [{ japanese: '', romaji: '', indonesian: '' }],
      });
    } else if (chapters.length > 0) {
      setFormData({
        chapterId: chapters[0].id,
        pattern: '',
        explanation: '',
        orderIndex: 1,
        examples: [{ japanese: '', romaji: '', indonesian: '' }],
      });
    }
  }, [initialData, chapters, isOpen]);

  const addExample = () => {
    setFormData({
      ...formData,
      examples: [...formData.examples, { japanese: '', romaji: '', indonesian: '' }],
    });
  };

  const removeExample = (index: number) => {
    setFormData({
      ...formData,
      examples: formData.examples.filter((_, idx) => idx !== index),
    });
  };

  const updateExample = (index: number, field: string, value: string) => {
    const updated = [...formData.examples];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, examples: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      chapterId: Number(formData.chapterId),
      orderIndex: Number(formData.orderIndex),
      examples: JSON.stringify(formData.examples.filter((ex) => ex.japanese.trim() !== '')),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Bunpo: ${initialData.pattern}` : 'Tambah Tata Bahasa (Bunpo) Baru'}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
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

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Urutan Bunpo dalam Bab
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
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Pola Kalimat (Bunpo Pattern)
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: ~ は ~ です / ~ は ~ じゃありません"
            value={formData.pattern}
            onChange={(e) => setFormData({ ...formData, pattern: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Penjelasan Tata Bahasa (Bahasa Indonesia)
          </label>
          <textarea
            rows={3}
            required
            placeholder="Jelaskan fungsi partikel, perubahan kata, atau situasi penggunaannya..."
            value={formData.explanation}
            onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        {/* Examples Section */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold uppercase text-gray-600">
              Contoh Kalimat (Reibun)
            </label>
            <button
              type="button"
              onClick={addExample}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Contoh
            </button>
          </div>

          <div className="space-y-3">
            {formData.examples.map((eg, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-3 border border-gray-200 space-y-2 relative">
                {formData.examples.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExample(idx)}
                    className="absolute top-3 right-3 text-gray-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <input
                  type="text"
                  placeholder="Kalimat Jepang (e.g., わたしは学生です)"
                  value={eg.japanese}
                  onChange={(e) => updateExample(idx, 'japanese', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Romaji (e.g., Watashi wa gakusei desu)"
                  value={eg.romaji}
                  onChange={(e) => updateExample(idx, 'romaji', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Arti Bahasa Indonesia (e.g., Saya adalah seorang murid)"
                  value={eg.indonesian}
                  onChange={(e) => updateExample(idx, 'indonesian', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold outline-none focus:border-emerald-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Button variant="outline" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="primary" size="sm" type="submit" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : initialData ? 'Perbarui Tata Bahasa' : 'Simpan Tata Bahasa'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default GrammarForm;
