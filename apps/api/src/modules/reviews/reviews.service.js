const { Injectable } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class ReviewsService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findByProduct(productId, { page = 1, limit = 10 } = {}) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.prisma.review.findMany({
        where: { productId, isApproved: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { firstName: true, lastName: true } },
        },
      }),
      this.prisma.review.count({ where: { productId, isApproved: true } }),
    ]);

    const ratingStats = await this.prisma.review.aggregate({
      where: { productId, isApproved: true },
      _avg: { rating: true },
      _count: { rating: true },
    });

    return {
      items,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      averageRating: ratingStats._avg.rating || 0,
      reviewCount: ratingStats._count.rating || 0,
    };
  }

  async create(customerId, productId, data) {
    return this.prisma.review.create({
      data: {
        productId,
        customerId,
        rating: data.rating,
        title: data.title,
        body: data.body,
        isApproved: false, // Must be approved by admin
      },
    });
  }
}

module.exports = { ReviewsService };
