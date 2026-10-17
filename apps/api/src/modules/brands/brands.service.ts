import { Injectable } from '@nestjs/common';
import type { Locale } from '@monoprix/shared';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
class BrandsService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async findAll(locale: Locale = 'ar') {
    return this.prisma.brand.findMany({
      where: { isActive: true, deletedAt: null },
      include: {
        translations: { where: { locale } },
        media: { take: 1, select: { secureUrl: true, altText: true } },
        _count: { select: { products: true } },
      },
    });
  }

  async findBySlug(slug: string, locale: Locale = 'ar') {
    const translation = await this.prisma.brandTranslation.findFirst({
      where: { slug, locale },
      include: {
        brand: {
          include: {
            translations: true,
            media: true,
          },
        },
      },
    });
    return translation?.brand ?? null;
  }
}

export { BrandsService };
