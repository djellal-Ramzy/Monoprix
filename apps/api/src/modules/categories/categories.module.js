const { Module } = require('@nestjs/common');
const { CategoriesService } = require('./categories.service');
const { CategoriesController } = require('./categories.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [CategoriesController],
  providers: [CategoriesService],
  exports: [CategoriesService],
})
class CategoriesModule {}

module.exports = { CategoriesModule };
