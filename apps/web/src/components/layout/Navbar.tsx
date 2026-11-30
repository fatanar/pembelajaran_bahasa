'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { Flame, Zap, Shield, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white text-xl font-black shadow-duo-green group-hover:scale-105 transition-transform">
            🇯🇵
          </div>
          <div>
            <span className="text-xl font-extrabold text-[#58cc02] tracking-wide block leading-none">
              NIHONGO
            </span>
            <span className="text-xs font-bold text-gray-400 tracking-widest block uppercase">
              Minna no Nihongo
            </span>
          </div>
        </Link>

        {/* Right side items */}
        <div className="flex items-center gap-3 sm:gap-4">
          {isAuthenticated ? (
            <>
              {/* Latihan Soal Link */}
              <Link
                href="/soal"
                className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-amber-50 border-2 border-amber-200 rounded-2xl text-amber-700 font-bold text-xs hover:bg-amber-100 transition"
              >
                <span>🎯 Latihan Soal</span>
              </Link>

              {/* Daily Streak */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 border-2 border-orange-200 rounded-2xl text-orange-600 font-bold text-xs">
                <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
                <span>3 Hari</span>
              </div>

              {/* XP */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border-2 border-amber-200 rounded-2xl text-amber-600 font-bold text-xs">
                <Zap className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>240 XP</span>
              </div>

              {/* Admin badge link */}
              {isAdmin && (
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 border-2 border-purple-200 rounded-2xl text-purple-700 font-bold text-xs hover:bg-purple-100 transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </Link>
              )}

              {/* User menu / Logout */}
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                <span className="text-xs font-bold text-gray-700 hidden sm:inline">
                  {user?.name}
                </span>
                <button
                  onClick={logout}
                  title="Keluar"
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-100 rounded-xl transition"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-xs font-bold bg-[#58cc02] text-white rounded-xl shadow-duo-green hover:bg-[#46a302] transition"
              >
                Mulai Gratis
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
