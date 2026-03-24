import { walletService, MetalType } from './walletService';
import { bankService } from './bankService';
import { transactionService } from './transactionService';

export interface WithdrawPayload {
  metalType: MetalType;
  requestedAmount: number;
  charges: number;
  receivableAmount: number;
  bankAccountId: string;
}

export const withdrawService = {
  processWithdrawal: async (payload: WithdrawPayload) => {
    const { metalType, requestedAmount, charges, receivableAmount, bankAccountId } = payload;

    if (requestedAmount <= 0) {
      throw new Error('Withdrawal amount must be greater than zero.');
    }

    // 1. Validate Balance
    const currentBalances = await walletService.getBalances();
    const balanceKey = metalType.toLowerCase() as keyof typeof currentBalances;
    if (currentBalances[balanceKey] < requestedAmount) {
      throw new Error('Insufficient balance.');
    }

    // 2. Validate Bank
    const bankAccount = await bankService.getLinkedAccount();
    if (bankAccount.id !== bankAccountId) {
      throw new Error('Invalid bank account linked.');
    }

    // Simulate backend processing delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      // 3. Deduct from Wallet
      walletService.deductFromMetal(metalType, requestedAmount);

      // 4. Credit Bank Ledger
      await bankService.creditAccount(bankAccountId, receivableAmount);

      // 5. Create Transaction Record
      const tx = await transactionService.createTransaction({
        type: 'withdrawal',
        metalType,
        grossAmount: requestedAmount,
        charges,
        netAmount: receivableAmount,
        accountId: bankAccountId,
        status: 'completed',
      });

      return {
        success: true,
        transaction: tx,
      };
    } catch (error: any) {
      // In a real backend, we would do a standard rollback of database transactions here
      throw new Error('Failed to process withdrawal: ' + error.message);
    }
  }
};
