import type { Role } from './roles';
import type { Status } from './statuses';

export type UserProfile = {
  address?: Record<string, unknown>;
  createdAt?: string;
  email: string;
  fullName?: string | null;
  id: string;
  phone?: string | null;
  role: Role;
  status: Status;
  updatedAt?: string;
};

export type AuthResponse = {
  profile: UserProfile | null;
  session: unknown;
  user: {
    email: string | null;
    id: string;
    role: Role;
  };
};
