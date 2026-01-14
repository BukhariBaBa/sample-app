import { ConfigService } from '@nestjs/config';
import { ENVIRONMENT } from '../common/constants';
import { LoggerModuleAsyncParams } from 'nestjs-pino/params';

class PinoConfig {
  public static getConfig(configService: ConfigService) {
    const isDevelopment = configService.get('NODE_ENV') === ENVIRONMENT.DEV;
    return {
      pinoHttp: {
        level: isDevelopment ? 'debug' : 'info',
        transport: isDevelopment
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true,
                singleLine: true,
                translateTime: 'SYS:HH:MM:ss',
                ignore: 'pid,hostname',
              },
            }
          : undefined,
        autoLogging: true,
        redact: {
          paths: ['req.headers.authorization', 'req.body.password'],
          remove: true,
        },
      },
    };
  }
}

export const PinoConfigAsync: LoggerModuleAsyncParams = {
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    return PinoConfig.getConfig(configService);
  },
};
