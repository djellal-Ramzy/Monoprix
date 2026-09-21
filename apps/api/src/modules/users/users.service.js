const { Injectable } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class UsersService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findById(id) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        emailVerifiedAt: true,
        lastLoginAt: true,
        createdAt: true,
        customer: {
          select: { firstName: true, lastName: true, dateOfBirth: true },
        },
      },
    });
  }

  async findByEmail(email) {
    return this.prisma.user.findUnique({ where: { email } });
  }
}

module.exports = { UsersService };
