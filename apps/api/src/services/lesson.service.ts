import prisma from '../prisma';

export class LessonService {
  static async getLessonsByChapter(chapterId: number, publishedOnly: boolean = true) {
    return prisma.lesson.findMany({
      where: {
        chapterId,
        ...(publishedOnly ? { isPublished: true } : {}),
      },
      orderBy: { orderIndex: 'asc' },
      include: {
        _count: {
          select: { exercises: true },
        },
      },
    });
  }

  static async getLessonById(id: number) {
    const lesson = await prisma.lesson.findUnique({
      where: { id },
      include: {
        chapter: {
          select: {
            id: true,
            number: true,
            title: true,
            titleJa: true,
          },
        },
        exercises: {
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!lesson) {
      throw new Error(`Pelajaran dengan ID ${id} tidak ditemukan.`);
    }

    // Parse options from JSON string if needed
    const exercisesFormatted = lesson.exercises.map((ex) => {
      let parsedOptions: string[] = [];
      try {
        parsedOptions = typeof ex.options === 'string' ? JSON.parse(ex.options) : ex.options;
      } catch {
        parsedOptions = [];
      }
      return {
        ...ex,
        options: parsedOptions,
      };
    });

    return {
      ...lesson,
      exercises: exercisesFormatted,
    };
  }
}
