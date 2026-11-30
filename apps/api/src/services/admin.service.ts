import prisma from '../prisma';

export class AdminService {
  // === STATS ===
  static async getDashboardStats() {
    const [totalUsers, totalChapters, totalLessons, totalVocabulary, totalGrammar, totalExercises] =
      await Promise.all([
        prisma.user.count(),
        prisma.chapter.count(),
        prisma.lesson.count(),
        prisma.vocabulary.count(),
        prisma.grammarPoint.count(),
        prisma.exercise.count(),
      ]);

    const recentUsers = await prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });

    return {
      totalUsers,
      totalChapters,
      totalLessons,
      totalVocabulary,
      totalGrammar,
      totalExercises,
      recentUsers,
    };
  }

  // === CHAPTER CRUD ===
  static async getChapters() {
    return prisma.chapter.findMany({
      orderBy: { orderIndex: 'asc' },
      include: {
        _count: {
          select: { lessons: true, vocabulary: true, grammar: true },
        },
      },
    });
  }

  static async getChapterById(id: number) {
    return prisma.chapter.findUnique({
      where: { id },
      include: {
        lessons: true,
        vocabulary: true,
        grammar: true,
      },
    });
  }

  static async createChapter(data: {
    number: number;
    title: string;
    titleJa: string;
    description: string;
    imageUrl?: string;
    orderIndex?: number;
    isPublished?: boolean;
  }) {
    return prisma.chapter.create({
      data: {
        number: Number(data.number),
        title: data.title,
        titleJa: data.titleJa,
        description: data.description,
        imageUrl: data.imageUrl,
        orderIndex: data.orderIndex !== undefined ? Number(data.orderIndex) : Number(data.number),
        isPublished: Boolean(data.isPublished),
      },
    });
  }

  static async updateChapter(
    id: number,
    data: Partial<{
      number: number;
      title: string;
      titleJa: string;
      description: string;
      imageUrl?: string;
      orderIndex: number;
      isPublished: boolean;
    }>
  ) {
    return prisma.chapter.update({
      where: { id },
      data: {
        ...(data.number !== undefined && { number: Number(data.number) }),
        ...(data.title !== undefined && { title: data.title }),
        ...(data.titleJa !== undefined && { titleJa: data.titleJa }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl }),
        ...(data.orderIndex !== undefined && { orderIndex: Number(data.orderIndex) }),
        ...(data.isPublished !== undefined && { isPublished: Boolean(data.isPublished) }),
      },
    });
  }

  static async deleteChapter(id: number) {
    // Delete cascade dependencies if needed
    await prisma.exercise.deleteMany({ where: { lesson: { chapterId: id } } });
    await prisma.lessonHistory.deleteMany({ where: { lesson: { chapterId: id } } });
    await prisma.lesson.deleteMany({ where: { chapterId: id } });
    await prisma.vocabulary.deleteMany({ where: { chapterId: id } });
    await prisma.grammarPoint.deleteMany({ where: { chapterId: id } });
    await prisma.userProgress.deleteMany({ where: { chapterId: id } });

    return prisma.chapter.delete({
      where: { id },
    });
  }

  // === LESSON CRUD ===
  static async getLessons() {
    return prisma.lesson.findMany({
      orderBy: [{ chapterId: 'asc' }, { orderIndex: 'asc' }],
      include: {
        chapter: {
          select: { id: true, number: true, title: true, titleJa: true },
        },
        _count: {
          select: { exercises: true },
        },
      },
    });
  }

  static async createLesson(data: {
    chapterId: number;
    title: string;
    type: any;
    orderIndex: number;
    content?: string;
    xpReward?: number;
    isPublished?: boolean;
  }) {
    return prisma.lesson.create({
      data: {
        chapterId: Number(data.chapterId),
        title: data.title,
        type: data.type,
        orderIndex: Number(data.orderIndex || 1),
        content: data.content || '',
        xpReward: Number(data.xpReward || 10),
        isPublished: Boolean(data.isPublished ?? true),
      },
    });
  }

  static async updateLesson(
    id: number,
    data: Partial<{
      chapterId: number;
      title: string;
      type: any;
      orderIndex: number;
      content: string;
      xpReward: number;
      isPublished: boolean;
    }>
  ) {
    return prisma.lesson.update({
      where: { id },
      data: {
        ...(data.chapterId !== undefined && { chapterId: Number(data.chapterId) }),
        ...(data.title !== undefined && { title: data.title }),
        ...(data.type !== undefined && { type: data.type }),
        ...(data.orderIndex !== undefined && { orderIndex: Number(data.orderIndex) }),
        ...(data.content !== undefined && { content: data.content }),
        ...(data.xpReward !== undefined && { xpReward: Number(data.xpReward) }),
        ...(data.isPublished !== undefined && { isPublished: Boolean(data.isPublished) }),
      },
    });
  }

  static async deleteLesson(id: number) {
    await prisma.exercise.deleteMany({ where: { lessonId: id } });
    await prisma.lessonHistory.deleteMany({ where: { lessonId: id } });
    return prisma.lesson.delete({ where: { id } });
  }

  // === VOCABULARY CRUD ===
  static async getVocabulary() {
    return prisma.vocabulary.findMany({
      orderBy: [{ chapterId: 'asc' }, { id: 'asc' }],
      include: {
        chapter: {
          select: { id: true, number: true, title: true },
        },
      },
    });
  }

  static async createVocabulary(data: {
    chapterId: number;
    word: string;
    reading: string;
    meaning: string;
    example?: string;
    exampleMeaning?: string;
    imageUrl?: string;
  }) {
    return prisma.vocabulary.create({
      data: {
        chapterId: Number(data.chapterId),
        word: data.word,
        reading: data.reading,
        meaning: data.meaning,
        example: data.example,
        exampleMeaning: data.exampleMeaning,
        imageUrl: data.imageUrl,
      },
    });
  }

  static async updateVocabulary(id: number, data: any) {
    return prisma.vocabulary.update({
      where: { id },
      data: {
        ...(data.chapterId !== undefined && { chapterId: Number(data.chapterId) }),
        ...(data.word !== undefined && { word: data.word }),
        ...(data.reading !== undefined && { reading: data.reading }),
        ...(data.meaning !== undefined && { meaning: data.meaning }),
        ...(data.example !== undefined && { example: data.example }),
        ...(data.exampleMeaning !== undefined && { exampleMeaning: data.exampleMeaning }),
        ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl }),
      },
    });
  }

  static async deleteVocabulary(id: number) {
    return prisma.vocabulary.delete({ where: { id } });
  }

  // === GRAMMAR CRUD ===
  static async getGrammar() {
    return prisma.grammarPoint.findMany({
      orderBy: [{ chapterId: 'asc' }, { orderIndex: 'asc' }],
      include: {
        chapter: {
          select: { id: true, number: true, title: true },
        },
      },
    });
  }

  static async createGrammar(data: {
    chapterId: number;
    pattern: string;
    explanation: string;
    examples: any;
    orderIndex?: number;
  }) {
    const examplesStr = typeof data.examples === 'string' ? data.examples : JSON.stringify(data.examples || []);
    return prisma.grammarPoint.create({
      data: {
        chapterId: Number(data.chapterId),
        pattern: data.pattern,
        explanation: data.explanation,
        examples: examplesStr,
        orderIndex: Number(data.orderIndex || 1),
      },
    });
  }

  static async updateGrammar(id: number, data: any) {
    return prisma.grammarPoint.update({
      where: { id },
      data: {
        ...(data.chapterId !== undefined && { chapterId: Number(data.chapterId) }),
        ...(data.pattern !== undefined && { pattern: data.pattern }),
        ...(data.explanation !== undefined && { explanation: data.explanation }),
        ...(data.examples !== undefined && {
          examples: typeof data.examples === 'string' ? data.examples : JSON.stringify(data.examples),
        }),
        ...(data.orderIndex !== undefined && { orderIndex: Number(data.orderIndex) }),
      },
    });
  }

  static async deleteGrammar(id: number) {
    return prisma.grammarPoint.delete({ where: { id } });
  }

  // === EXERCISE CRUD ===
  static async getExercises() {
    return prisma.exercise.findMany({
      orderBy: [{ lessonId: 'asc' }, { orderIndex: 'asc' }],
      include: {
        lesson: {
          select: {
            id: true,
            title: true,
            chapter: {
              select: { id: true, number: true, title: true },
            },
          },
        },
      },
    });
  }

  static async createExercise(data: {
    lessonId: number;
    type: any;
    question: string;
    questionJa?: string;
    options: any;
    correctAnswer: string;
    explanation?: string;
    orderIndex?: number;
  }) {
    const optionsStr = typeof data.options === 'string' ? data.options : JSON.stringify(data.options || []);
    return prisma.exercise.create({
      data: {
        lessonId: Number(data.lessonId),
        type: data.type,
        question: data.question,
        questionJa: data.questionJa,
        options: optionsStr,
        correctAnswer: data.correctAnswer,
        explanation: data.explanation,
        orderIndex: Number(data.orderIndex || 1),
      },
    });
  }

  static async updateExercise(id: number, data: any) {
    return prisma.exercise.update({
      where: { id },
      data: {
        ...(data.lessonId !== undefined && { lessonId: Number(data.lessonId) }),
        ...(data.type !== undefined && { type: data.type }),
        ...(data.question !== undefined && { question: data.question }),
        ...(data.questionJa !== undefined && { questionJa: data.questionJa }),
        ...(data.options !== undefined && {
          options: typeof data.options === 'string' ? data.options : JSON.stringify(data.options),
        }),
        ...(data.correctAnswer !== undefined && { correctAnswer: data.correctAnswer }),
        ...(data.explanation !== undefined && { explanation: data.explanation }),
        ...(data.orderIndex !== undefined && { orderIndex: Number(data.orderIndex) }),
      },
    });
  }

  static async deleteExercise(id: number) {
    return prisma.exercise.delete({ where: { id } });
  }

  // === USER MANAGEMENT ===
  static async getUsers() {
    return prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            progress: true,
            lessonHistory: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async updateUser(id: number, data: { name?: string; role?: 'USER' | 'ADMIN' }) {
    return prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });
  }

  static async deleteUser(id: number) {
    await prisma.lessonHistory.deleteMany({ where: { userId: id } });
    await prisma.userProgress.deleteMany({ where: { userId: id } });
    return prisma.user.delete({ where: { id } });
  }
}
