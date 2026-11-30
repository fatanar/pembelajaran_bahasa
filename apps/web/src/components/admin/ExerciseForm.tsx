'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Exercise, Lesson, ExerciseType } from '../../types';

export interface ExerciseFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  lessons: Lesson[];
  initialData?: Exercise | null;
  isLoading?: boolean;
}

export const ExerciseForm = ({
  isOpen,
  onClose,
  onSubmit,
  lessons,
  initialData,
  isLoading = false,
}: ExerciseFormProps) => {
  const [formData, setFormData] = useState<{
    lessonId: number;
    type: ExerciseType;
    question: string;
    questionJa: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    orderIndex: number;
  }>({
    lessonId: lessons[0]?.id || 1,
    type: 'MULTIPLE_CHOICE',
    question: '',
    questionJa: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: '',
    orderIndex: 1,
  });

  useEffect(() => {
    if (initialData) {
      let parsedOptions = ['', '', '', ''];
      if (Array.isArray(initialData.options)) {
        parsedOptions = initialData.options;
      } else if (typeof initialData.options === 'string') {
        try {
          parsedOptions = JSON.parse(initialData.options);
        } catch {
          parsedOptions = [];
        }
      }
      setFormData({
        lessonId: initialData.lessonId,
        type: initialData.type,
        question: initialData.question,
        questionJa: initialData.questionJa || '',
        options: parsedOptions.length > 0 ? parsedOptions : ['', '', '', ''],
        correctAnswer: initialData.correctAnswer,
        explanation: initialData.explanation || '',
        orderIndex: initialData.orderIndex || 1,
      });
    } else if (lessons.length > 0) {
      setFormData({
        lessonId: lessons[0].id,
        type: 'MULTIPLE_CHOICE',
        question: '',
        questionJa: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        explanation: '',
        orderIndex: 1,
      });
    }
  }, [initialData, lessons, isOpen]);

  const updateOption = (index: number, val: string) => {
    const updated = [...formData.options];
    updated[index] = val;
    setFormData({ ...formData, options: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      lessonId: Number(formData.lessonId),
      orderIndex: Number(formData.orderIndex),
      options: JSON.stringify(formData.options.filter((o) => o.trim() !== '')),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Latihan Soal' : 'Tambah Latihan Soal Baru'}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Pelajaran Terkait
          </label>
          <select
            required
            value={formData.lessonId}
            onChange={(e) => setFormData({ ...formData, lessonId: parseInt(e.target.value, 10) })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 bg-white"
          >
            {lessons.map((ls) => (
              <option key={ls.id} value={ls.id}>
                {ls.chapter ? `Bab ${ls.chapter.number} - ` : ''}
                {ls.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Tipe Soal
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as ExerciseType })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 bg-white"
            >
              <option value="MULTIPLE_CHOICE">Pilihan Ganda</option>
              <option value="FILL_BLANK">Isi Titik-Titik</option>
              <option value="TRANSLATION">Terjemahan</option>
              <option value="MATCHING">Mencocokkan</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Urutan Soal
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
            Pertanyaan / Instruksi (Bahasa Indonesia)
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Pilih arti yang tepat untuk kata di bawah ini"
            value={formData.question}
            onChange={(e) => setFormData({ ...formData, question: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Teks Bahasa Jepang (Opsional)
          </label>
          <input
            type="text"
            placeholder="Contoh: わたしは ______ です。(Guru)"
            value={formData.questionJa}
            onChange={(e) => setFormData({ ...formData, questionJa: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        {formData.type === 'MULTIPLE_CHOICE' && (
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
              Pilihan Jawaban (Isi 2 hingga 4 pilihan)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {formData.options.map((opt, idx) => (
                <input
                  key={idx}
                  type="text"
                  placeholder={`Pilihan ${idx + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(idx, e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold outline-none focus:border-emerald-500"
                />
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Kunci Jawaban Benar (Persis sesuai salah satu pilihan/input)
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: せんせい"
            value={formData.correctAnswer}
            onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
            Penjelasan / Pembahasan Soal
          </label>
          <textarea
            rows={2}
            placeholder="Penjelasan kenapa jawaban tersebut benar..."
            value={formData.explanation}
            onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Button variant="outline" size="sm" type="button" onClick={onClose} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="primary" size="sm" type="submit" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : initialData ? 'Perbarui Soal' : 'Simpan Soal'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ExerciseForm;
