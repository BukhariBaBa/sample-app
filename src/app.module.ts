import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeORMConfigAsync } from './config/TypeOrm.config';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { TagModule } from './tag/tag.module';
import { ScreenshotModule } from './screenshot/screenshot.module';
import { GameModule } from './game/game.module';
import { CategoryModule } from './category/category.module';
import { CollectionModule } from './collection/collection.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import * as Joi from 'joi';
import { ENVIRONMENT } from './common/constants';
import { PinoConfigAsync } from './config/Pino.config';
import { ThrottlerConfigAsync } from './config/Throttler.config';
import { PermissionsGuard } from './auth/guards/permissions.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid(ENVIRONMENT.DEV, ENVIRONMENT.PROD)
          .default(ENVIRONMENT.DEV),
        PORT: Joi.number().default(3000),
        BASE_URL: Joi.string().required().default('/uploads/'),
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRATION_HOURS: Joi.number().default('1'),
        MYSQL_HOST: Joi.string().required(),
        MYSQL_PORT: Joi.number().default(3306),
        MYSQL_USERNAME: Joi.string().required(),
        MYSQL_ROOT_PASSWORD: Joi.string().required(),
        MYSQL_DATABASE: Joi.string().required(),
        THROTTLER_TTL_SECONDS: Joi.number().default(60000),
        THROTTLER_REQUESTS_LIMIT: Joi.number().default(20),
        API_SECRET: Joi.string().required(),
      }),
    }),
    LoggerModule.forRootAsync(PinoConfigAsync),
    TypeOrmModule.forRootAsync(TypeORMConfigAsync),
    ThrottlerModule.forRootAsync(ThrottlerConfigAsync),
    UserModule,
    RoleModule,
    PermissionModule,
    TagModule,
    ScreenshotModule,
    GameModule,
    CategoryModule,
    CollectionModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
  ],
})
export class AppModule {}
