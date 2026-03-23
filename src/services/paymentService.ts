export interface PaymentMethod {
  id: string;
  name: string;
  iconType: 'upi' | 'card' | 'bank' | 'wallet';
  description?: string;
}

export interface PurchasePayload {
  metalType: 'GOLD' | 'SILVER';
  amount: number;
  grams: number;
  ratePerGram: number;
  gst: number;
  totalPayable: number;
  deliveryType: 'vault' | 'delivery';
  paymentMethodId?: string;
}

export interface PaymentIntentResponse {
  clientSecret: string;
  intentId: string;
  status: 'requires_payment_method' | 'processing' | 'succeeded';
}

const mockDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getPaymentMethods = async (): Promise<PaymentMethod[]> => {
  await mockDelay(600); // Simulate network
  return [
    {
      id: 'upi_1',
      name: 'Google Pay / PhonePe',
      iconType: 'upi',
      description: 'Zero transaction fees',
    },
    {
      id: 'card_1',
      name: 'Credit / Debit Card',
      iconType: 'card',
      description: 'Visa, Mastercard, RuPay',
    },
    {
      id: 'net_1',
      name: 'Net Banking',
      iconType: 'bank',
      description: 'HDFC, SBI, ICICI & more',
    },
  ];
};

export const createPaymentIntent = async (payload: PurchasePayload): Promise<PaymentIntentResponse> => {
  await mockDelay(800);
  console.log('[paymentService] Created Payment Intent for', payload);
  return {
    clientSecret: 'mock_sk_' + Math.random().toString(36).substring(7),
    intentId: 'pi_' + Date.now().toString(),
    status: 'requires_payment_method',
  };
};

export const confirmPayment = async (intentId: string, methodId: string): Promise<boolean> => {
  await mockDelay(1500); // Simulate processing time
  console.log(`[paymentService] Confirmed Payment ${intentId} via ${methodId}`);
  // In a real app we'd handle Stripe/Razorpay SDK confirmation here.
  // For now, always succeed.
  return true;
};

export const createPurchaseOrder = async (payload: PurchasePayload, intentId: string): Promise<{ orderId: string, status: string }> => {
  await mockDelay(700);
  console.log('[paymentService] Saved Order to Backend', payload, intentId);
  return {
    orderId: 'ORD-SLV' + Math.floor(100000 + Math.random() * 900000),
    status: 'completed'
  };
};
