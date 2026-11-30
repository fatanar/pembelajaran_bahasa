import prisma from '../prisma';

export class ProgressService {
  static async getUserProgress(userId: number) {
    const progressList = await prisma.userProgress.findMany({
      where: { userId },
      include: {
        chapter: {
          select: {
            id: true,
            number: true,
            title: true,
            titleJa: true,
            description: true,
            orderIndex: true,
          },
        },
      },
      orderBy: { chapter: { orderIndex: 'asc' } },
    });

    const lessonHistories = await prisma.lessonHistory.findMany({
      where: { userId },
      include: {
        lesson: {
          select: {
            id: true,
            chapterId: true,
            title: true,
            xpReward: true,
          },
        },
      },
    });

    const totalXp = progressList.reduce((acc, curr) => acc + curr.xpEarned, 0);
    const completedChapters = progressList.filter((p) => p.isCompleted).length;
    const completedLessons = lessonHistories.filter((l) => l.isCompleted).length;

    return {
      totalXp,
      completedChapters,
      completedLessons,
      chaptersProgress: progressList,
      lessonHistories,
    };
  }

  static async completeLesson(
    userId: number,
    lessonId: number,
    score: number,
    maxScore: number
  ) {
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { chapter: true },
    });

    if (!lesson) {
      throw new Error('Pelajaran tidak ditemukan.');
    }

    const isCompleted = maxScore > 0 ? score / maxScore >= 0.6 : true;
    const xpEarned = isCompleted ? lesson.xpReward : Math.round((score / (maxScore || 1)) * lesson.xpReward);

    // Upsert lesson history
    const history = await prisma.lessonHistory.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      update: {
        score: Math.max(score),
        maxScore,
        isCompleted,
        completedAt: new Date(),
      },
      create: {
        userId,
        lessonId,
        score,
        maxScore,
        isCompleted,
        completedAt: new Date(),
      },
    });

    // Update chapter progress
    const totalChapterLessons = await prisma.lesson.count({
      where: { chapterId: lesson.chapterId, isPublished: true },
    });

    const completedChapterLessons = await prisma.lessonHistory.count({
      where: {
        userId,
        lesson: { chapterId: lesson.chapterId },
        isCompleted: true,
      },
    });

    const percentage = totalChapterLessons > 0 ? (completedChapterLessons / totalChapterLessons) * 100 : 0;
    const chapterCompleted = percentage >= 100;

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_chapterId: { userId, chapterId: lesson.chapterId },
      },
      update: {
        percentage,
        isCompleted: chapterCompleted,
        xpEarned: { increment: xpEarned },
      },
      create: {
        userId,
        chapterId: lesson.chapterId,
        percentage,
        isCompleted: chapterCompleted,
        xpEarned,
      },
    });

    return {
      history,
      progress,
      xpGained: xpEarned,
      isCompleted,
    };
  }
}
