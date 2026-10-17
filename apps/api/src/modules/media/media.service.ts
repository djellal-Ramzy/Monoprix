import { Injectable, NotFoundException } from '@nestjs/common';
import type { MediaOwnerType, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CloudinaryService } from './cloudinary.service';

type UploadOptions = {
  resourceType?: 'image' | 'video';
  altText?: string;
};

type OwnerRelation = Pick<
  Prisma.MediaUncheckedCreateInput,
  'productId' | 'variantId' | 'categoryId' | 'brandId' | 'userId'
>;

@Injectable()
class MediaService {
  constructor(private readonly prisma: PrismaService, private readonly cloudinaryService: CloudinaryService) {
    this.cloudinaryService = cloudinaryService;
  }

  async uploadForOwner(
    file: Express.Multer.File,
    ownerType: MediaOwnerType,
    ownerId: string,
    options: UploadOptions = {},
  ) {
    this.cloudinaryService.validateFile(file, options.resourceType || 'image');

    const folder = `monoprix/${ownerType.toLowerCase()}/${ownerId}`;
    const result = await this.cloudinaryService.uploadBuffer(file.buffer, {
      folder,
      resourceType: options.resourceType || 'image',
    });

    // Find the current max position for this owner
    const maxPos = await this.prisma.media.aggregate({
      where: { ownerType, ownerId },
      _max: { position: true },
    });
    const position = (maxPos._max.position ?? -1) + 1;

    const ownerRelation = this._ownerRelation(ownerType, ownerId);

    return this.prisma.media.create({
      data: {
        ownerType,
        ownerId,
        publicId: result.public_id,
        secureUrl: result.secure_url,
        resourceType: result.resource_type === 'video' ? 'VIDEO' : 'IMAGE',
        format: result.format,
        width: result.width,
        height: result.height,
        duration: result.duration || null,
        bytes: result.bytes,
        position,
        altText: options.altText || null,
        ...ownerRelation,
      },
    });
  }

  async deleteById(mediaId: string) {
    const media = await this.prisma.media.findUnique({ where: { id: mediaId } });
    if (!media) throw new NotFoundException('MEDIA_NOT_FOUND');

    await this.cloudinaryService.deleteByPublicId(
      media.publicId,
      media.resourceType === 'VIDEO' ? 'video' : 'image',
    );

    return this.prisma.media.delete({ where: { id: mediaId } });
  }

  async reorderMedia(
    _ownerId: string,
    _ownerType: MediaOwnerType,
    orderedIds: string[],
  ) {
    const updates = orderedIds.map((id, index) =>
      this.prisma.media.update({ where: { id }, data: { position: index } }),
    );
    return this.prisma.$transaction(updates);
  }

  async getSignedUploadParams(folder: string) {
    return this.cloudinaryService.generateSignedUploadParams(folder);
  }

  _ownerRelation(ownerType: MediaOwnerType, ownerId: string): OwnerRelation {
    const map: Record<MediaOwnerType, OwnerRelation> = {
      PRODUCT: { productId: ownerId },
      VARIANT: { variantId: ownerId },
      CATEGORY: { categoryId: ownerId },
      BRAND: { brandId: ownerId },
      USER: { userId: ownerId },
      OTHER: {},
    };
    return map[ownerType];
  }
}

export { MediaService };
