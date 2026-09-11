const { Module } = require('@nestjs/common');
const { ReviewsService } = require('./reviews.service');
const { ReviewsController } = require('./reviews.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
class ReviewsModule {}

module.exports = { ReviewsModule };
