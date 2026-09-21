const { Injectable } = require('@nestjs/common');
const { ConfigService } = require('@nestjs/config');

@Injectable()
class ConfigProvider {
  constructor(configService) {
    this.configService = configService;
  }
}

const configFactory = {
  provide: 'CONFIG',
  inject: [ConfigService],
  useFactory: (configService) => ({
    nodeEnv: configService.get('nodeEnv'),
    port: configService.get('port'),
    apiPrefix: configService.get('apiPrefix'),
    corsOrigins: configService.get('corsOrigins'),
  }),
};

module.exports = { ConfigProvider, configFactory };
