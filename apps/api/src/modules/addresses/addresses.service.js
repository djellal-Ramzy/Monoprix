const { Injectable, NotFoundException } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class AddressesService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findByCustomer(customerId) {
    return this.prisma.address.findMany({
      where: { customerId },
      include: {
        wilaya: { include: { translations: true } },
        commune: { include: { translations: true } },
      },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async create(customerId, data) {
    if (data.isDefault) {
      await this.prisma.address.updateMany({
        where: { customerId },
        data: { isDefault: false },
      });
    }
    return this.prisma.address.create({
      data: { customerId, ...data },
    });
  }

  async update(addressId, customerId, data) {
    const existing = await this.prisma.address.findFirst({
      where: { id: addressId, customerId },
    });
    if (!existing) throw new NotFoundException('ADDRESS_NOT_FOUND');

    if (data.isDefault) {
      await this.prisma.address.updateMany({
        where: { customerId },
        data: { isDefault: false },
      });
    }
    return this.prisma.address.update({ where: { id: addressId }, data });
  }

  async delete(addressId, customerId) {
    const existing = await this.prisma.address.findFirst({
      where: { id: addressId, customerId },
    });
    if (!existing) throw new NotFoundException('ADDRESS_NOT_FOUND');
    return this.prisma.address.delete({ where: { id: addressId } });
  }
}

module.exports = { AddressesService };
