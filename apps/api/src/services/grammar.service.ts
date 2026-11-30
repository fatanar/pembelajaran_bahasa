import prisma from '../prisma';

export class GrammarService {
  static async getGrammarByChapter(chapterId: number) {
    const items = await prisma.grammarPoint.findMany({
      where: { chapterId },
      orderBy: { orderIndex: 'asc' },
    });

    return items.map((item) => {
      let parsedExamples: Array<{ japanese: string; romaji?: string; indonesian: string }> = [];
      try {
        parsedExamples = typeof item.examples === 'string' ? JSON.parse(item.examples) : item.examples;
      } catch {
        parsedExamples = [];
      }
      return {
        ...item,
        examples: parsedExamples,
      };
    });
  }

  static async getAllGrammarPoints() {
    const items = await prisma.grammarPoint.findMany({
      orderBy: [{ chapterId: 'asc' }, { orderIndex: 'asc' }],
      include: {
        chapter: {
          select: {
            id: true,
            number: true,
            title: true,
            titleJa: true,
          },
        },
      },
    });

    return items.map((item) => {
      let parsedExamples = [];
      try {
        parsedExamples = typeof item.examples === 'string' ? JSON.parse(item.examples) : item.examples;
      } catch {
        parsedExamples = [];
      }
      return {
        ...item,
        examples: parsedExamples,
      };
    });
  }

  static async getGrammarById(id: number) {
    const item = await prisma.grammarPoint.findUnique({
      where: { id },
      include: {
        chapter: true,
      },
    });

    if (!item) {
      throw new Error(`Poin tata bahasa dengan ID ${id} tidak ditemukan.`);
    }

    let parsedExamples = [];
    try {
      parsedExamples = typeof item.examples === 'string' ? JSON.parse(item.examples) : item.examples;
    } catch {
      parsedExamples = [];
    }

    return {
      ...item,
      examples: parsedExamples,
    };
  }
}
