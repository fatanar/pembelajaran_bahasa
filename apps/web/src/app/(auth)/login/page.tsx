'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';
import Button from '../../../components/ui/Button';
import { Mail, Lock, User, ShieldCheck } from 'lucide-react';

function LoginContent() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || undefined;
  const { login } = useAuth();

  const [loginAs, setLoginAs] = useState<'USER' | 'ADMIN'>('USER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await login({ email, password, loginAs }, redirect);
    } catch {
      // Error handled by hook toast
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
          <div className="w-12 h-12 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white text-2xl font-black shadow-duo-green group-hover:scale-105 transition-transform">
            🇯🇵
          </div>
        </Link>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">
          Selamat Datang Kembali!
        </h2>
        <p className="mt-2 text-sm text-gray-600 font-semibold">
          {loginAs === 'ADMIN'
            ? 'Masuk ke Dashboard Admin untuk mengelola Kotoba & Bunpo'
            : 'Lanjutkan perjalanan belajar bahasa Jepangmu 🌸'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 shadow-xl border-2 border-gray-200 rounded-3xl sm:px-10">
          {/* 2 Login Mode Tabs: User vs Admin */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => setLoginAs('USER')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                loginAs === 'USER'
                  ? 'bg-white text-[#58cc02] shadow-sm border border-emerald-200'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Login User</span>
            </button>
            <button
              type="button"
              onClick={() => setLoginAs('ADMIN')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                loginAs === 'ADMIN'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Login Admin</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={loginAs === 'ADMIN' ? 'admin@email.com' : 'nama@email.com'}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold uppercase text-gray-700">
                  Kata Sandi
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-bold text-[#58cc02] hover:text-[#46a302] hover:underline transition"
                >
                  Lupa Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant={loginAs === 'ADMIN' ? 'secondary' : 'primary'}
              fullWidth
              size="lg"
              disabled={isLoading}
              className="mt-2"
            >
              {isLoading
                ? 'Memproses...'
                : loginAs === 'ADMIN'
                ? 'Masuk sebagai Admin'
                : 'Masuk sebagai User'}
            </Button>
          </form>

          {loginAs === 'USER' ? (
            <div className="mt-6 text-center">
              <p className="text-sm font-semibold text-gray-500">
                Belum punya akun?{' '}
                <Link
                  href="/register"
                  className="text-[#58cc02] font-black hover:underline"
                >
                  Daftar sekarang
                </Link>
              </p>
            </div>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-xs font-semibold text-gray-400">
                Akun Admin hanya dapat dibuat melalui sistem / database.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#58cc02] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
