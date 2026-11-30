'use client';

import React, { useState, useEffect } from 'react';
import { materialsApi, soalFilesApi } from '../../../lib/api';
import { AdminSoalFile, GeneratedSoal, SoalType, StudyCategory } from '../../../types';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import {
  FolderPlus,
  FolderOpen,
  Sparkles,
  Trash2,
  Languages,
  FileCode2,
  Plus,
} from 'lucide-react';
import toast from 'react-hot-toast';

const BUNPO_TYPE_OPTIONS: Array<{ id: SoalType; label: string }> = [
  { id: 'MERANGKAI_KALIMAT', label: 'Merangkai Kalimat' },
  { id: 'MENGISI_PARTIKEL', label: 'Mengisi Partikel' },
  { id: 'SOAL_CERITA', label: 'Soal Cerita' },
];

export default function AdminSoalPage() {
  const [activeTab, setActiveTab] = useState<'KOTOBA' | 'BUNPO'>('BUNPO');
  const [soalFiles, setSoalFiles] = useState<AdminSoalFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<AdminSoalFile | null>(null);
  const [materialCategories, setMaterialCategories] = useState<StudyCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Create File Modal
  const [isFileModalOpen, setIsFileModalOpen] = useState(false);
  const [babNumber, setBabNumber] = useState<number>(1);
  const [title, setTitle] = useState('');
  const [sourceCatId, setSourceCatId] = useState<number | ''>('');
  const [description, setDescription] = useState('');

  // Generate AI Modal
  const [isGenModalOpen, setIsGenModalOpen] = useState(false);
  const [genSourceCatId, setGenSourceCatId] = useState<number | ''>('');
  const [genTypes, setGenTypes] = useState<SoalType[]>([
    'MERANGKAI_KALIMAT',
    'MENGISI_PARTIKEL',
    'SOAL_CERITA',
  ]);
  const [genCount, setGenCount] = useState<number>(6);

  // Delete Modal
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'FILE' | 'ITEM';
    id: number;
    label: string;
  } | null>(null);

  const fetchAll = async (tab: 'KOTOBA' | 'BUNPO', keepFileId?: number | null) => {
    try {
      setIsLoading(true);
      const [resFiles, resMats] = await Promise.all([
        soalFilesApi.getAll({ type: tab }),
        materialsApi.getCategories(tab),
      ]);
      const files: AdminSoalFile[] = resFiles.data.data || [];
      setSoalFiles(files);
      setMaterialCategories(resMats.data.data || []);

      const targetId =
        keepFileId !== undefined
          ? keepFileId
          : selectedFile && files.some((f) => f.id === selectedFile.id)
          ? selectedFile.id
          : files[0]?.id ?? null;

      if (targetId) {
        const resDetail = await soalFilesApi.getOne(targetId);
        setSelectedFile(resDetail.data.data);
      } else {
        setSelectedFile(null);
      }
    } catch {
      toast.error('Gagal memuat data File Soal.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll(activeTab, null);
  }, [activeTab]);

  const handleSelectFile = async (fileId: number) => {
    try {
      const res = await soalFilesApi.getOne(fileId);
      setSelectedFile(res.data.data);
    } catch {
      toast.error('Gagal memuat isi File Soal.');
    }
  };

  const openCreateFileModal = () => {
    const nextBab = soalFiles.length > 0 ? Math.max(...soalFiles.map((f) => f.babNumber)) + 1 : 1;
    setBabNumber(nextBab);
    setTitle(`Latihan Bab ${nextBab}`);
    setSourceCatId(materialCategories[0]?.id || '');
    setDescription('');
    setIsFileModalOpen(true);
  };

  const handleCreateFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !babNumber) return;
    try {
      setActionLoading(true);
      const res = await soalFilesApi.createFile({
        title: title.trim(),
        babNumber: Number(babNumber),
        type: activeTab,
        sourceCatId: sourceCatId ? Number(sourceCatId) : null,
        description,
      });
      toast.success(`File Soal Bab ${babNumber} berhasil dibuat!`);
      setIsFileModalOpen(false);
      await fetchAll(activeTab, res.data.data.id);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal membuat File Soal.');
    } finally {
      setActionLoading(false);
    }
  };

  const selectedGenCategory = materialCategories.find(
    (c) => c.id === Number(genSourceCatId)
  );
  const selectedItemCount =
    activeTab === 'KOTOBA'
      ? selectedGenCategory?._count?.kotobaItems || 0
      : selectedGenCategory?._count?.bunpoItems || 0;
  const maxSoalCount = Math.max(
    activeTab === 'KOTOBA' ? selectedItemCount : selectedItemCount * genTypes.length,
    1
  );

  useEffect(() => {
    setGenCount((prev) => {
      if (prev > maxSoalCount) return maxSoalCount;
      if (prev < 1) return 1;
      return prev;
    });
  }, [maxSoalCount]);

  const openGenerateModal = () => {
    if (!selectedFile) return;
    const defaultCatId = selectedFile.sourceCatId || materialCategories[0]?.id || '';
    setGenSourceCatId(defaultCatId);
    const cat = materialCategories.find((c) => c.id === Number(defaultCatId));
    const countItems =
      activeTab === 'KOTOBA'
        ? cat?._count?.kotobaItems || 0
        : cat?._count?.bunpoItems || 0;
    const initialMax = Math.max(
      activeTab === 'KOTOBA' ? countItems : countItems * genTypes.length,
      1
    );
    setGenCount(initialMax);
    setIsGenModalOpen(true);
  };

  const handleToggleGenType = (type: SoalType) => {
    if (genTypes.includes(type)) {
      if (genTypes.length === 1) return;
      setGenTypes(genTypes.filter((t) => t !== type));
    } else {
      setGenTypes([...genTypes, type]);
    }
  };

  const handleGenerateAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !genSourceCatId) {
      toast.error('Pilih File Materi sumber terlebih dahulu!');
      return;
    }
    try {
      setActionLoading(true);
      const res = await soalFilesApi.generateIntoFile(selectedFile.id, {
        sourceCatId: Number(genSourceCatId),
        questionTypes: activeTab === 'BUNPO' ? genTypes : undefined,
        count: genCount,
      });
      toast.success(
        `${res.data.data.savedCount} soal AI berhasil dibuat & disimpan ke Bab ${selectedFile.babNumber}!`
      );
      setIsGenModalOpen(false);
      await fetchAll(activeTab, selectedFile.id);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal membuat soal dengan AI.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setActionLoading(true);
      if (deleteTarget.kind === 'FILE') {
        await soalFilesApi.deleteFile(deleteTarget.id);
        toast.success('File Soal dihapus.');
        setDeleteTarget(null);
        await fetchAll(activeTab, null);
      } else {
        await soalFilesApi.deleteItem(deleteTarget.id);
        toast.success('Soal berhasil dihapus.');
        setDeleteTarget(null);
        await fetchAll(activeTab, selectedFile?.id || null);
      }
    } catch {
      toast.error('Gagal menghapus data.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-purple-600" />
            <span>File Pembuatan Soal (Per Bab)</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Buat File Soal untuk setiap Bab (Bab 1, Bab 2, dst), lalu isi otomatis dengan AI dari File Materi Kotoba / Bunpo.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={openCreateFileModal}>
          <FolderPlus className="w-4 h-4 mr-1.5" />
          <span>Create File Soal (Bab Baru)</span>
        </Button>
      </div>

      {/* Separated Tabs: Soal Kotoba vs Soal Bunpo */}
      <div className="inline-flex p-1.5 bg-white rounded-2xl border border-gray-200 shadow-sm gap-1">
        <button
          type="button"
          onClick={() => setActiveTab('KOTOBA')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition ${
            activeTab === 'KOTOBA'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Languages className="w-4 h-4" />
          <span>File Soal Kotoba</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('BUNPO')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition ${
            activeTab === 'BUNPO'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <FileCode2 className="w-4 h-4" />
          <span>File Soal Bunpo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Soal Files per Bab */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3 h-fit">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
              Daftar File Soal {activeTab} ({soalFiles.length})
            </h2>
            <button
              onClick={openCreateFileModal}
              className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Baru</span>
            </button>
          </div>

          {soalFiles.length === 0 ? (
            <div className="text-center py-8 px-3 space-y-2">
              <FolderOpen className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-xs text-gray-500 font-medium">
                Belum ada File Soal {activeTab}. Klik <strong>Create File Soal (Bab Baru)</strong> untuk memulai.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {soalFiles.map((file) => {
                const active = selectedFile?.id === file.id;
                return (
                  <div
                    key={file.id}
                    onClick={() => handleSelectFile(file.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition flex items-center justify-between gap-2 ${
                      active
                        ? 'border-purple-500 bg-purple-50/60'
                        : 'border-gray-100 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                        Bab {file.babNumber}
                      </span>
                      <p className="font-bold text-sm text-gray-900 truncate mt-1">
                        {file.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {file._count?.questions || 0} soal tersimpan
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget({
                          kind: 'FILE',
                          id: file.id,
                          label: `Bab ${file.babNumber} - ${file.title}`,
                        });
                      }}
                      className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg"
                      title="Hapus File Soal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Saved Questions inside Selected Soal File */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold uppercase text-purple-600">
                Isi File Soal {activeTab}:
              </span>
              <h2 className="text-lg font-black text-gray-900">
                {selectedFile
                  ? `Bab ${selectedFile.babNumber} — ${selectedFile.title}`
                  : 'Pilih File Soal di sebelah kiri'}
              </h2>
            </div>

            {selectedFile && (
              <Button variant="primary" size="sm" onClick={openGenerateModal}>
                <Sparkles className="w-4 h-4 mr-1.5" />
                <span>Generate Soal dengan AI</span>
              </Button>
            )}
          </div>

          {isLoading ? (
            <div className="py-16 text-center text-sm text-gray-400 font-semibold">
              Memuat soal...
            </div>
          ) : !selectedFile ? (
            <div className="py-16 text-center text-sm text-gray-400 font-semibold">
              Silakan buat atau pilih File Soal di sebelah kiri.
            </div>
          ) : !selectedFile.questions || selectedFile.questions.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-sm text-gray-500 font-semibold">
                File soal Bab {selectedFile.babNumber} masih kosong.
              </p>
              <Button variant="primary" size="sm" onClick={openGenerateModal}>
                <Sparkles className="w-4 h-4 mr-1.5" />
                <span>Buat Soal Otomatis dengan AI ✨</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {selectedFile.questions.map((q: GeneratedSoal, idx: number) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl border border-gray-200 bg-slate-50/50 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-gray-400">#{idx + 1}</span>
                      <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-lg bg-purple-100 text-purple-800">
                        {q.type.replace('_', ' ')}
                      </span>
                    </div>
                    {q.passage && (
                      <p className="text-xs bg-amber-50 border border-amber-200 p-2 rounded-lg font-semibold text-gray-800">
                        Cerita: {q.passage}
                      </p>
                    )}
                    {q.sentenceTemplate && (
                      <p className="text-sm font-black text-gray-900 font-mono">
                        {q.sentenceTemplate}
                      </p>
                    )}
                    <p className="text-sm font-bold text-gray-900">{q.question}</p>
                    <p className="text-xs font-bold text-emerald-700">
                      Jawaban Benar: {q.correctAnswer}
                    </p>
                    <p className="text-xs text-gray-500">{q.explanation}</p>
                  </div>

                  {q.dbId && (
                    <button
                      onClick={() =>
                        setDeleteTarget({
                          kind: 'ITEM',
                          id: q.dbId!,
                          label: `Soal #${idx + 1}`,
                        })
                      }
                      className="p-2 text-gray-400 hover:text-rose-600 rounded-lg shrink-0"
                      title="Hapus Soal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create File Soal Modal */}
      <Modal
        isOpen={isFileModalOpen}
        onClose={() => setIsFileModalOpen(false)}
        title={`📁 Create File Soal ${activeTab} Baru`}
        maxWidth="md"
      >
        <form onSubmit={handleCreateFile} className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Bab Ke- <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                min={1}
                required
                value={babNumber}
                onChange={(e) => setBabNumber(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-black outline-none focus:border-purple-500"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Judul File Soal <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Latihan Bab 1"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Hubungkan dengan File Materi {activeTab}
            </label>
            <select
              value={sourceCatId}
              onChange={(e) => setSourceCatId(e.target.value ? Number(e.target.value) : '')}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-purple-500 bg-white"
            >
              <option value="">-- Pilih File Materi Sumber --</option>
              {materialCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Deskripsi (Opsional)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Keterangan singkat paket soal..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsFileModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={actionLoading}>
              {actionLoading ? 'Menyimpan...' : 'Buat File Soal'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Generate AI Modal */}
      <Modal
        isOpen={isGenModalOpen}
        onClose={() => setIsGenModalOpen(false)}
        title={`✨ Generate Soal AI untuk Bab ${selectedFile?.babNumber}`}
        maxWidth="md"
      >
        <form onSubmit={handleGenerateAI} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Ambil Materi dari File {activeTab} <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={genSourceCatId}
              onChange={(e) => setGenSourceCatId(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-purple-500 bg-white"
            >
              <option value="">-- Pilih File Materi --</option>
              {materialCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {activeTab === 'BUNPO' && (
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                Jenis Soal yang Dibuat AI
              </label>
              <div className="flex flex-wrap gap-2">
                {BUNPO_TYPE_OPTIONS.map((opt) => {
                  const active = genTypes.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleGenType(opt.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition ${
                        active
                          ? 'border-purple-500 bg-purple-50 text-purple-800'
                          : 'border-gray-200 text-gray-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              Jumlah Soal (Maks. {maxSoalCount} Soal)
            </label>
            <input
              type="number"
              min={1}
              max={maxSoalCount}
              required
              value={genCount}
              onChange={(e) => {
                const val = Number(e.target.value);
                setGenCount(Number.isNaN(val) ? 1 : Math.min(Math.max(val, 1), maxSoalCount));
              }}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm font-black outline-none focus:border-purple-500 bg-white"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-gray-500">
                {activeTab === 'KOTOBA'
                  ? `Disesuaikan dengan ${selectedItemCount} materi Kotoba.`
                  : `${selectedItemCount} materi Bunpo × ${genTypes.length} jenis soal = maks ${maxSoalCount} soal.`}
              </p>
              <div className="flex gap-1.5">
                {Array.from(
                  new Set([
                    Math.min(5, maxSoalCount),
                    Math.max(1, Math.ceil(maxSoalCount / 2)),
                    maxSoalCount,
                  ])
                ).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGenCount(preset)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                      genCount === preset
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {preset === maxSoalCount ? `Semua (${preset})` : `${preset}`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsGenModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={actionLoading}>
              <Sparkles className="w-4 h-4 mr-1.5" />
              <span>{actionLoading ? 'AI Membuat Soal...' : 'Generate & Simpan'}</span>
            </Button>
          </div>
        </form>
      </Modal>

      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title={deleteTarget?.kind === 'FILE' ? 'Hapus File Soal' : 'Hapus Soal'}
        message={`Apakah Anda yakin ingin menghapus "${deleteTarget?.label}"?`}
        isLoading={actionLoading}
      />
    </div>
  );
}
