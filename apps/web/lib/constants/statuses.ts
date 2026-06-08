export const statuses = {
  pending: 'pending',
  active: 'active',
  completed: 'completed',
  cancelled: 'cancelled'
} as const;

export type Status = (typeof statuses)[keyof typeof statuses];
