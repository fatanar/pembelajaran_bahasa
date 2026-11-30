import prisma from '../prisma';
import { MaterialType } from '@prisma/client';
import { AiSoalService, SoalType } from './ai.service';

export class SoalFileService {
  static async getSoalFiles(type?: MaterialType, babNumber?: number) {
    return prisma.adminSoalFile.findMany({
      where: {
        ...(type ? { type } : {}),
        ...(babNumber ? { babNumber } : {}),
      },
      include: {
        _count: {
          select: { questions: true },
        },
      },
      orderBy: [{ babNumber: 'asc' }, { createdAt: 'desc' }],
    });
  }

  static async getSoalFileWithQuestions(id: number) {
    const file = await prisma.adminSoalFile.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!file) {
      throw new Error('File soal tidak ditemukan.');
    }

    return {
      ...file,
      questions: file.questions.map((q) => ({
        id: String(q.id),
        dbId: q.id,
        type: q.soalType as SoalType,
        question: q.question,
        passage: q.passage || undefined,
        passageTranslation: q.passageTranslation || undefined,
        sentenceTemplate: q.sentenceTemplate || undefined,
        tiles: q.tiles ? (JSON.parse(q.tiles) as string[]) : undefined,
        options: q.options ? (JSON.parse(q.options) as string[]) : undefined,
        correctAnswer: q.correctAnswer,
        reading: q.reading || undefined,
        explanation: q.explanation,
      })),
    };
  }

  static async createSoalFile(data: {
    title: string;
    babNumber: number;
    type: MaterialType;
    sourceCatId?: number | null;
    description?: string;
  }) {
    const cleanTitle = data.title.trim();
    const existing = await prisma.adminSoalFile.findUnique({
      where: {
        babNumber_type_title: {
          babNumber: data.babNumber,
          type: data.type,
          title: cleanTitle,
        },
      },
    });

    if (existing) {
      throw new Error(`File soal "${cleanTitle}" untuk Bab ${data.babNumber} (${data.type}) sudah ada.`);
    }

    return prisma.adminSoalFile.create({
      data: {
        title: cleanTitle,
        babNumber: data.babNumber,
        type: data.type,
        sourceCatId: data.sourceCatId || null,
        description: data.description?.trim() || null,
      },
      include: {
        _count: { select: { questions: true } },
      },
    });
  }

  static async deleteSoalFile(id: number) {
    return prisma.adminSoalFile.delete({
      where: { id },
    });
  }

  static async generateAndSaveToFile(
    soalFileId: number,
    params: {
      sourceCatId?: number;
      questionTypes?: SoalType[];
      count?: number;
    }
  ) {
    const file = await prisma.adminSoalFile.findUnique({
      where: { id: soalFileId },
    });
    if (!file) {
      throw new Error('File soal tidak ditemukan.');
    }

    const categoryId = params.sourceCatId || file.sourceCatId;
    if (!categoryId) {
      throw new Error('Pilih File Materi sumber terlebih dahulu untuk membuat soal dengan AI.');
    }

    // Update linked sourceCatId if changed
    if (params.sourceCatId && params.sourceCatId !== file.sourceCatId) {
      await prisma.adminSoalFile.update({
        where: { id: soalFileId },
        data: { sourceCatId: params.sourceCatId },
      });
    }

    const generated = await AiSoalService.generateSoal({
      mode: file.type,
      categoryId,
      questionTypes: params.questionTypes,
      count: params.count,
    });

    const createdItems = [];
    for (const q of generated.questions) {
      const created = await prisma.adminSoalItem.create({
        data: {
          soalFileId,
          soalType: q.type,
          question: q.question,
          passage: q.passage || null,
          passageTranslation: q.passageTranslation || null,
          sentenceTemplate: q.sentenceTemplate || null,
          tiles: q.tiles ? JSON.stringify(q.tiles) : null,
          options: q.options ? JSON.stringify(q.options) : null,
          correctAnswer: q.correctAnswer,
          reading: q.reading || null,
          explanation: q.explanation,
        },
      });
      createdItems.push(created);
    }

    return {
      source: generated.source,
      savedCount: createdItems.length,
    };
  }

  static async createManualSoalItem(
    soalFileId: number,
    data: {
      soalType: SoalType;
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
  ) {
    return prisma.adminSoalItem.create({
      data: {
        soalFileId,
        soalType: data.soalType,
        question: data.question.trim(),
        passage: data.passage?.trim() || null,
        passageTranslation: data.passageTranslation?.trim() || null,
        sentenceTemplate: data.sentenceTemplate?.trim() || null,
        tiles: data.tiles ? JSON.stringify(data.tiles) : null,
        options: data.options ? JSON.stringify(data.options) : null,
        correctAnswer: data.correctAnswer.trim(),
        reading: data.reading?.trim() || null,
        explanation: data.explanation.trim(),
      },
    });
  }

  static async deleteSoalItem(itemId: number) {
    return prisma.adminSoalItem.delete({
      where: { id: itemId },
    });
  }
}
