import {
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
  MinLength,
} from 'class-validator';

export class UpdateGameDto {
  @IsString()
  @MinLength(1)
  @IsOptional()
  title?: string;

  @IsString()
  @MinLength(1)
  @IsOptional()
  short_description?: string;

  @IsString()
  @MinLength(1)
  @IsOptional()
  long_description?: string;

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
