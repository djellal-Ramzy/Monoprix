const {
  Controller,
  Post,
  Delete,
  Patch,
  Get,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Query,
} = require('@nestjs/common');
const { FileInterceptor } = require('@nestjs/platform-express');
const { MediaService } = require('./media.service');
const { JwtAuthGuard } = require('../../common/guards/jwt-auth.guard');
const { RolesGuard } = require('../../common/guards/roles.guard');
const { Roles } = require('../../common/decorators/roles.decorator');

@Controller('media')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'MANAGER', 'STAFF')
class MediaController {
  constructor(mediaService) {
    this.mediaService = mediaService;
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB hard limit
    }),
  )
  upload(
    @UploadedFile() file,
    @Body('ownerType') ownerType,
    @Body('ownerId') ownerId,
    @Body('resourceType') resourceType,
    @Body('altText') altText,
  ) {
    return this.mediaService.uploadForOwner(file, ownerType, ownerId, {
      resourceType,
      altText,
    });
  }

  @Delete(':id')
  delete(@Param('id') id) {
    return this.mediaService.deleteById(id);
  }

  @Patch('reorder')
  reorder(@Body() body) {
    return this.mediaService.reorderMedia(
      body.ownerId,
      body.ownerType,
      body.orderedIds,
    );
  }

  @Get('signed-upload-params')
  getSignedParams(@Query('folder') folder) {
    return this.mediaService.getSignedUploadParams(folder || 'monoprix');
  }
}

module.exports = { MediaController };
