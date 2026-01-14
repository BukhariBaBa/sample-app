import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';
import { Game } from '../game/game.entity';
import { TextLength } from '../common/constants';

@Entity('screenshot')
export class Screenshot extends BaseEntity {
  @Column({ type: 'varchar', length: TextLength.STANDARD })
  filename: string;

  @Column({ type: 'int', name: 'display_order' })
  displayOrder: number;

  @Column({ type: 'varchar', length: TextLength.STANDARD, nullable: true })
  caption: string;

  @ManyToOne(
    () => {
      return Game;
    },
    (game) => {
      return game.screenshots;
    },
  )
  @JoinColumn({ name: 'game_id' })
  game: Game;
}
