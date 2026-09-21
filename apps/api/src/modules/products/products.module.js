const { Module } = require('@nestjs/common');
const { ProductsService } = require('./products.service');
const { ProductsController } = require('./products.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
class ProductsModule {}

module.exports = { ProductsModule };
