import { ConfigService } from '@nestjs/config';

const CONFIG = 'CONFIG';

const configFactory = {
  provide: CONFIG,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    nodeEnv: configService.get('nodeEnv'),
    port: configService.get('port'),
    apiPrefix: configService.get('apiPrefix'),
    corsOrigins: configService.get('corsOrigins'),
  }),
};

type AppConfig = ReturnType<typeof configFactory.useFactory>;

export { CONFIG, configFactory, AppConfig };
