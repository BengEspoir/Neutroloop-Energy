import { SetMetadata } from '@nestjs/common';
import type { Role } from '@neutroloop/shared';

export const ROLES_KEY = 'roles';

export function Roles(...roles: Role[]) {
  return SetMetadata(ROLES_KEY, roles);
}
