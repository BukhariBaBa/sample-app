import {
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
  MinLength,
} from 'class-validator';

export class CreateGameDto {
  @IsString()
  @MinLength(1)
  title: string;

  @IsString()
  @MinLength(1)
  short_description: string;

  @IsString()
  @MinLength(1)
  long_description: string;

  @IsString()
  @IsOptional()
  meta_title?: string;

  @IsString()
  @IsOptional()
  meta_description?: string;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  tag_ids?: number[];

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  category_ids?: number[];

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  collection_ids?: number[];
}
