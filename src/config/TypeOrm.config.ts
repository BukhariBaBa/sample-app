import {
  TypeOrmModuleAsyncOptions,
  TypeOrmModuleOptions,
} from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ENVIRONMENT } from '../common/constants';

class TypeOrmConfig {
  public static getConfig(configService: ConfigService): TypeOrmModuleOptions {
    return {
      type: 'mysql',
      host: configService.get<string>('MYSQL_HOST'),
      port: configService.get<number>('MYSQL_PORT'),
      username: configService.get<string>('MYSQL_USERNAME'),
      password: configService.get<string>('MYSQL_ROOT_PASSWORD'),
      database: configService.get<string>('MYSQL_DATABASE'),
      autoLoadEntities: true,
      synchronize: configService.get<string>('NODE_ENV') === ENVIRONMENT.DEV,
      logging: false,
    };
  }
}

export const TypeORMConfigAsync: TypeOrmModuleAsyncOptions = {
  useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
    return TypeOrmConfig.getConfig(configService);
  },
  inject: [ConfigService],
};
