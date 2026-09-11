const { Module } = require('@nestjs/common');
const { CouponsService } = require('./coupons.service');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  providers: [CouponsService],
  exports: [CouponsService],
})
class CouponsModule {}

module.exports = { CouponsModule };
