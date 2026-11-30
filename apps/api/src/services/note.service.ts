import prisma from '../prisma';
import { CategoryService } from './category.service';

export interface CreateNoteInput {
  type?: 'ANKI' | 'NOTE';
  title?: string;
  japanese: string;
  reading?: string;
  indonesian: string;
  notes?: string;
  imageUrl?: string;
  categoryId?: number;
  categoryName?: string;
  tags?: string;
}

export class NoteService {
  static async getNotes(
    userId: number,
    filter: {
      type?: 'ANKI' | 'NOTE';
      categoryId?: number;
      search?: string;
    } = {}
  ) {
    const where: any = { userId };

    if (filter.type) {
      where.type = filter.type;
    }

    if (filter.categoryId) {
      where.categoryId = Number(filter.categoryId);
    }

    if (filter.search) {
      const q = filter.search.toLowerCase();
      where.OR = [
        { japanese: { contains: q } },
        { reading: { contains: q } },
        { indonesian: { contains: q } },
        { title: { contains: q } },
        { notes: { contains: q } },
      ];
    }

    return prisma.japaneseNote.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      include: {
        category: true,
      },
    });
  }

  static async getNoteById(userId: number, id: number) {
    const note = await prisma.japaneseNote.findFirst({
      where: { id, userId },
      include: { category: true },
    });

    if (!note) {
      throw new Error('Catatan / kartu Anki tidak ditemukan.');
    }

    return note;
  }

  static async createNote(userId: number, data: CreateNoteInput) {
    let resolvedCategoryId = data.categoryId ? Number(data.categoryId) : undefined;

    // If new category name provided, find or create category for user
    if (!resolvedCategoryId && data.categoryName && data.categoryName.trim()) {
      const cat = await CategoryService.createCategory(userId, { name: data.categoryName.trim() });
      resolvedCategoryId = cat.id;
    }

    return prisma.japaneseNote.create({
      data: {
        userId,
        type: data.type || 'ANKI',
        title: data.title || null,
        japanese: data.japanese.trim(),
        reading: data.reading?.trim() || null,
        indonesian: data.indonesian.trim(),
        notes: data.notes?.trim() || null,
        imageUrl: data.imageUrl || null,
        tags: data.tags || null,
        categoryId: resolvedCategoryId || null,
      },
      include: {
        category: true,
      },
    });
  }

  static async updateNote(userId: number, id: number, data: Partial<CreateNoteInput>) {
    const existing = await prisma.japaneseNote.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new Error('Catatan tidak ditemukan.');
    }

    let resolvedCategoryId = data.categoryId !== undefined ? (data.categoryId ? Number(data.categoryId) : null) : undefined;

    if (resolvedCategoryId === undefined && data.categoryName && data.categoryName.trim()) {
      const cat = await CategoryService.createCategory(userId, { name: data.categoryName.trim() });
      resolvedCategoryId = cat.id;
    }

    return prisma.japaneseNote.update({
      where: { id },
      data: {
        ...(data.type !== undefined && { type: data.type }),
        ...(data.title !== undefined && { title: data.title }),
        ...(data.japanese !== undefined && { japanese: data.japanese.trim() }),
        ...(data.reading !== undefined && { reading: data.reading?.trim() || null }),
        ...(data.indonesian !== undefined && { indonesian: data.indonesian.trim() }),
        ...(data.notes !== undefined && { notes: data.notes?.trim() || null }),
        ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl }),
        ...(data.tags !== undefined && { tags: data.tags }),
        ...(resolvedCategoryId !== undefined && { categoryId: resolvedCategoryId }),
      },
      include: {
        category: true,
      },
    });
  }

  static async deleteNote(userId: number, id: number) {
    const existing = await prisma.japaneseNote.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new Error('Catatan tidak ditemukan.');
    }

    return prisma.japaneseNote.delete({
      where: { id },
    });
  }

  static async recordReview(userId: number, id: number, difficulty: number) {
    const existing = await prisma.japaneseNote.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new Error('Kartu tidak ditemukan.');
    }

    return prisma.japaneseNote.update({
      where: { id },
      data: {
        reviewCount: { increment: 1 },
        difficulty: Math.max(1, Math.min(4, Number(difficulty))),
        lastReviewedAt: new Date(),
      },
    });
  }
}
