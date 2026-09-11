const { Injectable } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class CategoriesService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findAll(locale = 'ar') {
    return this.prisma.category.findMany({
      where: { isActive: true, deletedAt: null },
      include: {
        translations: { where: { locale } },
        media: { take: 1, select: { secureUrl: true, altText: true } },
        children: {
          where: { isActive: true },
          include: { translations: { where: { locale } } },
          orderBy: { position: 'asc' },
        },
      },
      orderBy: { position: 'asc' },
    });
  }

  async findRoots(locale = 'ar') {
    return this.prisma.category.findMany({
      where: { parentId: null, isActive: true, deletedAt: null },
      include: {
        translations: { where: { locale } },
        media: { take: 1, select: { secureUrl: true } },
        children: {
          where: { isActive: true },
          include: { translations: { where: { locale } } },
        },
      },
      orderBy: { position: 'asc' },
    });
  }

  async findBySlug(slug, locale = 'ar') {
    const translation = await this.prisma.categoryTranslation.findFirst({
      where: { slug, locale },
      include: {
        category: {
          include: {
            translations: true,
            media: true,
            children: {
              where: { isActive: true },
              include: { translations: { where: { locale } } },
            },
          },
        },
      },
    });
    return translation?.category ?? null;
  }
}

module.exports = { CategoriesService };
