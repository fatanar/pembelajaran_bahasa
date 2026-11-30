'use client';

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../../lib/api';
import { GrammarPoint, Chapter } from '../../../types';
import DataTable from '../../../components/admin/DataTable';
import GrammarForm from '../../../components/admin/GrammarForm';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import toast from 'react-hot-toast';

export default function AdminGrammarPage() {
  const [grammarList, setGrammarList] = useState<GrammarPoint[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedGrammar, setSelectedGrammar] = useState<GrammarPoint | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [resGrammar, resChapters] = await Promise.all([
        adminApi.getGrammar(),
        adminApi.getChapters(),
      ]);
      setGrammarList(resGrammar.data.data || []);
      setChapters(resChapters.data.data || []);
    } catch {
      toast.error('Gagal memuat materi tata bahasa.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setSelectedGrammar(null);
    setIsFormOpen(true);
  };

  const handleEdit = (grammar: GrammarPoint) => {
    setSelectedGrammar(grammar);
    setIsFormOpen(true);
  };

  const handleDeletePrompt = (grammar: GrammarPoint) => {
    setSelectedGrammar(grammar);
    setIsDeleteOpen(true);
  };

  const handleSubmitForm = async (formData: any) => {
    try {
      setActionLoading(true);
      if (selectedGrammar) {
        await adminApi.updateGrammar(selectedGrammar.id, formData);
        toast.success('Pola tata bahasa berhasil diperbarui!');
      } else {
        await adminApi.createGrammar(formData);
        toast.success('Tata bahasa baru berhasil ditambahkan!');
      }
      setIsFormOpen(false);
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan tata bahasa.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedGrammar) return;
    try {
      setActionLoading(true);
      await adminApi.deleteGrammar(selectedGrammar.id);
      toast.success('Pola tata bahasa berhasil dihapus.');
      setIsDeleteOpen(false);
      fetchData();
    } catch {
      toast.error('Gagal menghapus tata bahasa.');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      key: 'chapter',
      label: 'Bab',
      render: (row: GrammarPoint) => (
        <span className="font-bold text-gray-800">
          Bab {row.chapter?.number || row.chapterId}
        </span>
      ),
    },
    {
      key: 'pattern',
      label: 'Pola Kalimat (Bunpo)',
      render: (row: GrammarPoint) => (
        <span className="font-black text-blue-700 bg-blue-50 px-3 py-1 rounded-xl border border-blue-200">
          {row.pattern}
        </span>
      ),
    },
    {
      key: 'explanation',
      label: 'Penjelasan',
      render: (row: GrammarPoint) => (
        <p className="max-w-sm text-xs text-gray-700 font-medium line-clamp-2">
          {row.explanation}
        </p>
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
        title="Tata Bahasa (Bunpo) Minna no Nihongo"
        data={grammarList}
        columns={columns}
        searchKeys={['pattern', 'explanation']}
        createLabel="Tambah Bunpo Baru"
        onCreate={handleCreate}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        isLoading={isLoading}
      />

      <GrammarForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
        chapters={chapters}
        initialData={selectedGrammar}
        isLoading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Tata Bahasa"
        message={`Apakah Anda yakin ingin menghapus pola tata bahasa "${selectedGrammar?.pattern}"?`}
        isLoading={actionLoading}
      />
    </div>
  );
}
