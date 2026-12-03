'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { Shield, LogOut, Menu } from 'lucide-react';

export const Navbar = ({ onOpenMobileMenu }: { onOpenMobileMenu?: () => void }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const logoHref = isAuthenticated ? (isAdmin ? '/admin' : '/soal') : '/';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-gray-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isAuthenticated && onOpenMobileMenu && (
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Buka Menu"
              className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 active:scale-95 transition shrink-0"
            >
              <Menu className="w-6 h-6" />
            </button>
          )}

          {/* Logo */}
          <Link href={logoHref} className="flex items-center gap-2 group min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white text-lg sm:text-xl font-black shadow-duo-green group-hover:scale-105 transition-transform shrink-0">
              🇯🇵
            </div>
            <div className="min-w-0">
              <span className="text-lg sm:text-xl font-extrabold text-[#58cc02] tracking-wide block leading-none truncate">
                NIHONGO
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-400 tracking-widest block uppercase truncate">
                Minna no Nihongo
              </span>
            </div>
          </Link>
        </div>

        {/* Right side items */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {isAuthenticated ? (
            <>
              {/* Latihan Soal Link */}
              <Link
                href="/soal"
                className="hidden sm:flex items-center gap-1 px-3 py-1.5 bg-amber-50 border-2 border-amber-200 rounded-2xl text-amber-700 font-bold text-xs hover:bg-amber-100 transition"
              >
                <span>🎯 Latihan Soal</span>
              </Link>

              {/* Admin badge link */}
              {isAdmin && (
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-purple-50 border-2 border-purple-200 rounded-2xl text-purple-700 font-bold text-xs hover:bg-purple-100 transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              )}

              {/* User menu / Logout */}
              <div className="flex items-center gap-1.5 sm:gap-2 pl-2 border-l border-gray-200">
                <span className="text-xs font-bold text-gray-700 max-w-[90px] sm:max-w-none truncate">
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
                className="px-3 sm:px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-100 rounded-xl transition"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="px-3 sm:px-4 py-2 text-xs font-bold bg-[#58cc02] text-white rounded-xl shadow-duo-green hover:bg-[#46a302] transition"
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
