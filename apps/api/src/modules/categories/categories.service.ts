import { Injectable } from '@nestjs/common';
import type { Locale } from '@monoprix/shared';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
class CategoriesService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async findAll(locale: Locale = 'ar') {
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

  async findRoots(locale: Locale = 'ar') {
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

  async findBySlug(slug: string, locale: Locale = 'ar') {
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

export { CategoriesService };
