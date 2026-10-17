import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

type CreateAddressInput = Omit<
  Prisma.AddressUncheckedCreateInput,
  'id' | 'customerId' | 'createdAt' | 'updatedAt'
>;
type UpdateAddressInput = Prisma.AddressUncheckedUpdateInput;

@Injectable()
class AddressesService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async findByCustomer(customerId: string) {
    return this.prisma.address.findMany({
      where: { customerId },
      include: {
        wilaya: { include: { translations: true } },
        commune: { include: { translations: true } },
      },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async create(customerId: string, data: CreateAddressInput) {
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

  async update(addressId: string, customerId: string, data: UpdateAddressInput) {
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

  async delete(addressId: string, customerId: string) {
    const existing = await this.prisma.address.findFirst({
      where: { id: addressId, customerId },
    });
    if (!existing) throw new NotFoundException('ADDRESS_NOT_FOUND');
    return this.prisma.address.delete({ where: { id: addressId } });
  }
}

export { AddressesService };
export type { CreateAddressInput, UpdateAddressInput };
