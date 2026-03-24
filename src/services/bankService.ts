export interface BankAccount {
  id: string;
  bankName: string;
  accountNumberMasked: string;
  availableBalance: number;
}

// In-memory mock simulating DB record
let _mockBankLedger: BankAccount = {
  id: 'bank_9218_def',
  bankName: 'HDFC Bank',
  accountNumberMasked: '•••• 4821',
  availableBalance: 125000.00,
};

export const bankService = {
  getLinkedAccount: async (): Promise<BankAccount> => {
    return { ..._mockBankLedger };
  },

  creditAccount: async (accountId: string, amount: number): Promise<void> => {
    if (accountId !== _mockBankLedger.id) {
      throw new Error('Bank account not found');
    }
    // Simulate external bank settlement logic
    _mockBankLedger.availableBalance += amount;
  },

  getBankLedgerSync: (): BankAccount => {
    return { ..._mockBankLedger };
  }
};
