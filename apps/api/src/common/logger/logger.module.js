const { Global, Module } = require('@nestjs/common');
const { AppLogger } = require('./app-logger.service');

@Global()
@Module({
  providers: [AppLogger],
  exports: [AppLogger],
})
class LoggerModule {}

module.exports = { LoggerModule };
