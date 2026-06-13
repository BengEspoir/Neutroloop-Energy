import type { Role } from '@neutroloop/shared';

export type AuthenticatedUser = {
  appMetadata: Record<string, unknown>;
  email: string | null;
  id: string;
  role: Role;
  userMetadata: Record<string, unknown>;
};

export type AuthenticatedRequest = {
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  params?: Record<string, string>;
  query?: Record<string, string | string[] | undefined>;
  user?: AuthenticatedUser;
};

export const apiRoleValues = [
  'household',
  'partner',
  'driver',
  'station_manager',
  'admin',
  'super_admin',
] as const satisfies readonly Role[];

const apiRoleSet = new Set<string>(apiRoleValues);

export function resolveApiRole(value: unknown): Role {
  if (typeof value === 'string' && apiRoleSet.has(value)) {
    return value as Role;
  }

  return 'household';
}

export function isAdminRole(role: Role) {
  return role === 'admin' || role === 'super_admin';
}
