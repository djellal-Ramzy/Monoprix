import { Module } from '@nestjs/common';
import { CouponsService } from './coupons.service';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [CouponsService],
  exports: [CouponsService],
})
class CouponsModule {}

export { CouponsModule };
