const { Module } = require('@nestjs/common');
const { PaymentsService } = require('./payments.service');
const { CodAdapter } = require('./providers/cod.adapter');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  providers: [PaymentsService, CodAdapter],
  exports: [PaymentsService],
})
class PaymentsModule {}

module.exports = { PaymentsModule };
