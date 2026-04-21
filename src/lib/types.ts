export type UserRole = 'admin' | 'mse';

export interface User {
  id: string;
  email: string;
  password?: string;
  role: UserRole;
  businessName?: string;
  gstNumber?: string;
}

export interface Item {
  id: string;
  itemName: string;
  totalQuantity: number;
  remainingQuantity: number;
  qualitySpecs: string;
  completionTimeDays: number;
  pricePerUnit: number;
  isActive: boolean;
  visibleToMSEs: string[]; // User IDs, empty means all
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'pending' | 'approved' | 'rejected' | 'completed';

export interface Order {
  id: string;
  itemId: string;
  itemName: string;
  mseId: string;
  mseName: string;
  quantity: number;
  priceAtOrder: number;
  status: OrderStatus;
  completionDeadline: string;
  qualitySpecsSnapshot: string;
  createdAt: string;
  updatedAt: string;
}