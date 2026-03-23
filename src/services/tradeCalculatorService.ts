export const amountToGrams = (amount: number, pricePerGram: number): number => {
  if (!pricePerGram || pricePerGram <= 0) return 0;
  return amount / pricePerGram;
};

export const gramsToAmount = (grams: number, pricePerGram: number): number => {
  return grams * pricePerGram;
};

export const calculateCharges = (currentValue: number, metalType: 'GOLD' | 'SILVER'): number => {
  // Mock standard handling/tax charge, e.g. flat fee or percentage
  return currentValue * 0.01;
};

export const calculateReceivable = (currentValue: number, charges: number): number => {
  return currentValue - charges;
};

export const calculateTax = (amount: number, taxRate: number = 0.03): number => {
  return amount * taxRate;
};

export const calculateTotalPayable = (amount: number, gst: number, fees: number = 0): number => {
  return amount + gst + fees;
};

export const formatCurrency = (value: number | string): string => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '₹0.00';
  return '₹' + num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const formatWeight = (value: number | string): string => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '0.00 gm';
  return num.toFixed(2) + ' gm';
};
