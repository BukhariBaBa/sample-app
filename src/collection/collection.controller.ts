import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { CollectionService } from './collection.service';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { UpdateCollectionDto } from './dto/update-collection.dto';
import { ResponseHelper } from '../common/utils/response.helper';
import { Public } from '../common/decorators/public.decorator';

@Controller('collection')
export class CollectionController {
  constructor(private readonly collectionService: CollectionService) {}

  @Get()
  @Public()
  async findAll() {
    const collections = await this.collectionService.findAll();
    return ResponseHelper.success(
      collections,
      'Collections retrieved successfully',
    );
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const collection = await this.collectionService.findOne(id);
    return ResponseHelper.success(
      collection,
      'Collection retrieved successfully',
    );
  }

  @Post()
  async create(@Body() createCollectionDto: CreateCollectionDto) {
    const slug = await this.collectionService.generateSlug(
      createCollectionDto.title,
    );

    const collection = await this.collectionService.create({
      title: createCollectionDto.title,
      slug,
      description: createCollectionDto.description,
      metaTitle: createCollectionDto.meta_title,
      metaDescription: createCollectionDto.meta_description,
    });

    return ResponseHelper.created(
      collection,
      'Collection created successfully',
    );
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCollectionDto: UpdateCollectionDto,
  ) {
    const updateData: {
      title?: string;
      slug?: string;
      description?: string;
      metaTitle?: string;
      metaDescription?: string;
    } = {};

    if (updateCollectionDto.title) {
      updateData.title = updateCollectionDto.title;
      updateData.slug = await this.collectionService.generateSlug(
        updateCollectionDto.title,
      );
    }

    if (updateCollectionDto.description !== undefined) {
      updateData.description = updateCollectionDto.description;
    }

    if (updateCollectionDto.meta_title !== undefined) {
      updateData.metaTitle = updateCollectionDto.meta_title;
    }

    if (updateCollectionDto.meta_description !== undefined) {
      updateData.metaDescription = updateCollectionDto.meta_description;
    }

    const collection = await this.collectionService.update(id, updateData);
    return ResponseHelper.updated(
      collection,
      'Collection updated successfully',
    );
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.collectionService.remove(id);
    return ResponseHelper.deleted('Collection deleted successfully');
  }
}
