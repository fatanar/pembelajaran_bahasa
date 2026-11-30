'use client';

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../../lib/api';
import { Chapter } from '../../../types';
import DataTable from '../../../components/admin/DataTable';
import ChapterForm from '../../../components/admin/ChapterForm';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import Badge from '../../../components/ui/Badge';
import toast from 'react-hot-toast';

export default function AdminChaptersPage() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchChapters = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getChapters();
      setChapters(res.data.data || []);
    } catch {
      toast.error('Gagal memuat daftar bab.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchChapters();
  }, []);

  const handleCreate = () => {
    setSelectedChapter(null);
    setIsFormOpen(true);
  };

  const handleEdit = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setIsFormOpen(true);
  };

  const handleDeletePrompt = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setIsDeleteOpen(true);
  };

  const handleSubmitForm = async (formData: any) => {
    try {
      setActionLoading(true);
      if (selectedChapter) {
        await adminApi.updateChapter(selectedChapter.id, formData);
        toast.success(`Bab ${formData.number} berhasil diperbarui!`);
      } else {
        await adminApi.createChapter(formData);
        toast.success(`Bab ${formData.number} berhasil ditambahkan!`);
      }
      setIsFormOpen(false);
      fetchChapters();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan bab.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedChapter) return;
    try {
      setActionLoading(true);
      await adminApi.deleteChapter(selectedChapter.id);
      toast.success(`Bab ${selectedChapter.number} berhasil dihapus.`);
      setIsDeleteOpen(false);
      fetchChapters();
    } catch {
      toast.error('Gagal menghapus bab.');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      key: 'number',
      label: 'Bab',
      render: (row: Chapter) => (
        <span className="font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
          Bab {row.number}
        </span>
      ),
    },
    {
      key: 'title',
      label: 'Judul Bab',
      render: (row: Chapter) => (
        <div>
          <p className="font-extrabold text-gray-900">{row.title}</p>
          <p className="text-xs text-gray-500 font-semibold">{row.titleJa}</p>
        </div>
      ),
    },
    {
      key: 'description',
      label: 'Deskripsi',
      render: (row: Chapter) => (
        <p className="max-w-xs text-xs text-gray-600 line-clamp-1">
          {row.description}
        </p>
      ),
    },
    {
      key: 'orderIndex',
      label: 'Urutan',
    },
    {
      key: 'isPublished',
      label: 'Status',
      render: (row: Chapter) => (
        <Badge variant={row.isPublished ? 'success' : 'neutral'}>
          {row.isPublished ? 'Dipublikasikan' : 'Draft'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DataTable
        title="Daftar Bab Minna no Nihongo"
        data={chapters}
        columns={columns}
        searchKeys={['title', 'titleJa', 'description', 'number']}
        createLabel="Tambah Bab Baru"
        onCreate={handleCreate}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        isLoading={isLoading}
      />

      <ChapterForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={selectedChapter}
        isLoading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Bab Minna no Nihongo"
        message={`Apakah Anda yakin ingin menghapus Bab ${selectedChapter?.number}: "${selectedChapter?.title}"? Semua pelajaran, kosakata, dan soal di dalamnya akan ikut terhapus.`}
        isLoading={actionLoading}
      />
    </div>
  );
}
