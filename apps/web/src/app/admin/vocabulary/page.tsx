'use client';

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../../lib/api';
import { Vocabulary, Chapter } from '../../../types';
import DataTable from '../../../components/admin/DataTable';
import VocabularyForm from '../../../components/admin/VocabularyForm';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import toast from 'react-hot-toast';

export default function AdminVocabularyPage() {
  const [vocabulary, setVocabulary] = useState<Vocabulary[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [resVocab, resChapters] = await Promise.all([
        adminApi.getVocabulary(),
        adminApi.getChapters(),
      ]);
      setVocabulary(resVocab.data.data || []);
      setChapters(resChapters.data.data || []);
    } catch {
      toast.error('Gagal memuat kosakata.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setSelectedVocab(null);
    setIsFormOpen(true);
  };

  const handleEdit = (vocab: Vocabulary) => {
    setSelectedVocab(vocab);
    setIsFormOpen(true);
  };

  const handleDeletePrompt = (vocab: Vocabulary) => {
    setSelectedVocab(vocab);
    setIsDeleteOpen(true);
  };

  const handleSubmitForm = async (formData: any) => {
    try {
      setActionLoading(true);
      if (selectedVocab) {
        await adminApi.updateVocabulary(selectedVocab.id, formData);
        toast.success('Kosakata berhasil diperbarui!');
      } else {
        await adminApi.createVocabulary(formData);
        toast.success('Kosakata baru berhasil ditambahkan!');
      }
      setIsFormOpen(false);
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan kosakata.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedVocab) return;
    try {
      setActionLoading(true);
      await adminApi.deleteVocabulary(selectedVocab.id);
      toast.success('Kosakata berhasil dihapus.');
      setIsDeleteOpen(false);
      fetchData();
    } catch {
      toast.error('Gagal menghapus kosakata.');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      key: 'chapter',
      label: 'Bab',
      render: (row: Vocabulary) => (
        <span className="font-bold text-gray-800">
          Bab {row.chapter?.number || row.chapterId}
        </span>
      ),
    },
    {
      key: 'word',
      label: 'Kata (Kanji / Kana)',
      render: (row: Vocabulary) => (
        <div>
          <span className="text-xs font-bold text-emerald-600 block">
            {row.reading}
          </span>
          <span className="text-lg font-black text-gray-900 tracking-wide">
            {row.word}
          </span>
        </div>
      ),
    },
    {
      key: 'meaning',
      label: 'Arti (Bahasa Indonesia)',
      render: (row: Vocabulary) => (
        <span className="font-semibold text-gray-800">{row.meaning}</span>
      ),
    },
    {
      key: 'example',
      label: 'Contoh Kalimat',
      render: (row: Vocabulary) =>
        row.example ? (
          <div className="max-w-xs text-xs">
            <p className="font-bold text-gray-700">{row.example}</p>
            <p className="text-gray-400 italic">{row.exampleMeaning}</p>
          </div>
        ) : (
          <span className="text-gray-300">-</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <DataTable
        title="Daftar Kosakata (Kotoba) Minna no Nihongo"
        data={vocabulary}
        columns={columns}
        searchKeys={['word', 'reading', 'meaning', 'example']}
        createLabel="Tambah Kosakata"
        onCreate={handleCreate}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        isLoading={isLoading}
      />

      <VocabularyForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
        chapters={chapters}
        initialData={selectedVocab}
        isLoading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Kosakata"
        message={`Apakah Anda yakin ingin menghapus kosakata "${selectedVocab?.word}" (${selectedVocab?.reading})?`}
        isLoading={actionLoading}
      />
    </div>
  );
}
