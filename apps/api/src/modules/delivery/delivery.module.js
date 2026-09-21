const { Module } = require('@nestjs/common');
const { DeliveryService } = require('./delivery.service');
const { YalidineAdapter } = require('./providers/yalidine/yalidine.adapter');
const { ZrExpressAdapter } = require('./providers/zr-express/zr-express.adapter');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  providers: [DeliveryService, YalidineAdapter, ZrExpressAdapter],
  exports: [DeliveryService],
})
class DeliveryModule {}

module.exports = { DeliveryModule };
