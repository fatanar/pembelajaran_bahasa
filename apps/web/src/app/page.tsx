'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Languages,
  FileCode2,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/60 via-white to-slate-50 flex flex-col justify-between">
      {/* Header / Navbar Landing Page */}
      <header className="border-b-2 border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white text-2xl font-black shadow-duo-green group-hover:scale-105 transition-transform">
              🇯🇵
            </div>
            <div>
              <span className="text-xl font-black text-[#58cc02] tracking-wider block leading-none">
                NIHONGO NOTE
              </span>
              <span className="text-xs font-bold text-gray-400 tracking-widest block uppercase">
                Minna no Nihongo & Soal AI
              </span>
            </div>
          </Link>

          {/* Login & Register Buttons in Navbar */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-gray-700 hover:border-gray-300 hover:text-gray-900 transition"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-xl bg-[#58cc02] text-white text-sm font-bold shadow-sm hover:bg-[#46a302] transition"
            >
              Daftar Gratis
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-12 sm:py-20 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Text */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Platform Belajar Bahasa Jepang Berbasis AI</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
            Kuasai Kotoba, Bunpo, &{' '}
            <span className="text-[#58cc02] underline decoration-wavy decoration-[#58cc02]/30">
              Latihan Soal Jepang
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-semibold max-w-xl">
            Pelajari materi <strong>Minna no Nihongo</strong> per bab, dengarkan pengucapan kosakata dengan <strong>Audio Suara Jepang</strong>, dan uji pemahaman Anda lewat <strong>Soal AI</strong> mulai dari merangkai kalimat, partikel, hingga soal cerita!
          </p>

          {/* Feature Highlights */}
          <div className="pt-4 flex flex-wrap items-center justify-center md:justify-start gap-5 text-xs font-bold text-gray-500">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#58cc02]" />
              <span>Materi Kotoba & Bunpo Per Bab</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#58cc02]" />
              <span>Soal Merangkai Kalimat & Partikel</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#58cc02]" />
              <span>Soal Cerita Berbasis AI</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#58cc02]" />
              <span>Audio Suara Jepang</span>
            </div>
          </div>
        </div>

        {/* Right Feature Showcase Card */}
        <div className="w-full max-w-md bg-white rounded-3xl border-2 border-gray-200 p-6 sm:p-8 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="text-xs font-black uppercase text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Fitur Utama Website
            </span>
            <span className="text-xs font-bold text-gray-400">Nihongo Belajar</span>
          </div>

          {/* Feature 1: Materi Kotoba */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100">
            <div className="w-10 h-10 rounded-xl bg-[#58cc02] text-white flex items-center justify-center shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-gray-900">Materi & Soal Kotoba</h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Latihan kosakata per bab lengkap dengan kanji, furigana, arti bahasa Indonesia, dan audio pengucapan soal.
              </p>
            </div>
          </div>

          {/* Feature 2: Materi Bunpo */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-sky-50/50 border border-sky-100">
            <div className="w-10 h-10 rounded-xl bg-[#1cb0f6] text-white flex items-center justify-center shrink-0">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-gray-900">Materi & Soal Bunpo (Tata Bahasa)</h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Berlatih menyusun kalimat acak, mengisi partikel yang tepat, dan memahami soal cerita pendek.
              </p>
            </div>
          </div>

          {/* Feature 3: Soal AI Per Bab */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-purple-50/50 border border-purple-100">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-gray-900">Generator Soal AI Per Bab</h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Pilih bab Minna no Nihongo yang ingin dikerjakan dan dapatkan soal interaktif beserta pembahasannya.
              </p>
            </div>
          </div>

          {/* Feature 4: Peta Belajar Minna */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100">
            <div className="w-10 h-10 rounded-xl bg-[#ffc800] text-gray-900 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-gray-900">Kurikulum Minna no Nihongo</h4>
              <p className="text-xs text-gray-600 mt-0.5">
                Pantau progres belajar dan XP Anda di setiap bab secara terstruktur.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-gray-200 bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-500">
          <p>© 2026 Nihongo Note — Platform Pembelajaran Bahasa Jepang.</p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-gray-900 transition">
              Masuk
            </Link>
            <Link href="/register" className="hover:text-gray-900 transition">
              Daftar Akun Baru
            </Link>
            <Link href="/soal" className="text-emerald-600 font-bold hover:underline">
              Mulai Latihan Soal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
