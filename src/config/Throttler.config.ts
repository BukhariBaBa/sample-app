import {
  ThrottlerAsyncOptions,
  ThrottlerModuleOptions,
} from '@nestjs/throttler/dist/throttler-module-options.interface';
import { ConfigService } from '@nestjs/config';

class ThrottlerConfig {
  public static getConfig(configService: ConfigService) {
    return {
      throttlers: [
        {
          ttl: configService.get<number>('THROTTLER_TTL_SECONDS')!,
          limit: configService.get<number>('THROTTLER_REQUESTS_LIMIT')!,
        },
      ],
    };
  }
}

export const ThrottlerConfigAsync: ThrottlerAsyncOptions = {
  inject: [ConfigService],
  useFactory: (configService: ConfigService): ThrottlerModuleOptions => {
    return ThrottlerConfig.getConfig(configService);
  },
};
