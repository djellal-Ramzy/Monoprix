const { Injectable } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class CustomersService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findByUserId(userId) {
    return this.prisma.customer.findUnique({
      where: { userId },
      include: { user: { select: { email: true, phone: true, status: true } } },
    });
  }

  async findById(id) {
    return this.prisma.customer.findUnique({
      where: { id },
      include: {
        user: { select: { email: true, phone: true } },
        addresses: true,
      },
    });
  }

  async updateProfile(customerId, data) {
    return this.prisma.customer.update({
      where: { id: customerId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        dateOfBirth: data.dateOfBirth,
      },
    });
  }
}

module.exports = { CustomersService };
