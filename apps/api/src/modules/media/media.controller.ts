import {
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
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { MediaOwnerType } from '@prisma/client';
import { MediaService } from './media.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

type ReorderMediaBody = {
  ownerId: string;
  ownerType: MediaOwnerType;
  orderedIds: string[];
};

@Controller('media')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'MANAGER', 'STAFF')
class MediaController {
  constructor(private readonly mediaService: MediaService) {
    this.mediaService = mediaService;
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB hard limit
    }),
  )
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('ownerType') ownerType: MediaOwnerType,
    @Body('ownerId') ownerId: string,
    @Body('resourceType') resourceType: 'image' | 'video' | undefined,
    @Body('altText') altText: string | undefined,
  ) {
    return this.mediaService.uploadForOwner(file, ownerType, ownerId, {
      resourceType,
      altText,
    });
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.mediaService.deleteById(id);
  }

  @Patch('reorder')
  reorder(@Body() body: ReorderMediaBody) {
    return this.mediaService.reorderMedia(
      body.ownerId,
      body.ownerType,
      body.orderedIds,
    );
  }

  @Get('signed-upload-params')
  getSignedParams(@Query('folder') folder?: string) {
    return this.mediaService.getSignedUploadParams(folder || 'monoprix');
  }
}

export { MediaController };
