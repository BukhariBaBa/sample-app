import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AbstractService } from '../common/services/abstract.service';
import { User } from './user.entity';
import { RoleService } from 'src/role/role.service';

@Injectable()
export class UserService extends AbstractService<User> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly roleService: RoleService,
  ) {
    super(userRepository);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findOneBy({ email }, ['role']);
  }

  async findWithRoles(id: number): Promise<User> {
    return this.findOne(id, ['role']);
  }

  async findActiveUsers(): Promise<User[]> {
    return this.findAll({
      where: { isActive: true },
    });
  }
}
