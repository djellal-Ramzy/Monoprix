const { Module } = require('@nestjs/common');
const { BrandsService } = require('./brands.service');
const { BrandsController } = require('./brands.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [BrandsController],
  providers: [BrandsService],
  exports: [BrandsService],
})
class BrandsModule {}

module.exports = { BrandsModule };
