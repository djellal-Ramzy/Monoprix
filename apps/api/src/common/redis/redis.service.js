const { Injectable, OnModuleDestroy } = require('@nestjs/common');
const Redis = require('ioredis');

@Injectable()
class RedisService {
  constructor() {
    this.client = new Redis(process.env.REDIS_URL || {
      host: process.env.REDIS_HOST || 'localhost',
      port: Number(process.env.REDIS_PORT || 6379),
      password: process.env.REDIS_PASSWORD || undefined,
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
  }

  getClient() {
    return this.client;
  }

  async onModuleDestroy() {
    await this.client.quit();
  }
}

module.exports = { RedisService };
