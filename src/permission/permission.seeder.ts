import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { PermissionService } from './permission.service';
import { Permission } from './permission.type';
const PERMISSION_SEEDER_DATA = [
  {
    name: Permission.CATEGORY_CREATE,
    description: 'Create category',
  },
  {
    name: Permission.CATEGORY_UPDATE,
    description: 'Update category',
  },
  {
    name: Permission.CATEGORY_VIEW,
    description: 'View category',
  },
  {
    name: Permission.CATEGORY_DELETE,
    description: 'Delete category',
  },
  {
    name: Permission.COLLECTION_CREATE,
    description: 'Create collection',
  },
  {
    name: Permission.COLLECTION_UPDATE,
    description: 'Update collection',
  },
  {
    name: Permission.COLLECTION_VIEW,
    description: 'View collection',
  },
  {
    name: Permission.COLLECTION_DELETE,
    description: 'Delete collection',
  },
  {
    name: Permission.GAME_CREATE,
    description: 'Create game',
  },
  {
    name: Permission.GAME_UPDATE,
    description: 'Update game',
  },
  {
    name: Permission.GAME_VIEW,
    description: 'View game',
  },
  {
    name: Permission.GAME_DELETE,
    description: 'Delete game',
  },
];
async function seedPermission() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const permissionService = app.get(PermissionService);
    await permissionService.createMany(PERMISSION_SEEDER_DATA);
  } catch (error) {
    console.error(
      '❌ Error seeding permission:',
      error instanceof Error ? error.message : error,
    );
    process.exit(1);
  } finally {
    await app.close();
  }
}
void seedPermission();
