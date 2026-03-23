export enum DeliveryStatus {
  CREATED = 'CREATED',
  CONFIRMED = 'CONFIRMED',
  PACKED = 'PACKED',
  DISPATCHED = 'DISPATCHED',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED',
}

export interface Address {
  id?: string;
  userId?: string;
  label: string;
  fullName: string;
  mobile: string;
  addressLine: string;
  city: string;
  pincode: string;
  state: string;
  isDefault: boolean;
  createdAt?: any;
}

export interface OrderTimeline {
  status: string;
  timestamp: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface DeliveryOrder {
  id?: string;
  userId: string;
  assetName: string;
  assetWeight: string;
  assetPurity: string;
  assetPrice: number;
  deliveryFee: number;
  insuranceFee: number;
  grandTotal: number;
  address: Address;
  status: DeliveryStatus;
  estimatedArrival: string;
  trackingId: string;
  courier: string;
  timeline: OrderTimeline[];
  createdAt?: any;
}
