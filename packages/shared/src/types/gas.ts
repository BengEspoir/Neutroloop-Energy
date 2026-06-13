import type { Status } from './statuses';

export type GasInventoryItem = {
  createdAt?: string;
  cylinderSizeKg: number;
  id: string;
  metadata?: Record<string, unknown>;
  plantId?: string | null;
  productName: string;
  quantityAvailable: number;
  quantityReserved: number;
  stationId?: string | null;
  status: Status;
  updatedAt?: string;
};
