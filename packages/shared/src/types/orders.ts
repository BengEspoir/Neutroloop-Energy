import type { Status } from './statuses';

export type GasOrder = {
  createdAt?: string;
  customerId: string;
  deliveryAddress?: Record<string, unknown>;
  id: string;
  inventoryItemId?: string | null;
  metadata?: Record<string, unknown>;
  quantity: number;
  stationId?: string | null;
  status: Status;
  updatedAt?: string;
};

export type PaymentRecord = {
  amount: number;
  currency: string;
  gasOrderId?: string | null;
  id: string;
  provider: 'internal_record' | string;
  providerReference?: string | null;
  status: Status;
  userId: string;
};
