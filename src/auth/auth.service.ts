import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../user/user.entity';
import { UserService } from '../user/user.service';
import { RoleService } from 'src/role/role.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly jwtService: JwtService,
    private readonly dataSource: DataSource,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.userService.findByEmail(email);

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  async login(user: User) {
    const permissions = await this.roleService.getPermissionsFromRole(
      user.role.id,
    );
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role.name,
      permissions,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  async register(
    name: string,
    email: string,
    password: string,
    roleId: number,
  ) {
    const existingUser = await this.userService.findByEmail(email);

    if (existingUser) {
      throw new UnauthorizedException('Email already registered');
    }

    const hashedPassword = await this.hashPassword(password);

    const role = await this.roleService.findOneBy({ id: roleId });
    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return this.dataSource.transaction(async (manager) => {
      const user = manager.create(User, {
        name,
        email,
        password: hashedPassword,
        role: role,
      });

      const savedUser = await manager.save(User, user);
      return {
        message: 'User created successfully',
        userId: savedUser.id,
      };
    });
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }
}
