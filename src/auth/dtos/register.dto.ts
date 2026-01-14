import { IsEmail, IsString, MinLength, IsNumber } from 'class-validator';
import { MIN_NAME_LENGTH, MIN_PASSWORD_LENGTH } from '../auth.types';

export class RegisterDto {
  @IsString()
  @MinLength(MIN_NAME_LENGTH)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(MIN_PASSWORD_LENGTH)
  password: string;

  @IsNumber()
  role_id: number;
}
