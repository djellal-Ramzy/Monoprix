import { Injectable, Inject } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

type CustomerProfileUpdate = Pick<
  Prisma.CustomerUpdateInput,
  'firstName' | 'lastName' | 'dateOfBirth'
>;

class CustomersService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async findByUserId(userId: string) {
    return this.prisma.customer.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            email: true,
            phone: true,
            status: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.customer.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            email: true,
            phone: true,
          },
        },
        addresses: true,
      },
    });
  }

  async updateProfile(customerId: string, data: CustomerProfileUpdate) {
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

Injectable()(CustomersService);
Inject(PrismaService)(CustomersService, undefined, 0);

export { CustomersService };
