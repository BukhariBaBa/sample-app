import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { RoleService } from './role.service';
import { Role } from './role.type';
const ROLE_SEEDER_DATA = [
  {
    name: Role.ADMIN,
    description: 'Administrator Role',
  },
  {
    name: Role.MANAGER,
    description: 'Manager Role',
  },
  {
    name: Role.EDITOR,
    description: 'Editor Role',
  },
  {
    name: Role.VIEWER,
    description: 'Viewer Role',
  },
];
async function seedRole() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const roleService = app.get(RoleService);
    roleService.createMany(ROLE_SEEDER_DATA);
  } catch (error) {
    console.error(
      '❌ Error seeding roles:',
      error instanceof Error ? error.message : error,
    );
    process.exit(1);
  } finally {
    await app.close();
  }
}

void seedRole();
