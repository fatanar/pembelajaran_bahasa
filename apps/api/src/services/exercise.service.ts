import prisma from '../prisma';

export class ExerciseService {
  static async getExercisesByLesson(lessonId: number) {
    const exercises = await prisma.exercise.findMany({
      where: { lessonId },
      orderBy: { orderIndex: 'asc' },
    });

    return exercises.map((ex) => {
      let parsedOptions: string[] = [];
      try {
        parsedOptions = typeof ex.options === 'string' ? JSON.parse(ex.options) : ex.options;
      } catch {
        parsedOptions = [];
      }
      return {
        id: ex.id,
        lessonId: ex.lessonId,
        type: ex.type,
        question: ex.question,
        questionJa: ex.questionJa,
        options: parsedOptions,
        orderIndex: ex.orderIndex,
      };
    });
  }

  static async submitAnswer(exerciseId: number, answer: string) {
    const exercise = await prisma.exercise.findUnique({
      where: { id: exerciseId },
    });

    if (!exercise) {
      throw new Error('Latihan tidak ditemukan.');
    }

    const isCorrect = exercise.correctAnswer.trim().toLowerCase() === answer.trim().toLowerCase();

    return {
      exerciseId: exercise.id,
      isCorrect,
      correctAnswer: exercise.correctAnswer,
      explanation: exercise.explanation,
    };
  }
}
