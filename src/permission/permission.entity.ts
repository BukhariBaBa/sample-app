import { Entity, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';
import { Role } from '../role/role.entity';
import { TextLength } from '../common/constants';

@Entity('permission')
export class Permission extends BaseEntity {
  @Column({ length: TextLength.SHORT, unique: true })
  name: string;

  @Column({ length: TextLength.STANDARD, nullable: true })
  description: string;

  @ManyToMany(() => Role, (role) => role.permissions)
  roles: Role[];
}
