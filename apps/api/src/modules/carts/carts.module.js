const { Module } = require('@nestjs/common');
const { CartsService } = require('./carts.service');
const { CartsController } = require('./carts.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [CartsController],
  providers: [CartsService],
  exports: [CartsService],
})
class CartsModule {}

module.exports = { CartsModule };
