import { addDocument, getDocumentById, getCollection } from './firestoreService';
import { Address, DeliveryOrder, DeliveryStatus } from '../types/firebase';
import { query as firestoreQuery, where as firestoreWhere, getDocs as firestoreGetDocs } from 'firebase/firestore';
import { db } from './firebase';

export interface DeliveryOption {
  id: string;
  title: string;
  description: string;
  fee: number;
}

export const getDeliveryOptions = (): DeliveryOption[] => [
  {
    id: 'vault',
    title: 'Keep in Secure Vault',
    description: 'Most secure option. Your assets stay in our insured grade-1 vaults.',
    fee: 0,
  },
  {
    id: 'doorstep',
    title: 'Doorstep Delivery',
    description: 'We dispatch your assets via insured logistics to your address.',
    fee: 150,
  },
];

export const getSavedAddresses = async (userId: string): Promise<Address[]> => {
  try {
    const q = firestoreQuery(getCollection('addresses'), firestoreWhere('userId', '==', userId));
    const querySnapshot = await firestoreGetDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Address));
  } catch (error) {
    console.error('Error fetching saved addresses:', error);
    throw error;
  }
};

export const createAddress = async (userId: string, payload: Partial<Address>): Promise<Address> => {
  try {
    const addressData = {
      ...payload,
      userId,
      isDefault: payload.isDefault ?? false,
    };
    return await addDocument('addresses', addressData) as Address;
  } catch (error) {
    console.error('Error creating address:', error);
    throw error;
  }
};

export const createDeliveryOrder = async (userId: string, payload: Partial<DeliveryOrder>): Promise<DeliveryOrder> => {
  try {
    const orderData = {
      ...payload,
      userId,
      status: DeliveryStatus.CREATED,
      timeline: [
        { status: 'Order Confirmed', timestamp: new Date().toLocaleString(), isCompleted: true, isCurrent: true },
        { status: 'Packed', timestamp: 'Pending', isCompleted: false, isCurrent: false },
        { status: 'Shipped', timestamp: 'Pending', isCompleted: false, isCurrent: false },
        { status: 'Out for Delivery', timestamp: 'Pending', isCompleted: false, isCurrent: false },
        { status: 'Delivered', timestamp: 'Pending', isCompleted: false, isCurrent: false },
      ],
    };
    return await addDocument('deliveryOrders', orderData) as DeliveryOrder;
  } catch (error) {
    console.error('Error creating delivery order:', error);
    throw error;
  }
};

export const getDeliveryOrderById = async (orderId: string): Promise<DeliveryOrder> => {
  try {
    return await getDocumentById('deliveryOrders', orderId) as DeliveryOrder;
  } catch (error) {
    console.error('Error fetching delivery order:', error);
    throw error;
  }
};

// Internal utility for fee calculations (can be moved to a pricing service if preferred)
export const calculateDeliveryFees = (assetPrice: number, mode: 'vault' | 'doorstep') => {
  const deliveryFee = mode === 'doorstep' ? 150 : 0;
  const insuranceFee = 0; // Free insurance as per current business logic
  return {
    deliveryFee,
    insuranceFee,
    grandTotal: assetPrice + deliveryFee + insuranceFee,
  };
};
