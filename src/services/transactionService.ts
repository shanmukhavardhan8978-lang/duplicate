export interface TransactionRecord {
  id: string;
  type: 'withdrawal' | 'deposit' | 'buy' | 'sell';
  metalType?: 'GOLD' | 'SILVER';
  grossAmount: number;
  charges: number;
  netAmount: number;
  accountId?: string;
  status: 'processing' | 'completed' | 'failed';
  createdAt: string;
}

const _transactions: TransactionRecord[] = [];

export const transactionService = {
  createTransaction: async (payload: Omit<TransactionRecord, 'id' | 'createdAt'>): Promise<TransactionRecord> => {
    const newTx: TransactionRecord = {
      ...payload,
      id: `tx_${Math.random().toString(36).substring(2, 10)}`,
      createdAt: new Date().toISOString(),
    };
    
    _transactions.unshift(newTx);
    return newTx;
  },

  getHistory: async (): Promise<TransactionRecord[]> => {
    return [..._transactions];
  }
};
