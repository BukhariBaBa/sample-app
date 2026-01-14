import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { PERMISSION_KEY } from '../../common/decorators/permissions.decorator';
import { AuthenticatedRequest } from '../auth.types';
import { Permission as PermissionEnum } from 'src/permission/permission.type';
export type Permission = (typeof PermissionEnum)[keyof typeof PermissionEnum];

@Injectable()
export class PermissionsGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflectPermissions(context);

    if (requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const user = request.user;

    return requiredPermissions.every((permission) => {
      return user.permissions.includes(permission);
    });
  }

  private reflectPermissions(context: ExecutionContext): Permission[] {
    const permissions = Reflect.getMetadata(
      PERMISSION_KEY,
      context.getHandler(),
    ) as Permission[] | undefined;

    return permissions ?? [];
  }
}
