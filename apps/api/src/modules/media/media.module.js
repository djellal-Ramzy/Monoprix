const { Module } = require('@nestjs/common');
const { MediaService } = require('./media.service');
const { MediaController } = require('./media.controller');
const { CloudinaryService } = require('./cloudinary.service');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [MediaController],
  providers: [MediaService, CloudinaryService],
  exports: [MediaService, CloudinaryService],
})
class MediaModule {}

module.exports = { MediaModule };
