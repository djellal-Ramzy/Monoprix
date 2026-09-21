const { Injectable, Logger } = require('@nestjs/common');
const { ConfigService } = require('@nestjs/config');
const cloudinary = require('cloudinary').v2;

const ALLOWED_IMAGE_FORMATS = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
const ALLOWED_VIDEO_FORMATS = ['mp4', 'webm', 'mov'];
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB

@Injectable()
class CloudinaryService {
  constructor(configService) {
    this.configService = configService;
    this.logger = new Logger(CloudinaryService.name);

    cloudinary.config({
      cloud_name: configService.get('cloudinary.cloudName'),
      api_key: configService.get('cloudinary.apiKey'),
      api_secret: configService.get('cloudinary.apiSecret'),
    });
  }

  /**
   * Upload a file buffer to Cloudinary.
   * @param {Buffer} buffer - File buffer
   * @param {object} options - Upload options (folder, resourceType, etc.)
   * @returns {Promise<CloudinaryUploadResult>}
   */
  async uploadBuffer(buffer, options = {}) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: options.folder || 'monoprix',
          resource_type: options.resourceType || 'image',
          use_filename: false,
          unique_filename: true,
          overwrite: false,
          ...options,
        },
        (error, result) => {
          if (error) {
            this.logger.error('Cloudinary upload failed', error);
            return reject(error);
          }
          resolve(result);
        },
      );
      uploadStream.end(buffer);
    });
  }

  /**
   * Delete a media asset by its public ID.
   */
  async deleteByPublicId(publicId, resourceType = 'image') {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    this.logger.log(`Deleted Cloudinary asset: ${publicId} — result: ${result.result}`);
    return result;
  }

  /**
   * Generate a signed upload URL for direct browser uploads.
   * NEVER expose CLOUDINARY_API_SECRET in the browser.
   */
  generateSignedUploadParams(folder = 'monoprix') {
    const timestamp = Math.round(Date.now() / 1000);
    const paramsToSign = { folder, timestamp };
    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      this.configService.get('cloudinary.apiSecret'),
    );
    return {
      signature,
      timestamp,
      cloudName: this.configService.get('cloudinary.cloudName'),
      apiKey: this.configService.get('cloudinary.apiKey'),
      folder,
    };
  }

  validateFile(file, resourceType = 'image') {
    const allowedFormats =
      resourceType === 'video' ? ALLOWED_VIDEO_FORMATS : ALLOWED_IMAGE_FORMATS;
    const maxBytes =
      resourceType === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;

    const ext = (file.originalname || '').split('.').pop()?.toLowerCase();
    if (!allowedFormats.includes(ext)) {
      throw new Error(`Unsupported file format: ${ext}`);
    }
    if (file.size > maxBytes) {
      throw new Error(`File too large. Max size: ${maxBytes / 1024 / 1024} MB`);
    }
  }
}

module.exports = { CloudinaryService };
