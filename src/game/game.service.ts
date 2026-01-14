import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AbstractService } from '../common/services/abstract.service';
import { Game } from './game.entity';

@Injectable()
export class GameService extends AbstractService<Game> {
  constructor(
    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,
  ) {
    super(gameRepository);
  }

  async generateSlug(title: string): Promise<string> {
    let slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    const existingGame = await this.findOneBy({ slug });
    if (existingGame) {
      slug += `-${Date.now()}`;
    }

    return slug;
  }

  async findOneWithRelations(id: number): Promise<Game> {
    return this.findOne(id, [
      'user',
      'tags',
      'screenshots',
      'categories',
      'collections',
    ]);
  }
}
