import { Entity, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';
import { Game } from '../game/game.entity';
import { TextLength } from '../common/constants';

@Entity('tag')
export class Tag extends BaseEntity {
  @Column({ length: TextLength.SHORT, unique: true })
  name: string;

  @Column({ length: TextLength.SHORT, unique: true })
  slug: string;

  @ManyToMany(
    () => {
      return Game;
    },
    (game) => {
      return game.tags;
    },
  )
  games: Game[];
}
