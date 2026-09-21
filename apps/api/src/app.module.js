const { Module } = require('@nestjs/common');
const { ConfigModule } = require('@nestjs/config');
const { ThrottlerModule } = require('@nestjs/throttler');
const { BullModule } = require('@nestjs/bullmq');
const configuration = require('./config/configuration');
const { validateEnv } = require('./config/env.validation');
const { ConfigProvider } = require('./config/config.provider');
const { PrismaModule } = require('./prisma/prisma.module');
const { LoggerModule } = require('./common/logger/logger.module');
const { RedisModule } = require('./common/redis/redis.module');
const { HealthModule } = require('./modules/health/health.module');
const { AuthModule } = require('./modules/auth/auth.module');
const { UsersModule } = require('./modules/users/users.module');
const { CustomersModule } = require('./modules/customers/customers.module');
const { ProductsModule } = require('./modules/products/products.module');
const { CategoriesModule } = require('./modules/categories/categories.module');
const { BrandsModule } = require('./modules/brands/brands.module');
const { InventoryModule } = require('./modules/inventory/inventory.module');
const { CartsModule } = require('./modules/carts/carts.module');
const { OrdersModule } = require('./modules/orders/orders.module');
const { CouponsModule } = require('./modules/coupons/coupons.module');
const { ReviewsModule } = require('./modules/reviews/reviews.module');
const { DeliveryModule } = require('./modules/delivery/delivery.module');
const { MediaModule } = require('./modules/media/media.module');
const { AddressesModule } = require('./modules/addresses/addresses.module');
const { SettingsModule } = require('./modules/settings/settings.module');
const { PaymentsModule } = require('./modules/payments/payments.module');
const { JobsModule } = require('./jobs/jobs.module');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validateEnv,
    }),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60000, limit: 100 }],
    }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: Number(process.env.REDIS_PORT || 6379),
        password: process.env.REDIS_PASSWORD || undefined,
      },
    }),
    LoggerModule,
    PrismaModule,
    RedisModule,
    JobsModule,
    HealthModule,
    AuthModule,
    UsersModule,
    CustomersModule,
    ProductsModule,
    CategoriesModule,
    BrandsModule,
    InventoryModule,
    CartsModule,
    OrdersModule,
    CouponsModule,
    ReviewsModule,
    DeliveryModule,
    PaymentsModule,
    MediaModule,
    AddressesModule,
    SettingsModule,
  ],
  providers: [ConfigProvider],
  exports: [ConfigProvider],
})
class AppModule {}

module.exports = { AppModule };
