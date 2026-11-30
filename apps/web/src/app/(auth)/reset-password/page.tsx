'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, CheckCircle2, AlertTriangle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { authApi } from '../../../lib/api';
import toast from 'react-hot-toast';

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setIsVerifying(false);
      setIsValidToken(false);
      setErrorMessage('Token reset kata sandi tidak ditemukan pada tautan.');
      return;
    }

    const checkToken = async () => {
      try {
        setIsVerifying(true);
        const res = await authApi.verifyResetToken(token);
        setIsValidToken(true);
        if (res.data?.data?.email) {
          setUserEmail(res.data.data.email);
        }
      } catch (err: any) {
        setIsValidToken(false);
        const msg =
          err.response?.data?.message ||
          'Tautan reset kata sandi tidak valid atau telah kedaluwarsa (berlaku 1 jam).';
        setErrorMessage(msg);
      } finally {
        setIsVerifying(false);
      }
    };

    checkToken();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    if (password.length < 6) {
      toast.error('Kata sandi minimal harus 6 karakter.');
      return;
    }
    if (!token) return;

    try {
      setIsLoading(true);
      await authApi.resetPassword({ token, password });
      setIsSuccess(true);
      toast.success('Kata sandi berhasil diperbarui! Silakan masuk.');
    } catch (err: any) {
      const msg =
        err.response?.data?.message || 'Gagal mengatur ulang kata sandi. Silakan coba lagi.';
      toast.error(msg);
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
          Ganti Kata Sandi Baru
        </h2>
        <p className="mt-2 text-sm text-gray-600 font-semibold px-4">
          Buat kata sandi baru yang aman untuk akun Nihongo Note Anda.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 shadow-xl border-2 border-gray-200 rounded-3xl sm:px-10">
          {isVerifying ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-[#58cc02] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm font-bold text-gray-600">Memverifikasi tautan keamanan...</p>
            </div>
          ) : isSuccess ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-gray-900">Kata Sandi Diperbarui!</h3>
              <p className="text-sm text-gray-600 font-medium">
                Kata sandi Anda telah berhasil diganti. Sekarang Anda dapat masuk dengan kata sandi yang baru.
              </p>
              <div className="pt-4">
                <Link href="/login">
                  <Button variant="primary" fullWidth size="lg" className="flex items-center justify-center gap-2">
                    <span>Masuk ke Akun</span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          ) : !isValidToken ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-gray-900">Tautan Kedaluwarsa / Tidak Valid</h3>
              <p className="text-sm text-gray-600 font-medium">
                {errorMessage || 'Tautan pemulihan ini sudah tidak berlaku atau salah.'}
              </p>
              <div className="pt-2">
                <Link href="/forgot-password">
                  <Button variant="primary" fullWidth size="lg">
                    Minta Tautan Baru
                  </Button>
                </Link>
              </div>
              <div className="pt-2">
                <Link href="/login" className="text-xs font-bold text-gray-500 hover:underline">
                  Kembali ke Halaman Login
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {userEmail && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-gray-600">
                  Mengubah kata sandi untuk akun: <span className="font-bold text-gray-900">{userEmail}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Kata Sandi Baru
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full pl-11 pr-11 py-3 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Konfirmasi Kata Sandi Baru
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi kata sandi baru"
                    className={`w-full pl-11 pr-4 py-3 rounded-2xl border-2 text-sm font-semibold outline-none transition ${
                      confirmPassword && confirmPassword !== password
                        ? 'border-red-400 focus:border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {confirmPassword && confirmPassword !== password && (
                  <p className="mt-1 text-xs text-red-500 font-medium">Kata sandi tidak cocok</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                size="lg"
                disabled={isLoading || password !== confirmPassword}
                className="mt-2"
              >
                {isLoading ? 'Menyimpan...' : 'Perbarui Kata Sandi'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#58cc02] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
