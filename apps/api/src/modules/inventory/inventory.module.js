const { Module } = require('@nestjs/common');
const { InventoryService } = require('./inventory.service');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  providers: [InventoryService],
  exports: [InventoryService],
})
class InventoryModule {}

module.exports = { InventoryModule };
