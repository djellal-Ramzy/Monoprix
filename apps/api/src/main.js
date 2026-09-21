require('reflect-metadata');

const { NestFactory } = require('@nestjs/core');
const { ValidationPipe } = require('@nestjs/common');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { AppModule } = require('./app.module');
const { AppLogger } = require('./common/logger/app-logger.service');
const { AllExceptionsFilter } = require('./common/filters/all-exceptions.filter');
const { ResponseInterceptor } = require('./common/interceptors/response.interceptor');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const logger = app.get(AppLogger);
  app.useLogger(logger);

  const config = app.get('CONFIG');
  app.setGlobalPrefix(config.apiPrefix);

  app.use(helmet());
  app.use(cookieParser());
  app.enableCors({
    origin: config.corsOrigins,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter(logger));
  app.useGlobalInterceptors(new ResponseInterceptor());

  await app.listen(config.port);
  logger.log(`API listening on port ${config.port}`, 'Bootstrap');
}

bootstrap();
