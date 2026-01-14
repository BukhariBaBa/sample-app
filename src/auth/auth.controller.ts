import {
  Controller,
  Post,
  Get,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RegisterDto } from './dtos/register.dto';
import { ResponseHelper } from '../common/utils/response.helper';
import { User } from '../user/user.entity';
import type { AuthenticatedUser } from './auth.types';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    try {
      const result = await this.authService.register(
        registerDto.name,
        registerDto.email,
        registerDto.password,
        registerDto.role_id,
      );
      return ResponseHelper.created(result, 'User registered successfully');
    } catch (e) {
      Logger.error(e);
      throw new BadRequestException('Invalid params');
    }
  }

  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@CurrentUser() user: User) {
    const result = await this.authService.login(user);

    return ResponseHelper.success(
      {
        token: result.access_token,
        user: result.user,
      },
      'Login successful',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('verify')
  verify(@CurrentUser() user: AuthenticatedUser) {
    return ResponseHelper.success(user, 'Token verified successfully');
  }
}
