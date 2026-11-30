'use client';

import React, { useState, useEffect } from 'react';
import { materialsApi } from '../../../lib/api';
import { StudyCategory, AdminKotobaItem } from '../../../types';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import {
  FolderPlus,
  FolderOpen,
  Plus,
  Edit2,
  Trash2,
  Languages,
  Search,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminKotobaPage() {
  const [categories, setCategories] = useState<StudyCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [kotobaList, setKotobaList] = useState<AdminKotobaItem[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Create File / Category Modal
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [editingCat, setEditingCat] = useState<StudyCategory | null>(null);

  // Create / Edit Kotoba Modal
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminKotobaItem | null>(null);
  const [formCategoryId, setFormCategoryId] = useState<number | ''>('');
  const [japanese, setJapanese] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [exampleJa, setExampleJa] = useState('');
  const [exampleId, setExampleId] = useState('');

  // Delete Modal
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'CATEGORY' | 'ITEM';
    id: number;
    label: string;
  } | null>(null);

  const fetchAll = async (keepSelectedId?: number | null) => {
    try {
      setIsLoading(true);
      const resCats = await materialsApi.getCategories('KOTOBA');
      const cats: StudyCategory[] = resCats.data.data || [];
      setCategories(cats);

      const activeId =
        keepSelectedId !== undefined
          ? keepSelectedId
          : selectedCategoryId && cats.some((c) => c.id === selectedCategoryId)
          ? selectedCategoryId
          : cats[0]?.id ?? null;

      setSelectedCategoryId(activeId);

      const resItems = await materialsApi.getKotoba(activeId || undefined);
      setKotobaList(resItems.data.data || []);
    } catch {
      toast.error('Gagal memuat data Kotoba.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll(null);
  }, []);

  const handleSelectCategory = async (catId: number) => {
    setSelectedCategoryId(catId);
    try {
      const res = await materialsApi.getKotoba(catId);
      setKotobaList(res.data.data || []);
    } catch {
      toast.error('Gagal memuat isi file Kotoba.');
    }
  };

  // Category CRUD
  const openCreateCategory = () => {
    setEditingCat(null);
    setCatName('');
    setCatDesc('');
    setIsCatModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    try {
      setActionLoading(true);
      if (editingCat) {
        await materialsApi.updateCategory(editingCat.id, {
          name: catName,
          description: catDesc,
        });
        toast.success('File / Kategori Kotoba diperbarui!');
        setIsCatModalOpen(false);
        await fetchAll(editingCat.id);
      } else {
        const res = await materialsApi.createCategory({
          name: catName,
          type: 'KOTOBA',
          description: catDesc,
        });
        toast.success('File / Kategori Kotoba baru dibuat!');
        setIsCatModalOpen(false);
        await fetchAll(res.data.data.id);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan kategori.');
    } finally {
      setActionLoading(false);
    }
  };

  // Kotoba CRUD
  const openCreateKotoba = () => {
    setEditingItem(null);
    setFormCategoryId(selectedCategoryId || categories[0]?.id || '');
    setJapanese('');
    setReading('');
    setMeaning('');
    setExampleJa('');
    setExampleId('');
    setIsItemModalOpen(true);
  };

  const openEditKotoba = (item: AdminKotobaItem) => {
    setEditingItem(item);
    setFormCategoryId(item.categoryId);
    setJapanese(item.japanese);
    setReading(item.reading || '');
    setMeaning(item.meaning);
    setExampleJa(item.exampleJa || '');
    setExampleId(item.exampleId || '');
    setIsItemModalOpen(true);
  };

  const handleSaveKotoba = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCategoryId) {
      toast.error('Buat atau pilih File / Kategori terlebih dahulu!');
      return;
    }
    try {
      setActionLoading(true);
      const payload = {
        categoryId: Number(formCategoryId),
        japanese,
        reading,
        meaning,
        exampleJa,
        exampleId,
      };
      if (editingItem) {
        await materialsApi.updateKotoba(editingItem.id, payload);
        toast.success('Kotoba berhasil diperbarui!');
      } else {
        await materialsApi.createKotoba(payload);
        toast.success('Kotoba berhasil ditambahkan!');
      }
      setIsItemModalOpen(false);
      await fetchAll(Number(formCategoryId));
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan Kotoba.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setActionLoading(true);
      if (deleteTarget.kind === 'CATEGORY') {
        await materialsApi.deleteCategory(deleteTarget.id);
        toast.success('File / Kategori Kotoba dihapus.');
        setDeleteTarget(null);
        await fetchAll(null);
      } else {
        await materialsApi.deleteKotoba(deleteTarget.id);
        toast.success('Kotoba berhasil dihapus.');
        setDeleteTarget(null);
        await fetchAll(selectedCategoryId);
      }
    } catch {
      toast.error('Gagal menghapus data.');
    } finally {
      setActionLoading(false);
    }
  };

  const activeCategory = categories.find((c) => c.id === selectedCategoryId) || null;
  const filteredKotoba = kotobaList.filter(
    (k) =>
      !search ||
      k.japanese.toLowerCase().includes(search.toLowerCase()) ||
      (k.reading && k.reading.toLowerCase().includes(search.toLowerCase())) ||
      k.meaning.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Languages className="w-7 h-7 text-emerald-600" />
            <span>Kelola Materi Kotoba (Kosakata)</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Langkah 1: Buat File / Kategori baru (misal: Minna no Nihongo 1). Langkah 2: Masukkan daftar Kotoba ke dalam kategori tersebut.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={openCreateCategory}>
            <FolderPlus className="w-4 h-4 mr-1.5" />
            <span>Create File / Kategori</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={openCreateKotoba}
            disabled={categories.length === 0}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            <span>Tambah Kotoba</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Files / Categories List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3 h-fit">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
              Daftar File / Kategori Kotoba ({categories.length})
            </h2>
            <button
              onClick={openCreateCategory}
              className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Baru</span>
            </button>
          </div>

          {categories.length === 0 ? (
            <div className="text-center py-8 px-3 space-y-3">
              <FolderOpen className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-xs text-gray-500 font-medium">
                Belum ada file kategori Kotoba. Klik <strong>Create File / Kategori</strong> untuk memulai.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {categories.map((cat) => {
                const isActive = cat.id === selectedCategoryId;
                return (
                  <div
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition flex items-center justify-between gap-2 ${
                      isActive
                        ? 'border-emerald-500 bg-emerald-50/70'
                        : 'border-gray-100 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-gray-900 truncate">{cat.name}</p>
                      <p className="text-xs text-gray-500">
                        {cat._count?.kotobaItems || 0} kosakata
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget({ kind: 'CATEGORY', id: cat.id, label: cat.name });
                      }}
                      className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg"
                      title="Hapus Kategori"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Kotoba Items inside Selected Category */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold uppercase text-emerald-600">
                Isi File Kategori:
              </span>
              <h2 className="text-lg font-black text-gray-900">
                {activeCategory ? activeCategory.name : 'Pilih File / Kategori'}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari kotoba..."
                  className="pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold outline-none focus:border-emerald-500"
                />
              </div>
              {activeCategory && (
                <Button variant="primary" size="sm" onClick={openCreateKotoba}>
                  <Plus className="w-4 h-4 mr-1" />
                  <span>Tambah</span>
                </Button>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="py-16 text-center text-sm text-gray-400 font-semibold">
              Memuat kosakata...
            </div>
          ) : !activeCategory ? (
            <div className="py-16 text-center text-sm text-gray-400 font-semibold">
              Silakan buat atau pilih file kategori di sebelah kiri terlebih dahulu.
            </div>
          ) : filteredKotoba.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-sm text-gray-500 font-semibold">
                Belum ada Kotoba di dalam "{activeCategory.name}".
              </p>
              <Button variant="primary" size="sm" onClick={openCreateKotoba}>
                <Plus className="w-4 h-4 mr-1" />
                <span>Masukkan Kotoba Pertama</span>
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredKotoba.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70 px-2 rounded-xl transition"
                >
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl font-black text-gray-900 font-mono">
                        {item.japanese}
                      </span>
                      {item.reading && (
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          {item.reading}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-gray-700">{item.meaning}</p>
                    {item.exampleJa && (
                      <p className="text-xs text-gray-500">
                        Contoh: <span className="font-semibold text-gray-700">{item.exampleJa}</span>
                        {item.exampleId ? ` (${item.exampleId})` : ''}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openEditKotoba(item)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Edit Kotoba"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setDeleteTarget({ kind: 'ITEM', id: item.id, label: item.japanese })
                      }
                      className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Hapus Kotoba"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create / Edit Category Modal */}
      <Modal
        isOpen={isCatModalOpen}
        onClose={() => setIsCatModalOpen(false)}
        title="📁 Create File / Kategori Kotoba Baru"
        maxWidth="md"
      >
        <form onSubmit={handleSaveCategory} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Nama File / Kategori <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Contoh: Minna no Nihongo 1"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Deskripsi (Opsional)
            </label>
            <textarea
              rows={2}
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="Keterangan singkat materi kosakata..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsCatModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={actionLoading}>
              {actionLoading ? 'Menyimpan...' : 'Simpan File Kategori'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Create / Edit Kotoba Modal */}
      <Modal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        title={editingItem ? 'Edit Kotoba' : '📝 Tambah Kotoba ke Kategori'}
        maxWidth="lg"
      >
        <form onSubmit={handleSaveKotoba} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Pilih File / Kategori Kotoba <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={formCategoryId}
              onChange={(e) => setFormCategoryId(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 bg-white"
            >
              <option value="">-- Pilih Kategori --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Kata Bahasa Jepang <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={japanese}
                onChange={(e) => setJapanese(e.target.value)}
                placeholder="Contoh: 学生 / 学校"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-base font-bold outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Furigana / Cara Baca
              </label>
              <input
                type="text"
                value={reading}
                onChange={(e) => setReading(e.target.value)}
                placeholder="Contoh: がくせい / がっこう"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Arti Bahasa Indonesia <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="Contoh: Siswa / Sekolah"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Contoh Kalimat Jepang (Opsional)
              </label>
              <input
                type="text"
                value={exampleJa}
                onChange={(e) => setExampleJa(e.target.value)}
                placeholder="Contoh: わたしは学生です。"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Arti Contoh Kalimat (Opsional)
              </label>
              <input
                type="text"
                value={exampleId}
                onChange={(e) => setExampleId(e.target.value)}
                placeholder="Contoh: Saya adalah siswa."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsItemModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={actionLoading}>
              {actionLoading ? 'Menyimpan...' : editingItem ? 'Perbarui Kotoba' : 'Simpan Kotoba'}
            </Button>
          </div>
        </form>
      </Modal>

      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title={deleteTarget?.kind === 'CATEGORY' ? 'Hapus File Kategori' : 'Hapus Kotoba'}
        message={`Apakah Anda yakin ingin menghapus "${deleteTarget?.label}"?`}
        isLoading={actionLoading}
      />
    </div>
  );
}
