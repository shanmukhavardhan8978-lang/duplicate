export type MetalType = 'GOLD' | 'SILVER';

export interface WalletBalances {
  gold: number;
  silver: number;
}

// In-memory mock replacing static component mocks
let _balances: WalletBalances = {
  gold: 42850.20,
  silver: 18420.75,
};

type Listener = (balances: WalletBalances) => void;
const listeners = new Set<Listener>();

export const walletService = {
  getBalances: async (): Promise<WalletBalances> => {
    // Simulate network delay
    return { ..._balances };
  },

  getBalancesSync: (): WalletBalances => {
    return { ..._balances };
  },

  updateBalances: (updates: Partial<WalletBalances>) => {
    _balances = { ..._balances, ...updates };
    listeners.forEach((listener) => listener({ ..._balances }));
  },

  deductFromMetal: (metal: MetalType, amount: number) => {
    const key = metal.toLowerCase() as keyof WalletBalances;
    if (_balances[key] < amount) {
      throw new Error('Insufficient balance');
    }
    _balances[key] -= amount;
    listeners.forEach((listener) => listener({ ..._balances }));
  },

  subscribe: (listener: Listener) => {
    listeners.add(listener);
    // Return current state immediately upon subscription
    listener({ ..._balances });
    return () => {
      listeners.delete(listener);
    };
  },
};
