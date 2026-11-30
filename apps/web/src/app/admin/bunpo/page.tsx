'use client';

import React, { useState, useEffect } from 'react';
import { materialsApi } from '../../../lib/api';
import { StudyCategory, AdminBunpoItem } from '../../../types';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import {
  FolderPlus,
  FolderOpen,
  Plus,
  Edit2,
  Trash2,
  FileCode2,
  Search,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminBunpoPage() {
  const [categories, setCategories] = useState<StudyCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [bunpoList, setBunpoList] = useState<AdminBunpoItem[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Create File / Category Modal
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [editingCat, setEditingCat] = useState<StudyCategory | null>(null);

  // Create / Edit Bunpo Modal
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminBunpoItem | null>(null);
  const [formCategoryId, setFormCategoryId] = useState<number | ''>('');
  const [pattern, setPattern] = useState('');
  const [explanation, setExplanation] = useState('');
  const [exampleJa, setExampleJa] = useState('');
  const [exampleReading, setExampleReading] = useState('');
  const [exampleId, setExampleId] = useState('');
  const [particles, setParticles] = useState('');

  // Delete Modal
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'CATEGORY' | 'ITEM';
    id: number;
    label: string;
  } | null>(null);

  const fetchAll = async (keepSelectedId?: number | null) => {
    try {
      setIsLoading(true);
      const resCats = await materialsApi.getCategories('BUNPO');
      const cats: StudyCategory[] = resCats.data.data || [];
      setCategories(cats);

      const activeId =
        keepSelectedId !== undefined
          ? keepSelectedId
          : selectedCategoryId && cats.some((c) => c.id === selectedCategoryId)
          ? selectedCategoryId
          : cats[0]?.id ?? null;

      setSelectedCategoryId(activeId);

      const resItems = await materialsApi.getBunpo(activeId || undefined);
      setBunpoList(resItems.data.data || []);
    } catch {
      toast.error('Gagal memuat data Bunpo.');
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
      const res = await materialsApi.getBunpo(catId);
      setBunpoList(res.data.data || []);
    } catch {
      toast.error('Gagal memuat isi file Bunpo.');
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
        toast.success('File / Kategori Bunpo diperbarui!');
        setIsCatModalOpen(false);
        await fetchAll(editingCat.id);
      } else {
        const res = await materialsApi.createCategory({
          name: catName,
          type: 'BUNPO',
          description: catDesc,
        });
        toast.success('File / Kategori Bunpo baru dibuat!');
        setIsCatModalOpen(false);
        await fetchAll(res.data.data.id);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan kategori.');
    } finally {
      setActionLoading(false);
    }
  };

  // Bunpo CRUD
  const openCreateBunpo = () => {
    setEditingItem(null);
    setFormCategoryId(selectedCategoryId || categories[0]?.id || '');
    setPattern('');
    setExplanation('');
    setExampleJa('');
    setExampleReading('');
    setExampleId('');
    setParticles('');
    setIsItemModalOpen(true);
  };

  const openEditBunpo = (item: AdminBunpoItem) => {
    setEditingItem(item);
    setFormCategoryId(item.categoryId);
    setPattern(item.pattern);
    setExplanation(item.explanation);
    setExampleJa(item.exampleJa);
    setExampleReading(item.exampleReading || '');
    setExampleId(item.exampleId);
    setParticles(item.particles || '');
    setIsItemModalOpen(true);
  };

  const handleSaveBunpo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCategoryId) {
      toast.error('Buat atau pilih File / Kategori terlebih dahulu!');
      return;
    }
    try {
      setActionLoading(true);
      const payload = {
        categoryId: Number(formCategoryId),
        pattern,
        explanation,
        exampleJa,
        exampleReading,
        exampleId,
        particles,
      };
      if (editingItem) {
        await materialsApi.updateBunpo(editingItem.id, payload);
        toast.success('Bunpo berhasil diperbarui!');
      } else {
        await materialsApi.createBunpo(payload);
        toast.success('Bunpo berhasil ditambahkan!');
      }
      setIsItemModalOpen(false);
      await fetchAll(Number(formCategoryId));
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan Bunpo.');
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
        toast.success('File / Kategori Bunpo dihapus.');
        setDeleteTarget(null);
        await fetchAll(null);
      } else {
        await materialsApi.deleteBunpo(deleteTarget.id);
        toast.success('Bunpo berhasil dihapus.');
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
  const filteredBunpo = bunpoList.filter(
    (b) =>
      !search ||
      b.pattern.toLowerCase().includes(search.toLowerCase()) ||
      b.explanation.toLowerCase().includes(search.toLowerCase()) ||
      b.exampleJa.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <FileCode2 className="w-7 h-7 text-sky-600" />
            <span>Kelola Materi Bunpo / Tata Bahasa</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Langkah 1: Buat File / Kategori baru (misal: Minna no Nihongo 1). Langkah 2: Masukkan pola Bunpo, partikel, dan contoh kalimat ke dalam kategori tersebut.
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
            onClick={openCreateBunpo}
            disabled={categories.length === 0}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            <span>Tambah Bunpo</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Files / Categories List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3 h-fit">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
              Daftar File / Kategori Bunpo ({categories.length})
            </h2>
            <button
              onClick={openCreateCategory}
              className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Baru</span>
            </button>
          </div>

          {categories.length === 0 ? (
            <div className="text-center py-8 px-3 space-y-3">
              <FolderOpen className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-xs text-gray-500 font-medium">
                Belum ada file kategori Bunpo. Klik <strong>Create File / Kategori</strong> untuk memulai.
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
                        ? 'border-sky-500 bg-sky-50/70'
                        : 'border-gray-100 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-gray-900 truncate">{cat.name}</p>
                      <p className="text-xs text-gray-500">
                        {cat._count?.bunpoItems || 0} pola bunpo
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

        {/* Right: Bunpo Items inside Selected Category */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold uppercase text-sky-600">
                Isi File Kategori Bunpo:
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
                  placeholder="Cari pola bunpo..."
                  className="pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold outline-none focus:border-sky-500"
                />
              </div>
              {activeCategory && (
                <Button variant="primary" size="sm" onClick={openCreateBunpo}>
                  <Plus className="w-4 h-4 mr-1" />
                  <span>Tambah</span>
                </Button>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="py-16 text-center text-sm text-gray-400 font-semibold">
              Memuat materi bunpo...
            </div>
          ) : !activeCategory ? (
            <div className="py-16 text-center text-sm text-gray-400 font-semibold">
              Silakan buat atau pilih file kategori di sebelah kiri terlebih dahulu.
            </div>
          ) : filteredBunpo.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-sm text-gray-500 font-semibold">
                Belum ada Bunpo di dalam "{activeCategory.name}".
              </p>
              <Button variant="primary" size="sm" onClick={openCreateBunpo}>
                <Plus className="w-4 h-4 mr-1" />
                <span>Masukkan Bunpo Pertama</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredBunpo.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-gray-200 hover:border-sky-300 bg-slate-50/40 flex items-start justify-between gap-4 transition"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-xl bg-sky-100 text-sky-900 font-black text-sm">
                        {item.pattern}
                      </span>
                      {item.particles && (
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
                          Partikel: {item.particles}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 font-medium">{item.explanation}</p>
                    <div className="pt-1 text-xs">
                      <p className="font-bold text-gray-900">{item.exampleJa}</p>
                      {item.exampleReading && (
                        <p className="text-emerald-600 font-semibold">{item.exampleReading}</p>
                      )}
                      <p className="text-gray-500">Artinya: {item.exampleId}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openEditBunpo(item)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Edit Bunpo"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setDeleteTarget({ kind: 'ITEM', id: item.id, label: item.pattern })
                      }
                      className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Hapus Bunpo"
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
        title="📁 Create File / Kategori Bunpo Baru"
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
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500"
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
              placeholder="Keterangan singkat materi bunpo..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500"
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

      {/* Create / Edit Bunpo Modal */}
      <Modal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        title={editingItem ? 'Edit Bunpo' : '📐 Tambah Bunpo ke Kategori'}
        maxWidth="lg"
      >
        <form onSubmit={handleSaveBunpo} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Pilih File / Kategori Bunpo <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={formCategoryId}
              onChange={(e) => setFormCategoryId(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500 bg-white"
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
                Pola Kalimat (Bunpo) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="Contoh: N1 は N2 です"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-bold outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Partikel Kunci (Opsional)
              </label>
              <input
                type="text"
                value={particles}
                onChange={(e) => setParticles(e.target.value)}
                placeholder="Contoh: は, の, か"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Penjelasan Pola <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              required
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Jelaskan fungsi dan cara pakai pola kalimat ini..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Contoh Kalimat Bahasa Jepang <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={exampleJa}
              onChange={(e) => setExampleJa(e.target.value)}
              placeholder="Contoh: わたしは学生です。"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-base font-bold outline-none focus:border-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Cara Baca / Furigana (Opsional)
              </label>
              <input
                type="text"
                value={exampleReading}
                onChange={(e) => setExampleReading(e.target.value)}
                placeholder="Contoh: わたしは がくせいです"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Arti Bahasa Indonesia <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={exampleId}
                onChange={(e) => setExampleId(e.target.value)}
                placeholder="Contoh: Saya adalah siswa."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsItemModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={actionLoading}>
              {actionLoading ? 'Menyimpan...' : editingItem ? 'Perbarui Bunpo' : 'Simpan Bunpo'}
            </Button>
          </div>
        </form>
      </Modal>

      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title={deleteTarget?.kind === 'CATEGORY' ? 'Hapus File Kategori' : 'Hapus Bunpo'}
        message={`Apakah Anda yakin ingin menghapus "${deleteTarget?.label}"?`}
        isLoading={actionLoading}
      />
    </div>
  );
}
