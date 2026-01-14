import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { ResponseHelper } from '../common/utils/response.helper';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../auth/auth.types';
import { SignatureGuard } from '../common/guards/signature.guard';

@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Get()
  @Public()
  @UseGuards(ThrottlerGuard, SignatureGuard)
  async findAll() {
    const games = await this.gameService.findAll();
    return ResponseHelper.success(games, 'Games retrieved successfully');
  }

  @Get(':id')
  @Public()
  @UseGuards(ThrottlerGuard, SignatureGuard)
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const game = await this.gameService.findOneWithRelations(id);
    return ResponseHelper.success(game, 'Game retrieved successfully');
  }

  @Post()
  async create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() createGameDto: CreateGameDto,
  ) {
    const slug = await this.gameService.generateSlug(createGameDto.title);

    const game = await this.gameService.create({
      title: createGameDto.title,
      slug,
      shortDescription: createGameDto.short_description,
      longDescription: createGameDto.long_description,
      metaTitle: createGameDto.meta_title,
      metaDescription: createGameDto.meta_description,
      user: { id: user.id },
      tags: createGameDto.tag_ids?.map((id) => {
        return { id };
      }),
      categories: createGameDto.category_ids?.map((id) => {
        return { id };
      }),
      collections: createGameDto.collection_ids?.map((id) => {
        return { id };
      }),
    });

    return ResponseHelper.created(game, 'Game created successfully');
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGameDto: UpdateGameDto,
  ) {
    const updateData: {
      title?: string;
      slug?: string;
      shortDescription?: string;
      longDescription?: string;
      metaTitle?: string;
      metaDescription?: string;
      tags?: { id: number }[];
      categories?: { id: number }[];
      collections?: { id: number }[];
    } = {};

    if (updateGameDto.title) {
      updateData.title = updateGameDto.title;
      updateData.slug = await this.gameService.generateSlug(
        updateGameDto.title,
      );
    }

    if (updateGameDto.short_description !== undefined) {
      updateData.shortDescription = updateGameDto.short_description;
    }

    if (updateGameDto.long_description !== undefined) {
      updateData.longDescription = updateGameDto.long_description;
    }

    if (updateGameDto.meta_title !== undefined) {
      updateData.metaTitle = updateGameDto.meta_title;
    }

    if (updateGameDto.meta_description !== undefined) {
      updateData.metaDescription = updateGameDto.meta_description;
    }

    if (updateGameDto.tag_ids !== undefined) {
      updateData.tags = updateGameDto.tag_ids.map((id) => {
        return { id };
      });
    }

    if (updateGameDto.category_ids !== undefined) {
      updateData.categories = updateGameDto.category_ids.map((id) => {
        return { id };
      });
    }

    if (updateGameDto.collection_ids !== undefined) {
      updateData.collections = updateGameDto.collection_ids.map((id) => {
        return {
          id,
        };
      });
    }

    const game = await this.gameService.update(id, updateData);
    return ResponseHelper.updated(game, 'Game updated successfully');
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.gameService.remove(id);
    return ResponseHelper.deleted('Game deleted successfully');
  }
}
