'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { authApi } from '../../../lib/api';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      setIsLoading(true);
      await authApi.forgotPassword(email);
      setIsSubmitted(true);
      toast.success('Tautan reset password berhasil dikirim! Silakan periksa email.');
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        'Gagal mengirim email reset password. Pastikan email terdaftar.';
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
          Lupa Kata Sandi?
        </h2>
        <p className="mt-2 text-sm text-gray-600 font-semibold px-4">
          Masukkan alamat email Anda untuk menerima tautan pemulihan kata sandi.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 shadow-xl border-2 border-gray-200 rounded-3xl sm:px-10">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Alamat Email / Gmail
                </label>
                <div className="relative">
                  <Mail className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@gmail.com"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 transition"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                size="lg"
                disabled={isLoading}
                className="mt-2"
              >
                {isLoading ? 'Mengirim...' : 'Kirim Tautan Reset ke Email'}
              </Button>
            </form>
          ) : (
            <div className="text-center py-2 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-gray-900">Email Telah Dikirim!</h3>
              <p className="text-sm text-gray-600 font-medium">
                Kami telah mengirimkan instruksi dan tautan untuk mengganti kata sandi ke:
              </p>
              <div className="p-3 bg-slate-100 rounded-xl font-bold text-gray-800 text-sm break-all">
                {email}
              </div>
              <p className="text-xs text-gray-400">
                Silakan cek kotak masuk utama atau folder Spam/Junk di Gmail Anda. Tautan berlaku selama 1 jam.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                  }}
                  className="text-xs font-bold text-gray-500 hover:text-gray-700 underline"
                >
                  Kirim ulang ke email lain
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#58cc02] hover:text-[#46a302] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Halaman Login</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
