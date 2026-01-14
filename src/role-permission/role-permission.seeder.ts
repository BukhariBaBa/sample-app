import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DeepPartial } from 'typeorm';
import { Role } from '../role/role.entity';
import { PermissionService } from 'src/permission/permission.service';
import { Role as RoleEnum } from 'src/role/role.type';
import { Permission as PermissionEnum } from 'src/permission/permission.type';
import { RoleService } from 'src/role/role.service';

async function seedRolePermission() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const roleService = app.get(RoleService);
    const permissionService = app.get(PermissionService);
    const admin = await roleService.findOneBy({ name: RoleEnum.ADMIN }, [
      'permissions',
    ]);
    const manager = await roleService.findOneBy({ name: RoleEnum.MANAGER }, [
      'permissions',
    ]);
    const editor = await roleService.findOneBy({ name: RoleEnum.EDITOR }, [
      'permissions',
    ]);
    const viewer = await roleService.findOneBy({ name: RoleEnum.VIEWER }, [
      'permissions',
    ]);

    const allPermissions = await permissionService.findAll();

    if (admin) {
      admin.permissions = allPermissions;
    }

    if (manager) {
      const managerPermissions = [
        PermissionEnum.CATEGORY_CREATE,
        PermissionEnum.CATEGORY_UPDATE,
        PermissionEnum.CATEGORY_VIEW,
        PermissionEnum.COLLECTION_CREATE,
        PermissionEnum.COLLECTION_UPDATE,
        PermissionEnum.COLLECTION_VIEW,
        PermissionEnum.GAME_CREATE,
        PermissionEnum.GAME_UPDATE,
        PermissionEnum.GAME_VIEW,
      ];
      manager.permissions =
        await permissionService.filterPermission(managerPermissions);
    }

    if (editor) {
      const editorPermissions = [
        PermissionEnum.CATEGORY_CREATE,
        PermissionEnum.CATEGORY_VIEW,
        PermissionEnum.COLLECTION_CREATE,
        PermissionEnum.COLLECTION_VIEW,
        PermissionEnum.GAME_CREATE,
        PermissionEnum.GAME_VIEW,
      ];
      editor.permissions =
        await permissionService.filterPermission(editorPermissions);
    }

    if (viewer) {
      const viewerPermissions = [
        PermissionEnum.CATEGORY_VIEW,
        PermissionEnum.COLLECTION_VIEW,
        PermissionEnum.GAME_VIEW,
      ];
      viewer.permissions =
        await permissionService.filterPermission(viewerPermissions);
    }

    const rolePermissionToSave = [admin, manager, editor, viewer].filter(
      (r): r is Role => {
        return r != null;
      },
    );

    await roleService.create(rolePermissionToSave as DeepPartial<Role>);
  } catch (error) {
    console.error(
      '❌ Error seeding role-permission:',
      error instanceof Error ? error.message : error,
    );
    process.exit(1);
  } finally {
    await app.close();
  }
}
void seedRolePermission();
