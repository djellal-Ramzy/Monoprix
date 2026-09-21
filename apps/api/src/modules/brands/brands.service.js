const { Injectable } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class BrandsService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findAll(locale = 'ar') {
    return this.prisma.brand.findMany({
      where: { isActive: true, deletedAt: null },
      include: {
        translations: { where: { locale } },
        media: { take: 1, select: { secureUrl: true, altText: true } },
        _count: { select: { products: true } },
      },
    });
  }

  async findBySlug(slug, locale = 'ar') {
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

module.exports = { BrandsService };
