import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AbstractService } from '../common/services/abstract.service';
import { Collection } from './collection.entity';

@Injectable()
export class CollectionService extends AbstractService<Collection> {
  constructor(
    @InjectRepository(Collection)
    private readonly collectionRepository: Repository<Collection>,
  ) {
    super(collectionRepository);
  }

  async generateSlug(title: string): Promise<string> {
    let slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    const existingCollection = await this.findOneBy({ slug });
    if (existingCollection) {
      slug += `-${Date.now()}`;
    }

    return slug;
  }
}
