import type { Status } from './statuses';

export type WastePickup = {
  actualWeightKg?: number | null;
  assignedDriverId?: string | null;
  createdAt?: string;
  estimatedWeightKg: number;
  householdId?: string | null;
  id: string;
  metadata?: Record<string, unknown>;
  notes?: string | null;
  partnerId?: string | null;
  pickupWindow?: string | null;
  requestedBy: string;
  status: Status;
  updatedAt?: string;
  wasteType: string;
};
