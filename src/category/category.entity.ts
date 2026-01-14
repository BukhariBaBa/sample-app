import { Entity, Column, ManyToMany, UpdateDateColumn } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';
import { Game } from '../game/game.entity';
import { TextLength } from '../common/constants';

@Entity('category')
export class Category extends BaseEntity {
  @Column({ length: TextLength.STANDARD })
  title: string;

  @Column({ length: TextLength.STANDARD, unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: TextLength.STANDARD, nullable: true, name: 'meta_title' })
  metaTitle: string;

  @Column({ length: TextLength.LONG, nullable: true, name: 'meta_description' })
  metaDescription: string;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;

  @ManyToMany(
    () => {
      return Game;
    },
    (game) => {
      return game.categories;
    },
  )
  games: Game[];

  get thumb(): string {
    return `${process.env.BASE_URL}/category/thumb/${this.id}.png`;
  }
}
