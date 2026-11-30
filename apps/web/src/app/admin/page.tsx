'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { adminApi, materialsApi } from '../../lib/api';
import { AdminStats } from '../../types';
import StatsCard from '../../components/admin/StatsCard';
import {
  Languages,
  FileCode2,
  Users,
  Sparkles,
  ArrowRight,
  FolderPlus,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [kotobaCatCount, setKotobaCatCount] = useState(0);
  const [kotobaItemCount, setKotobaItemCount] = useState(0);
  const [bunpoCatCount, setBunpoCatCount] = useState(0);
  const [bunpoItemCount, setBunpoItemCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const [resAdmin, resKCat, resBCat] = await Promise.all([
          adminApi.getStats(),
          materialsApi.getCategories('KOTOBA'),
          materialsApi.getCategories('BUNPO'),
        ]);
        setStats(resAdmin.data.data);

        const kCats = resKCat.data.data || [];
        const bCats = resBCat.data.data || [];
        setKotobaCatCount(kCats.length);
        setKotobaItemCount(
          kCats.reduce((acc: number, c: any) => acc + (c._count?.kotobaItems || 0), 0)
        );
        setBunpoCatCount(bCats.length);
        setBunpoItemCount(
          bCats.reduce((acc: number, c: any) => acc + (c._count?.bunpoItems || 0), 0)
        );
      } catch (err) {
        console.error('Failed to load admin stats', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-900 leading-tight">
          Panduan & Ringkasan Admin
        </h1>
        <p className="text-sm font-semibold text-gray-500 mt-1">
          Ikuti 3 langkah sederhana di bawah untuk membuat materi Kotoba & Bunpo hingga menjadi soal AI otomatis.
        </p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatsCard
          title="File & Materi Kotoba"
          value={isLoading ? '...' : `${kotobaItemCount} Kata`}
          icon={Languages}
          color="emerald"
          subtitle={`${kotobaCatCount} File / Kategori Kotoba`}
        />
        <StatsCard
          title="File & Materi Bunpo"
          value={isLoading ? '...' : `${bunpoItemCount} Pola`}
          icon={FileCode2}
          color="blue"
          subtitle={`${bunpoCatCount} File / Kategori Bunpo`}
        />
        <StatsCard
          title="Total Pengguna"
          value={isLoading ? '...' : stats?.totalUsers || 0}
          icon={Users}
          color="purple"
          subtitle="User & Admin terdaftar"
        />
      </div>

      {/* Clear 3-Step Visual Guide */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-black text-gray-900">
            Urutan Cara Penggunaan Dashboard Admin
          </h2>
          <p className="text-xs font-semibold text-gray-500 mt-0.5">
            Klik langsung salah satu langkah di bawah untuk mulai mengelola materi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Step 1 */}
          <Link
            href="/admin/kotoba"
            className="group p-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50 hover:border-emerald-400 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black">
                  LANGKAH 1
                </span>
                <FolderPlus className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-base font-black text-gray-900">
                Buat File & Isi Kotoba
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Klik <strong>Create File / Kategori</strong> (misal: <em>Minna no Nihongo 1</em>), lalu klik <strong>Tambah Kotoba</strong> untuk memasukkan kosakata Jepang & artinya.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700 group-hover:translate-x-1 transition-transform">
              <span>Buka Materi Kotoba</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Step 2 */}
          <Link
            href="/admin/bunpo"
            className="group p-5 rounded-2xl border-2 border-sky-200 bg-sky-50/40 hover:bg-sky-50 hover:border-sky-400 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-black">
                  LANGKAH 2
                </span>
                <FileCode2 className="w-5 h-5 text-sky-600" />
              </div>
              <h3 className="text-base font-black text-gray-900">
                Buat File & Isi Bunpo
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Klik <strong>Create File / Kategori</strong> (misal: <em>Minna no Nihongo 1</em>), lalu masukkan pola kalimat, partikel kunci, dan contoh kalimat.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-sky-700 group-hover:translate-x-1 transition-transform">
              <span>Buka Materi Bunpo</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Step 3 */}
          <Link
            href="/admin/soal"
            className="group p-5 rounded-2xl border-2 border-purple-200 bg-purple-50/40 hover:bg-purple-50 hover:border-purple-400 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-black">
                  LANGKAH 3
                </span>
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-base font-black text-gray-900">
                File Pembuatan Soal (Per Bab)
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Buat file soal untuk <strong>Bab 1, Bab 2, dst</strong>, lalu generate soal dengan AI (Merangkai Kalimat, Partikel, Soal Cerita) agar bisa dikerjakan User!
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-purple-700 group-hover:translate-x-1 transition-transform">
              <span>Buka File Pembuatan Soal</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
