import type { Metadata } from 'next';
import './globals.css';
import ReduxProvider from '../providers/ReduxProvider';
import ToastProvider from '../providers/ToastProvider';

export const metadata: Metadata = {
  title: 'Nihongo Note - Belajar Bahasa Jepang & Latihan Soal AI',
  description:
    'Platform belajar bahasa Jepang Minna no Nihongo dengan materi Kotoba, Bunpo, dan latihan soal interaktif berbasis AI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-gray-50 text-gray-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
        <ReduxProvider>
          <ToastProvider />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
