import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

class JwtConfig {
  public static getConfig(configService: ConfigService): JwtModuleOptions {
    return {
      secret: configService.get<string>('JWT_SECRET')!,
      signOptions: {
        expiresIn: `${configService.get<number>('JWT_EXPIRATION_HOURS')!}h`,
      },
    };
  }
}

export const JwtConfigAsync = {
  useFactory: (configService: ConfigService): JwtModuleOptions => {
    return JwtConfig.getConfig(configService);
  },
  inject: [ConfigService],
};
