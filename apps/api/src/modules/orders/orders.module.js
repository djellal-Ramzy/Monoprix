const { Module } = require('@nestjs/common');
const { OrdersService } = require('./orders.service');
const { OrdersController } = require('./orders.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
class OrdersModule {}

module.exports = { OrdersModule };
