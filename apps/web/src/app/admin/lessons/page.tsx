'use client';

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../../lib/api';
import { Lesson, Chapter } from '../../../types';
import DataTable from '../../../components/admin/DataTable';
import LessonForm from '../../../components/admin/LessonForm';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import Badge from '../../../components/ui/Badge';
import { getLessonTypeLabel } from '../../../lib/utils';
import toast from 'react-hot-toast';

export default function AdminLessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [resLessons, resChapters] = await Promise.all([
        adminApi.getLessons(),
        adminApi.getChapters(),
      ]);
      setLessons(resLessons.data.data || []);
      setChapters(resChapters.data.data || []);
    } catch {
      toast.error('Gagal memuat daftar pelajaran.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setSelectedLesson(null);
    setIsFormOpen(true);
  };

  const handleEdit = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsFormOpen(true);
  };

  const handleDeletePrompt = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsDeleteOpen(true);
  };

  const handleSubmitForm = async (formData: any) => {
    try {
      setActionLoading(true);
      if (selectedLesson) {
        await adminApi.updateLesson(selectedLesson.id, formData);
        toast.success('Pelajaran berhasil diperbarui!');
      } else {
        await adminApi.createLesson(formData);
        toast.success('Pelajaran baru berhasil dibuat!');
      }
      setIsFormOpen(false);
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan pelajaran.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedLesson) return;
    try {
      setActionLoading(true);
      await adminApi.deleteLesson(selectedLesson.id);
      toast.success('Pelajaran berhasil dihapus.');
      setIsDeleteOpen(false);
      fetchData();
    } catch {
      toast.error('Gagal menghapus pelajaran.');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      key: 'chapter',
      label: 'Bab',
      render: (row: Lesson) => (
        <span className="font-bold text-gray-800">
          Bab {row.chapter?.number || row.chapterId}
        </span>
      ),
    },
    {
      key: 'title',
      label: 'Judul Pelajaran',
      render: (row: Lesson) => (
        <div>
          <p className="font-extrabold text-gray-900">{row.title}</p>
          <span className="text-xs text-gray-400">
            {row._count?.exercises || 0} Soal Latihan
          </span>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Tipe',
      render: (row: Lesson) => (
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
          {getLessonTypeLabel(row.type)}
        </span>
      ),
    },
    {
      key: 'xpReward',
      label: 'Hadiah XP',
      render: (row: Lesson) => (
        <span className="font-black text-amber-500">+{row.xpReward} XP</span>
      ),
    },
    {
      key: 'orderIndex',
      label: 'Urutan',
    },
    {
      key: 'isPublished',
      label: 'Status',
      render: (row: Lesson) => (
        <Badge variant={row.isPublished ? 'success' : 'neutral'}>
          {row.isPublished ? 'Aktif' : 'Draft'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DataTable
        title="Daftar Pelajaran"
        data={lessons}
        columns={columns}
        searchKeys={['title', 'type']}
        createLabel="Tambah Pelajaran"
        onCreate={handleCreate}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        isLoading={isLoading}
      />

      <LessonForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
        chapters={chapters}
        initialData={selectedLesson}
        isLoading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Pelajaran"
        message={`Apakah Anda yakin ingin menghapus "${selectedLesson?.title}"? Semua soal latihan di dalamnya akan ikut terhapus.`}
        isLoading={actionLoading}
      />
    </div>
  );
}
