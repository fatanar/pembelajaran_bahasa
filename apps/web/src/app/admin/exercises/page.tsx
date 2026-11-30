'use client';

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../../lib/api';
import { Exercise, Lesson } from '../../../types';
import DataTable from '../../../components/admin/DataTable';
import ExerciseForm from '../../../components/admin/ExerciseForm';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import { getExerciseTypeLabel } from '../../../lib/utils';
import toast from 'react-hot-toast';

export default function AdminExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [resEx, resLessons] = await Promise.all([
        adminApi.getExercises(),
        adminApi.getLessons(),
      ]);
      setExercises(resEx.data.data || []);
      setLessons(resLessons.data.data || []);
    } catch {
      toast.error('Gagal memuat bank soal.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setSelectedExercise(null);
    setIsFormOpen(true);
  };

  const handleEdit = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsFormOpen(true);
  };

  const handleDeletePrompt = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsDeleteOpen(true);
  };

  const handleSubmitForm = async (formData: any) => {
    try {
      setActionLoading(true);
      if (selectedExercise) {
        await adminApi.updateExercise(selectedExercise.id, formData);
        toast.success('Latihan soal berhasil diperbarui!');
      } else {
        await adminApi.createExercise(formData);
        toast.success('Soal baru berhasil ditambahkan!');
      }
      setIsFormOpen(false);
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan soal.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedExercise) return;
    try {
      setActionLoading(true);
      await adminApi.deleteExercise(selectedExercise.id);
      toast.success('Soal berhasil dihapus.');
      setIsDeleteOpen(false);
      fetchData();
    } catch {
      toast.error('Gagal menghapus soal.');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      key: 'lesson',
      label: 'Pelajaran Terkait',
      render: (row: Exercise) => (
        <div>
          <span className="text-xs font-bold text-gray-500 block">
            {row.lesson?.chapter ? `Bab ${row.lesson.chapter.number}` : ''}
          </span>
          <span className="font-bold text-gray-900">{row.lesson?.title || '-'}</span>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Tipe Soal',
      render: (row: Exercise) => (
        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
          {getExerciseTypeLabel(row.type)}
        </span>
      ),
    },
    {
      key: 'question',
      label: 'Pertanyaan',
      render: (row: Exercise) => (
        <div className="max-w-xs">
          <p className="font-extrabold text-gray-800 text-xs">{row.question}</p>
          {row.questionJa && (
            <p className="text-xs text-gray-500 font-mono mt-0.5">{row.questionJa}</p>
          )}
        </div>
      ),
    },
    {
      key: 'correctAnswer',
      label: 'Jawaban Benar',
      render: (row: Exercise) => (
        <span className="font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
          {row.correctAnswer}
        </span>
      ),
    },
    {
      key: 'orderIndex',
      label: 'Urutan',
    },
  ];

  return (
    <div className="space-y-6">
      <DataTable
        title="Bank Soal & Latihan (Renshuu)"
        data={exercises}
        columns={columns}
        searchKeys={['question', 'questionJa', 'correctAnswer']}
        createLabel="Tambah Soal Baru"
        onCreate={handleCreate}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        isLoading={isLoading}
      />

      <ExerciseForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
        lessons={lessons}
        initialData={selectedExercise}
        isLoading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Soal Latihan"
        message="Apakah Anda yakin ingin menghapus soal ini dari sistem?"
        isLoading={actionLoading}
      />
    </div>
  );
}
