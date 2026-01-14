import { Entity, Column, ManyToMany, JoinTable } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';
import { User } from '../user/user.entity';
import { Permission } from '../permission/permission.entity';
import { TextLength } from '../common/constants';

@Entity('role')
export class Role extends BaseEntity {
  @Column({ length: TextLength.SHORT, unique: true })
  name: string;

  @Column({ length: TextLength.STANDARD, nullable: true })
  description: string;

  @ManyToMany(
    () => {
      return User;
    },
    (user) => {
      return user.role;
    },
  )
  users: User[];

  @ManyToMany(
    () => {
      return Permission;
    },
    (permission) => {
      return permission.roles;
    },
  )
  @JoinTable({
    name: 'role_permission',
    joinColumn: { name: 'role_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'permission_id', referencedColumnName: 'id' },
  })
  permissions: Permission[];
}
