'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  BookOpen,
  Languages,
  FileCode2,
  CheckSquare,
  Users,
  ArrowLeft,
  Sparkles,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

export const AdminSidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  const [showLegacy, setShowLegacy] = useState(false);

  const mainLinks = [
    { href: '/admin', label: 'Panduan & Ringkasan', icon: LayoutDashboard },
    { href: '/admin/kotoba', label: '1. File Materi Kotoba', icon: Languages },
    { href: '/admin/bunpo', label: '2. File Materi Bunpo', icon: FileCode2 },
    { href: '/admin/soal', label: '3. File Pembuatan Soal', icon: Sparkles },
    { href: '/admin/users', label: 'Kelola Pengguna', icon: Users },
  ];

  const legacyLinks = [
    { href: '/admin/chapters', label: 'Kelola Bab', icon: Layers },
    { href: '/admin/lessons', label: 'Kelola Pelajaran', icon: BookOpen },
    { href: '/admin/vocabulary', label: 'Kosakata (Bab)', icon: Languages },
    { href: '/admin/grammar', label: 'Tata Bahasa (Bab)', icon: FileCode2 },
    { href: '/admin/exercises', label: 'Bank Soal (Bab)', icon: CheckSquare },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col justify-between shrink-0 shadow-xl">
      <div className="space-y-6">
        {/* Brand */}
        <div className="px-3 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⛩️</span>
            <div>
              <h2 className="font-extrabold text-base tracking-wide text-white leading-tight">
                ADMIN PANEL
              </h2>
              <p className="text-xs text-emerald-400 font-semibold">Nihongo Note</p>
            </div>
          </div>
        </div>

        {/* Main Workflow Links */}
        <div>
          <p className="px-3 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
            Alur Utama Admin
          </p>
          <nav className="space-y-1.5">
            {mainLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                pathname === link.href ||
                (link.href !== '/admin' && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl font-bold text-sm transition-all duration-150 ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="truncate">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Collapsible Secondary Curriculum Links */}
        <div className="pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setShowLegacy(!showLegacy)}
            className="w-full flex items-center justify-between px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-slate-300 transition"
          >
            <span>Kurikulum Bab (Opsional)</span>
            {showLegacy ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>

          {showLegacy && (
            <nav className="space-y-1 mt-1">
              {legacyLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition ${
                      isActive
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      {/* Return to learner app */}
      <div className="pt-4 border-t border-slate-800">
        <Link
          href="/notes"
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Masuk ke Mode Belajar User</span>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
