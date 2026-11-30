import prisma from '../prisma';

export class VocabularyService {
  static async getVocabularyByChapter(chapterId: number) {
    return prisma.vocabulary.findMany({
      where: { chapterId },
      orderBy: { id: 'asc' },
    });
  }

  static async searchVocabulary(query: string) {
    return prisma.vocabulary.findMany({
      where: {
        OR: [
          { word: { contains: query } },
          { reading: { contains: query } },
          { meaning: { contains: query } },
        ],
      },
      include: {
        chapter: {
          select: {
            number: true,
            title: true,
          },
        },
      },
      take: 50,
    });
  }
}
