import { Injectable } from '@nestjs/common';
import { AbstractService } from '../common/services/abstract.service';
import { Role } from './role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';

@Injectable()
export class RoleService extends AbstractService<Role> {
  constructor(
    @InjectRepository(Role) private readonly roleRepository: Repository<Role>,
  ) {
    super(roleRepository);
  }

  createMany(data: DeepPartial<Role>[]) {
    this.roleRepository.createQueryBuilder().insert().values(data).orIgnore();
  }

  async getPermissionsFromRole(roleId: number) {
    const role = await this.findOne(roleId, ['permissions']);

    const permissions = role.permissions.map((rp) => {
      return rp.name;
    });

    const uniquePermissions = [...new Set(permissions)];

    return uniquePermissions;
  }
}
