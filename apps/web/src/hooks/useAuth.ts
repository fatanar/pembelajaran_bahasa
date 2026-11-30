'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { authApi } from '../lib/api';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setUser, logout, setCredentials, User } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

export function useAuth() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = Cookies.get('token');
      if (!token) {
        setCheckingAuth(false);
        return;
      }

      try {
        const response = await authApi.getMe();
        if (response.data?.data) {
          dispatch(setUser(response.data.data));
        }
      } catch (err) {
        Cookies.remove('token');
        dispatch(logout());
      } finally {
        setCheckingAuth(false);
      }
    };

    fetchUser();
  }, [dispatch]);

  const handleLogin = async (
    data: { email: string; password: string; loginAs?: 'USER' | 'ADMIN' },
    redirectTo?: string
  ) => {
    try {
      const response = await authApi.login(data);
      const { user, token } = response.data.data;
      dispatch(setCredentials({ user, token }));
      toast.success(`Selamat datang kembali, ${user.name}! 🌸`);

      if (user.role === 'ADMIN') {
        router.push(redirectTo && redirectTo.startsWith('/admin') ? redirectTo : '/admin');
      } else if (redirectTo && !redirectTo.startsWith('/admin')) {
        router.push(redirectTo);
      } else {
        router.push('/soal');
      }
      return user;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Gagal masuk. Periksa kembali email dan password.';
      toast.error(msg);
      throw err;
    }
  };

  const handleRegister = async (data: {
    email: string;
    password: string;
    name: string;
  }) => {
    try {
      const response = await authApi.register(data);
      const { user, token } = response.data.data;
      dispatch(setCredentials({ user, token }));
      toast.success('Pendaftaran berhasil! Selamat belajar bahasa Jepang! 🎌');
      router.push('/soal');
      return user;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Gagal mendaftar.';
      toast.error(msg);
      throw err;
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Sampai jumpa lagi! またね！');
    router.push('/login');
  };

  return {
    user,
    isAuthenticated,
    isLoading: checkingAuth || isLoading,
    isAdmin: user?.role === 'ADMIN',
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
}

export default useAuth;
