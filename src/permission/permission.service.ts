import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { AbstractService } from '../common/services/abstract.service';
import { Permission } from './permission.entity';

@Injectable()
export class PermissionService extends AbstractService<Permission> {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {
    super(permissionRepository);
  }

  async findByName(name: string): Promise<Permission | null> {
    return this.findOneBy({ name });
  }

  async createMany(data: DeepPartial<Permission>[]) {
    await this.permissionRepository
      .createQueryBuilder()
      .insert()
      .values(data)
      .orIgnore()
      .execute();
  }

  async filterPermission(permissions: string[]): Promise<Permission[]> {
    const allPermissions = await this.permissionRepository.find();
    return allPermissions.filter((p) => {
      return permissions.includes(p.name);
    });
  }
}
