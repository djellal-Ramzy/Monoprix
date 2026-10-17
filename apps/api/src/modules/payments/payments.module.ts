import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CodAdapter } from './providers/cod.adapter';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [PaymentsService, CodAdapter],
  exports: [PaymentsService],
})
class PaymentsModule {}

export { PaymentsModule };
