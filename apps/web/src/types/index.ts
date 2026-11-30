export type Role = 'USER' | 'ADMIN';

export interface User {
  id: number;
  email: string;
  name: string;
  role: Role;
  createdAt?: string;
  _count?: {
    progress?: number;
    lessonHistory?: number;
  };
}

export interface Chapter {
  id: number;
  number: number;
  title: string;
  titleJa: string;
  description: string;
  imageUrl?: string;
  orderIndex: number;
  isPublished: boolean;
  lessons?: Lesson[];
  vocabulary?: Vocabulary[];
  grammar?: GrammarPoint[];
  _count?: {
    lessons: number;
    vocabulary: number;
    grammar?: number;
  };
}

export type LessonType =
  | 'VOCABULARY'
  | 'GRAMMAR'
  | 'READING'
  | 'LISTENING'
  | 'KANJI'
  | 'CONVERSATION';

export interface Lesson {
  id: number;
  chapterId: number;
  title: string;
  type: LessonType;
  orderIndex: number;
  content: string;
  xpReward: number;
  isPublished: boolean;
  exercises?: Exercise[];
  chapter?: {
    id: number;
    number: number;
    title: string;
    titleJa?: string;
  };
  _count?: {
    exercises: number;
  };
}

export type ExerciseType =
  | 'MULTIPLE_CHOICE'
  | 'FILL_BLANK'
  | 'TRANSLATION'
  | 'MATCHING'
  | 'TRUE_FALSE';

export interface Exercise {
  id: number;
  lessonId: number;
  type: ExerciseType;
  question: string;
  questionJa?: string;
  options: string[] | string;
  correctAnswer: string;
  explanation?: string;
  orderIndex: number;
  lesson?: {
    id: number;
    title: string;
    chapter?: {
      id: number;
      number: number;
      title: string;
    };
  };
}

export interface Vocabulary {
  id: number;
  chapterId: number;
  word: string;
  reading: string;
  meaning: string;
  example?: string;
  exampleMeaning?: string;
  imageUrl?: string;
  audioUrl?: string;
  chapter?: {
    id: number;
    number: number;
    title: string;
  };
}

export interface GrammarExample {
  japanese: string;
  romaji?: string;
  indonesian: string;
}

export interface GrammarPoint {
  id: number;
  chapterId: number;
  pattern: string;
  explanation: string;
  examples: GrammarExample[] | string;
  orderIndex: number;
  chapter?: {
    id: number;
    number: number;
    title: string;
    titleJa?: string;
  };
}

export interface UserProgress {
  id: number;
  userId: number;
  chapterId: number;
  isCompleted: boolean;
  xpEarned: number;
  percentage: number;
  chapter: {
    id: number;
    number: number;
    title: string;
    titleJa?: string;
    description?: string;
  };
}

export interface LessonHistory {
  id: number;
  userId: number;
  lessonId: number;
  score: number;
  maxScore: number;
  isCompleted: boolean;
  completedAt?: string;
  lesson?: {
    id: number;
    title: string;
    chapterId: number;
    xpReward: number;
  };
}

export interface AdminStats {
  totalUsers: number;
  totalChapters: number;
  totalLessons: number;
  totalVocabulary: number;
  totalGrammar: number;
  totalExercises: number;
  recentUsers: User[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data: T;
  meta?: any;
}

export type NoteType = 'ANKI' | 'NOTE';

export interface Category {
  id: number;
  userId: number;
  name: string;
  color?: string;
  icon?: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    notes: number;
  };
}

export interface JapaneseNote {
  id: number;
  userId: number;
  categoryId?: number | null;
  category?: Category | null;
  type: NoteType;
  title?: string | null;
  japanese: string;
  reading?: string | null;
  indonesian: string;
  notes?: string | null;
  imageUrl?: string | null;
  tags?: string | null;
  reviewCount: number;
  difficulty: number;
  lastReviewedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNotePayload {
  type?: NoteType;
  title?: string;
  japanese: string;
  reading?: string;
  indonesian: string;
  notes?: string;
  imageUrl?: string;
  categoryId?: number;
  categoryName?: string;
  tags?: string;
}

export interface PracticeCard {
  id: number;
  japanese: string;
  reading?: string | null;
  indonesian: string;
  notes?: string | null;
  imageUrl?: string | null;
  category: string;
  reviewCount: number;
  options: string[];
}

export interface PracticeStats {
  totalAnki: number;
  totalNotes: number;
  totalSessions: number;
  recentLogs: Array<{
    id: number;
    category?: string | null;
    mode: string;
    score: number;
    total: number;
    createdAt: string;
  }>;
  categoriesCount: Array<{
    id: number;
    name: string;
    color: string;
    count: number;
  }>;
}

export type MaterialType = 'KOTOBA' | 'BUNPO';

export interface StudyCategory {
  id: number;
  name: string;
  type: MaterialType;
  description?: string | null;
  createdAt: string;
  _count?: {
    kotobaItems: number;
    bunpoItems: number;
  };
}

export interface AdminKotobaItem {
  id: number;
  categoryId: number;
  category?: { id: number; name: string; type: MaterialType };
  japanese: string;
  reading?: string | null;
  meaning: string;
  exampleJa?: string | null;
  exampleId?: string | null;
  createdAt: string;
}

export interface AdminBunpoItem {
  id: number;
  categoryId: number;
  category?: { id: number; name: string; type: MaterialType };
  pattern: string;
  explanation: string;
  exampleJa: string;
  exampleReading?: string | null;
  exampleId: string;
  particles?: string | null;
  createdAt: string;
}

export type SoalType =
  | 'KOTOBA_CHOICE'
  | 'MERANGKAI_KALIMAT'
  | 'MENGISI_PARTIKEL'
  | 'SOAL_CERITA';

export interface GeneratedSoal {
  id: string;
  dbId?: number;
  type: SoalType;
  question: string;
  passage?: string;
  passageTranslation?: string;
  sentenceTemplate?: string;
  tiles?: string[];
  options?: string[];
  correctAnswer: string;
  reading?: string;
  explanation: string;
}

export interface AdminSoalFile {
  id: number;
  title: string;
  babNumber: number;
  type: MaterialType;
  sourceCatId?: number | null;
  description?: string | null;
  createdAt: string;
  _count?: {
    questions: number;
  };
  questions?: GeneratedSoal[];
}
