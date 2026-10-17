import { Module } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { YalidineAdapter } from './providers/yalidine/yalidine.adapter';
import { ZrExpressAdapter } from './providers/zr-express/zr-express.adapter';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [DeliveryService, YalidineAdapter, ZrExpressAdapter],
  exports: [DeliveryService],
})
class DeliveryModule {}

export { DeliveryModule };
