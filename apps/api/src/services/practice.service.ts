import prisma from '../prisma';

export class PracticeService {
  static async getPracticeCards(
    userId: number,
    options: {
      categoryIds?: number[];
      categoryNames?: string[];
      limit?: number;
    } = {}
  ) {
    const where: any = {
      userId,
      type: 'ANKI',
    };

    if (options.categoryIds && options.categoryIds.length > 0) {
      where.categoryId = { in: options.categoryIds.map(Number) };
    } else if (options.categoryNames && options.categoryNames.length > 0) {
      where.category = {
        name: { in: options.categoryNames },
      };
    }

    const cards = await prisma.japaneseNote.findMany({
      where,
      orderBy: [{ reviewCount: 'asc' }, { updatedAt: 'desc' }],
      take: options.limit ? Number(options.limit) : 50,
      include: {
        category: true,
      },
    });

    // Also fetch distractors for multiple-choice quiz questions
    const allUserWords = await prisma.japaneseNote.findMany({
      where: { userId },
      select: { id: true, japanese: true, reading: true, indonesian: true },
      take: 100,
    });

    // Format cards with randomized distractor choices for quiz mode
    const practiceCards = cards.map((card) => {
      const otherWords = allUserWords.filter((w) => w.id !== card.id);
      // shuffle and take 3 distractors
      const shuffled = otherWords.sort(() => 0.5 - Math.random()).slice(0, 3);
      const options = [card.indonesian, ...shuffled.map((s) => s.indonesian)].sort(
        () => 0.5 - Math.random()
      );

      return {
        id: card.id,
        japanese: card.japanese,
        reading: card.reading,
        indonesian: card.indonesian,
        notes: card.notes,
        imageUrl: card.imageUrl,
        category: card.category ? card.category.name : 'Umum',
        reviewCount: card.reviewCount,
        options,
      };
    });

    return practiceCards;
  }

  static async logPracticeSession(
    userId: number,
    data: {
      category?: string;
      mode: string; // 'WRITING' | 'FLASHCARD' | 'QUIZ'
      score: number;
      total: number;
    }
  ) {
    return prisma.practiceLog.create({
      data: {
        userId,
        category: data.category || 'Semua Kategori',
        mode: data.mode,
        score: Number(data.score),
        total: Number(data.total),
      },
    });
  }

  static async getPracticeStats(userId: number) {
    const [totalAnki, totalNotes, logs, categories] = await Promise.all([
      prisma.japaneseNote.count({ where: { userId, type: 'ANKI' } }),
      prisma.japaneseNote.count({ where: { userId, type: 'NOTE' } }),
      prisma.practiceLog.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.category.findMany({
        where: { userId },
        include: { _count: { select: { notes: true } } },
      }),
    ]);

    const totalSessions = await prisma.practiceLog.count({ where: { userId } });

    return {
      totalAnki,
      totalNotes,
      totalSessions,
      recentLogs: logs,
      categoriesCount: categories.map((c) => ({
        id: c.id,
        name: c.name,
        color: c.color,
        count: c._count.notes,
      })),
    };
  }
}
