export const roles = {
  household: 'household',
  partner: 'partner',
  driver: 'driver',
  stationManager: 'station_manager',
  admin: 'admin',
  superAdmin: 'super_admin'
} as const;

export type Role = (typeof roles)[keyof typeof roles];
