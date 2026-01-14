import { BaseEntity } from '../common/entities/base.entity';
import {
  Column,
  Entity,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';
import { User } from '../user/user.entity';
import { Tag } from '../tag/tag.entity';
import { Screenshot } from '../screenshot/screenshot.entity';
import { Category } from '../category/category.entity';
import { Collection } from '../collection/collection.entity';
import { TextLength } from '../common/constants';

@Entity('game')
export class Game extends BaseEntity {
  @Column({ length: TextLength.STANDARD })
  title: string;

  @Column({ length: TextLength.STANDARD, unique: true })
  slug: string;

  @Column({ length: TextLength.LONG, name: 'short_description' })
  shortDescription: string;

  @Column({ type: 'text', name: 'long_description' })
  longDescription: string;

  @Column({ length: TextLength.STANDARD, name: 'meta_title' })
  metaTitle: string;

  @Column({ length: TextLength.STANDARD, name: 'meta_description' })
  metaDescription: string;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => {
    return User;
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToMany(
    () => {
      return Tag;
    },
    (tag) => {
      return tag.games;
    },
  )
  @JoinTable({
    name: 'game_tag',
    joinColumn: { name: 'game_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' },
  })
  tags: Tag[];

  @OneToMany(
    () => {
      return Screenshot;
    },
    (screenshot) => {
      return screenshot.game;
    },
  )
  screenshots: Screenshot[];

  @ManyToMany(
    () => {
      return Category;
    },
    (category) => {
      return category.games;
    },
  )
  @JoinTable({
    name: 'game_category',
    joinColumn: { name: 'game_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'category_id', referencedColumnName: 'id' },
  })
  categories: Category[];

  @ManyToMany(
    () => {
      return Collection;
    },
    (collection) => {
      return collection.games;
    },
  )
  @JoinTable({
    name: 'game_collection',
    joinColumn: { name: 'game_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'collection_id', referencedColumnName: 'id' },
  })
  collections: Collection[];

  get gameUrl(): string {
    // TODO: implement this somewhere nice
    return `${process.env.BASE_URL}/games/${this.slug}`;
  }

  get thumbnailUrl(): string {
    // TODO: implement this somewhere nice, ignored thumbnail sizes for now
    return `${process.env.BASE_URL}/games/thumbs/${this.slug}.png`;
  }
}
