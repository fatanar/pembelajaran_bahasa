import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getLessonTypeLabel(type: string): string {
  const map: Record<string, { label: string; icon: string; color: string }> = {
    VOCABULARY: { label: 'Kosakata (Kotoba)', icon: '📚', color: 'bg-emerald-100 text-emerald-800' },
    GRAMMAR: { label: 'Tata Bahasa (Bunpo)', icon: '📝', color: 'bg-blue-100 text-blue-800' },
    READING: { label: 'Membaca (Dokkai)', icon: '📖', color: 'bg-amber-100 text-amber-800' },
    LISTENING: { label: 'Mendengar (Choukai)', icon: '🎧', color: 'bg-purple-100 text-purple-800' },
    KANJI: { label: 'Huruf Kanji', icon: '漢', color: 'bg-rose-100 text-rose-800' },
    CONVERSATION: { label: 'Percakapan (Kaiwa)', icon: '💬', color: 'bg-teal-100 text-teal-800' },
  };
  return map[type]?.label || type;
}

export function getExerciseTypeLabel(type: string): string {
  const map: Record<string, string> = {
    MULTIPLE_CHOICE: 'Pilihan Ganda',
    FILL_BLANK: 'Isi Titik-Titik',
    TRANSLATION: 'Terjemahan',
    MATCHING: 'Mencocokkan Pasangan',
    TRUE_FALSE: 'Benar / Salah',
  };
  return map[type] || type;
}

export function formatXp(xp: number): string {
  return `${xp} XP`;
}
