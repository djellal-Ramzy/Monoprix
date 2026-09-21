const { Injectable } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class ProductsService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findAll({ locale = 'ar', page = 1, limit = 24, status = 'ACTIVE' } = {}) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where: { status, deletedAt: null },
        skip,
        take: limit,
        orderBy: { publishedAt: 'desc' },
        include: {
          translations: { where: { locale } },
          variants: {
            where: { status: 'ACTIVE' },
            take: 1,
            orderBy: { position: 'asc' },
            select: { price: true, compareAtPrice: true },
          },
          media: {
            where: { ownerType: 'PRODUCT' },
            take: 1,
            orderBy: { position: 'asc' },
            select: { secureUrl: true, altText: true },
          },
        },
      }),
      this.prisma.product.count({ where: { status, deletedAt: null } }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findBySlug(slug, locale = 'ar') {
    const translation = await this.prisma.productTranslation.findFirst({
      where: { slug, locale },
      include: {
        product: {
          include: {
            translations: true,
            options: {
              include: {
                translations: true,
                values: { include: { translations: true } },
              },
              orderBy: { position: 'asc' },
            },
            variants: {
              where: { status: 'ACTIVE' },
              include: {
                optionValues: { include: { optionValue: true } },
                inventory: { select: { available: true, reserved: true } },
                media: { orderBy: { position: 'asc' } },
              },
              orderBy: { position: 'asc' },
            },
            media: { orderBy: { position: 'asc' } },
            brand: { include: { translations: { where: { locale } } } },
            categories: {
              include: {
                category: { include: { translations: { where: { locale } } } },
              },
            },
          },
        },
      },
    });

    return translation?.product ?? null;
  }

  async findFeatured(locale = 'ar', limit = 8) {
    return this.prisma.product.findMany({
      where: { status: 'ACTIVE', isFeatured: true, deletedAt: null },
      take: limit,
      include: {
        translations: { where: { locale } },
        variants: {
          where: { status: 'ACTIVE' },
          take: 1,
          select: { price: true, compareAtPrice: true },
        },
        media: {
          where: { ownerType: 'PRODUCT' },
          take: 1,
          select: { secureUrl: true, altText: true },
        },
      },
    });
  }
}

module.exports = { ProductsService };
