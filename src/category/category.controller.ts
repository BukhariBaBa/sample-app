import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dtos/create-category.dto';
import { UpdateCategoryDto } from './dtos/update-category.dto';
import { ResponseHelper } from '../common/utils/response.helper';
import { Public } from '../common/decorators/public.decorator';
import type { MulterFile } from './category.types';
import { CategoryThumbUploadMulterConfig } from './config/category.multer.config';
import { Logger } from 'nestjs-pino';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Permission } from 'src/permission/permission.type';

@Controller('category')
export class CategoryController {
  constructor(
    private readonly categoryService: CategoryService,
    private readonly logger: Logger,
  ) {}

  @Get()
  @Permissions(Permission.CATEGORY_VIEW)
  async findAll() {
    const categories = await this.categoryService.findAll();
    return ResponseHelper.success(
      categories,
      'Categories retrieved successfully',
    );
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const category = await this.categoryService.findOne(id);
    return ResponseHelper.success(category, 'Category retrieved successfully');
  }

  @Post()
  @UseInterceptors(FileInterceptor('thumb', CategoryThumbUploadMulterConfig))
  async create(
    @UploadedFile() _file: MulterFile,
    @Body() createCategoryDto: CreateCategoryDto,
  ) {
    const slug = await this.categoryService.generateSlug(
      createCategoryDto.title,
    );

    const category = await this.categoryService.create({
      title: createCategoryDto.title,
      slug,
      description: createCategoryDto.description,
      metaTitle: createCategoryDto.meta_title,
      metaDescription: createCategoryDto.meta_description,
    });

    // TODO: If file exists, upload to S3 with key: category/thumb/${category.id}.png

    return ResponseHelper.created(category, 'Category created successfully');
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('thumb', CategoryThumbUploadMulterConfig))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() _file: MulterFile,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    const updateData: {
      title?: string;
      slug?: string;
      description?: string;
      metaTitle?: string;
      metaDescription?: string;
    } = {};

    if (updateCategoryDto.title) {
      updateData.title = updateCategoryDto.title;
      updateData.slug = await this.categoryService.generateSlug(
        updateCategoryDto.title,
      );
    }

    if (updateCategoryDto.description !== undefined) {
      updateData.description = updateCategoryDto.description;
    }

    if (updateCategoryDto.meta_title !== undefined) {
      updateData.metaTitle = updateCategoryDto.meta_title;
    }

    if (updateCategoryDto.meta_description !== undefined) {
      updateData.metaDescription = updateCategoryDto.meta_description;
    }

    // TODO: If file exists, upload to S3 with key: category/thumb/${id}.png

    const category = await this.categoryService.update(id, updateData);
    return ResponseHelper.updated(category, 'Category updated successfully');
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.categoryService.remove(id);
    return ResponseHelper.deleted('Category deleted successfully');
  }
}
