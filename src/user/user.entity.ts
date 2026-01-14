import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';
import { Role } from '../role/role.entity';
import { TextLength } from '../common/constants';

@Entity('user')
export class User extends BaseEntity {
  @Column({ length: TextLength.SHORT })
  name: string;

  @Column({ length: TextLength.MODERATE, unique: true })
  email: string;

  @Column({ length: TextLength.STANDARD })
  password: string;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @ManyToOne(() => Role, { eager: true })
  @JoinColumn({ name: 'role_id' })
  role: Role;
}
