import prisma from '../prisma';
import { MaterialType } from '@prisma/client';

export class StudyMaterialService {
  // ==================== CATEGORIES (FILES) ====================
  static async getCategories(type?: MaterialType) {
    return prisma.studyCategory.findMany({
      where: type ? { type } : undefined,
      include: {
        _count: {
          select: {
            kotobaItems: true,
            bunpoItems: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async createCategory(data: {
    name: string;
    type: MaterialType;
    description?: string;
  }) {
    const cleanName = data.name.trim();
    const existing = await prisma.studyCategory.findUnique({
      where: {
        name_type: {
          name: cleanName,
          type: data.type,
        },
      },
    });

    if (existing) {
      throw new Error(`Kategori/File "${cleanName}" untuk ${data.type} sudah ada.`);
    }

    return prisma.studyCategory.create({
      data: {
        name: cleanName,
        type: data.type,
        description: data.description?.trim() || null,
      },
      include: {
        _count: {
          select: {
            kotobaItems: true,
            bunpoItems: true,
          },
        },
      },
    });
  }

  static async updateCategory(id: number, data: { name?: string; description?: string }) {
    return prisma.studyCategory.update({
      where: { id },
      data: {
        ...(data.name ? { name: data.name.trim() } : {}),
        ...(data.description !== undefined ? { description: data.description.trim() || null } : {}),
      },
    });
  }

  static async deleteCategory(id: number) {
    return prisma.studyCategory.delete({
      where: { id },
    });
  }

  // ==================== KOTOBA ====================
  static async getKotoba(categoryId?: number) {
    return prisma.adminKotoba.findMany({
      where: categoryId ? { categoryId } : undefined,
      include: {
        category: {
          select: { id: true, name: true, type: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async createKotoba(data: {
    categoryId: number;
    japanese: string;
    reading?: string;
    meaning: string;
    exampleJa?: string;
    exampleId?: string;
  }) {
    const category = await prisma.studyCategory.findUnique({
      where: { id: data.categoryId },
    });
    if (!category || category.type !== 'KOTOBA') {
      throw new Error('Kategori Kotoba tidak valid.');
    }

    return prisma.adminKotoba.create({
      data: {
        categoryId: data.categoryId,
        japanese: data.japanese.trim(),
        reading: data.reading?.trim() || null,
        meaning: data.meaning.trim(),
        exampleJa: data.exampleJa?.trim() || null,
        exampleId: data.exampleId?.trim() || null,
      },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });
  }

  static async updateKotoba(
    id: number,
    data: {
      categoryId?: number;
      japanese?: string;
      reading?: string;
      meaning?: string;
      exampleJa?: string;
      exampleId?: string;
    }
  ) {
    return prisma.adminKotoba.update({
      where: { id },
      data: {
        ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
        ...(data.japanese !== undefined ? { japanese: data.japanese.trim() } : {}),
        ...(data.reading !== undefined ? { reading: data.reading.trim() || null } : {}),
        ...(data.meaning !== undefined ? { meaning: data.meaning.trim() } : {}),
        ...(data.exampleJa !== undefined ? { exampleJa: data.exampleJa.trim() || null } : {}),
        ...(data.exampleId !== undefined ? { exampleId: data.exampleId.trim() || null } : {}),
      },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });
  }

  static async deleteKotoba(id: number) {
    return prisma.adminKotoba.delete({
      where: { id },
    });
  }

  // ==================== BUNPO ====================
  static async getBunpo(categoryId?: number) {
    return prisma.adminBunpo.findMany({
      where: categoryId ? { categoryId } : undefined,
      include: {
        category: {
          select: { id: true, name: true, type: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async createBunpo(data: {
    categoryId: number;
    pattern: string;
    explanation: string;
    exampleJa: string;
    exampleReading?: string;
    exampleId: string;
    particles?: string;
  }) {
    const category = await prisma.studyCategory.findUnique({
      where: { id: data.categoryId },
    });
    if (!category || category.type !== 'BUNPO') {
      throw new Error('Kategori Bunpo tidak valid.');
    }

    return prisma.adminBunpo.create({
      data: {
        categoryId: data.categoryId,
        pattern: data.pattern.trim(),
        explanation: data.explanation.trim(),
        exampleJa: data.exampleJa.trim(),
        exampleReading: data.exampleReading?.trim() || null,
        exampleId: data.exampleId.trim(),
        particles: data.particles?.trim() || null,
      },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });
  }

  static async updateBunpo(
    id: number,
    data: {
      categoryId?: number;
      pattern?: string;
      explanation?: string;
      exampleJa?: string;
      exampleReading?: string;
      exampleId?: string;
      particles?: string;
    }
  ) {
    return prisma.adminBunpo.update({
      where: { id },
      data: {
        ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
        ...(data.pattern !== undefined ? { pattern: data.pattern.trim() } : {}),
        ...(data.explanation !== undefined ? { explanation: data.explanation.trim() } : {}),
        ...(data.exampleJa !== undefined ? { exampleJa: data.exampleJa.trim() } : {}),
        ...(data.exampleReading !== undefined ? { exampleReading: data.exampleReading.trim() || null } : {}),
        ...(data.exampleId !== undefined ? { exampleId: data.exampleId.trim() } : {}),
        ...(data.particles !== undefined ? { particles: data.particles.trim() || null } : {}),
      },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });
  }

  static async deleteBunpo(id: number) {
    return prisma.adminBunpo.delete({
      where: { id },
    });
  }
}
