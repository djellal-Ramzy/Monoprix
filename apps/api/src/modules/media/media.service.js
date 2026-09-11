const { Injectable, NotFoundException } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');
const { CloudinaryService } = require('./cloudinary.service');

@Injectable()
class MediaService {
  constructor(prisma, cloudinaryService) {
    this.prisma = prisma;
    this.cloudinaryService = cloudinaryService;
  }

  async uploadForOwner(file, ownerType, ownerId, options = {}) {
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

  async deleteById(mediaId) {
    const media = await this.prisma.media.findUnique({ where: { id: mediaId } });
    if (!media) throw new NotFoundException('MEDIA_NOT_FOUND');

    await this.cloudinaryService.deleteByPublicId(
      media.publicId,
      media.resourceType === 'VIDEO' ? 'video' : 'image',
    );

    return this.prisma.media.delete({ where: { id: mediaId } });
  }

  async reorderMedia(ownerId, ownerType, orderedIds) {
    const updates = orderedIds.map((id, index) =>
      this.prisma.media.update({ where: { id }, data: { position: index } }),
    );
    return this.prisma.$transaction(updates);
  }

  async getSignedUploadParams(folder) {
    return this.cloudinaryService.generateSignedUploadParams(folder);
  }

  _ownerRelation(ownerType, ownerId) {
    const map = {
      PRODUCT: { productId: ownerId },
      VARIANT: { variantId: ownerId },
      CATEGORY: { categoryId: ownerId },
      BRAND: { brandId: ownerId },
      USER: { userId: ownerId },
    };
    return map[ownerType] || {};
  }
}

module.exports = { MediaService };
