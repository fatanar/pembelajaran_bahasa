'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Map, BookA, Shield, Sparkles } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  const { isAdmin } = useAuth();

  const links = [
    { href: '/soal', label: 'Soal Kotoba & Bunpo', icon: Sparkles },
    { href: '/dashboard', label: 'Belajar Minna', icon: BookOpen },
    { href: '/chapters', label: 'Peta Bab', icon: Map },
  ];

  return (
    <aside className="w-64 border-r-2 border-gray-200 min-h-[calc(100vh-64px)] p-4 flex flex-col justify-between bg-white shrink-0">
      <div className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all duration-150 ${
                isActive
                  ? 'bg-emerald-50 text-[#58cc02] border-2 border-emerald-300 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#58cc02]' : 'text-gray-400'}`} />
              <span>{link.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 border-t border-gray-100">
          <p className="px-4 text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2">
            Materi Tambahan
          </p>
          <a
            href="https://drive.google.com/drive/mobile/folders/1YjJM1RZzCx4gUCx5i3tNoLZojtfhKh9S?usp=drive_link&sort=13&direction=a"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2.5 rounded-2xl font-semibold text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
          >
            <BookA className="w-4 h-4 text-blue-500" />
            <span>Referensi Bunpo (Drive) ↗</span>
          </a>
        </div>
      </div>

      {isAdmin && (
        <div className="pt-4 border-t border-gray-200">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs bg-purple-50 text-purple-700 hover:bg-purple-100 border-2 border-purple-200 transition"
          >
            <Shield className="w-5 h-5" />
            <span>Dashboard Admin</span>
          </Link>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
