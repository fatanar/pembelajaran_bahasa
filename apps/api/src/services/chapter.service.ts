import prisma from '../prisma';

export class ChapterService {
  static async getAllChapters(publishedOnly: boolean = true) {
    return prisma.chapter.findMany({
      where: publishedOnly ? { isPublished: true } : undefined,
      orderBy: { orderIndex: 'asc' },
      include: {
        _count: {
          select: {
            lessons: true,
            vocabulary: true,
            grammar: true,
          },
        },
      },
    });
  }

  static async getChapterById(id: number, publishedOnly: boolean = true) {
    const chapter = await prisma.chapter.findUnique({
      where: { id },
      include: {
        lessons: {
          where: publishedOnly ? { isPublished: true } : undefined,
          orderBy: { orderIndex: 'asc' },
          include: {
            exercises: {
              select: {
                id: true,
                type: true,
                question: true,
                questionJa: true,
                orderIndex: true,
              },
            },
          },
        },
        vocabulary: {
          orderBy: { id: 'asc' },
        },
        grammar: {
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!chapter) {
      throw new Error(`Bab dengan ID ${id} tidak ditemukan.`);
    }

    return chapter;
  }
}
