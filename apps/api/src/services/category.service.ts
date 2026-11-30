import prisma from '../prisma';

export const DEFAULT_CATEGORIES = [
  { name: 'Sekolah (学校)', color: '#3b82f6', icon: 'graduation-cap' },
  { name: 'Di Kantor (会社・仕事)', color: '#6366f1', icon: 'briefcase' },
  { name: 'Restoran & Makanan (料理・食事)', color: '#f59e0b', icon: 'utensils' },
  { name: 'Perjalanan & Transportasi (旅行・交通)', color: '#ec4899', icon: 'plane' },
  { name: 'Kehidupan Sehari-hari (日常会話)', color: '#10b981', icon: 'sun' },
  { name: 'Belanja & Toko (買い物)', color: '#8b5cf6', icon: 'shopping-bag' },
];

export class CategoryService {
  static async getCategories(userId: number) {
    let categories = await prisma.category.findMany({
      where: { userId },
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { notes: true },
        },
      },
    });

    // If user has no categories yet, initialize with default categories
    if (categories.length === 0) {
      await CategoryService.seedDefaultCategories(userId);
      categories = await prisma.category.findMany({
        where: { userId },
        orderBy: { name: 'asc' },
        include: {
          _count: {
            select: { notes: true },
          },
        },
      });
    }

    return categories;
  }

  static async seedDefaultCategories(userId: number) {
    for (const cat of DEFAULT_CATEGORIES) {
      await prisma.category.upsert({
        where: {
          userId_name: {
            userId,
            name: cat.name,
          },
        },
        update: {},
        create: {
          userId,
          name: cat.name,
          color: cat.color,
          icon: cat.icon,
        },
      });
    }
  }

  static async createCategory(userId: number, data: { name: string; color?: string; icon?: string }) {
    const existing = await prisma.category.findUnique({
      where: {
        userId_name: {
          userId,
          name: data.name.trim(),
        },
      },
    });

    if (existing) {
      return existing;
    }

    return prisma.category.create({
      data: {
        userId,
        name: data.name.trim(),
        color: data.color || '#10b981',
        icon: data.icon || 'folder',
      },
    });
  }

  static async updateCategory(userId: number, id: number, data: { name?: string; color?: string; icon?: string }) {
    const category = await prisma.category.findFirst({
      where: { id, userId },
    });

    if (!category) {
      throw new Error('Kategori tidak ditemukan.');
    }

    return prisma.category.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name.trim() }),
        ...(data.color && { color: data.color }),
        ...(data.icon && { icon: data.icon }),
      },
    });
  }

  static async deleteCategory(userId: number, id: number) {
    const category = await prisma.category.findFirst({
      where: { id, userId },
    });

    if (!category) {
      throw new Error('Kategori tidak ditemukan.');
    }

    return prisma.category.delete({
      where: { id },
    });
  }
}
