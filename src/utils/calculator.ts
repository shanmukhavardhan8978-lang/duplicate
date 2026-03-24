export const CALCULATOR_CONSTANTS = {
  GOLD_EXPECTED_RETURN: 14, // 14% annual
  SILVER_EXPECTED_RETURN: 14, // 14% annual
};

export const calculateLumpSumMaturity = (amount: number, months: number, annualRatePercent: number) => {
  if (!amount || amount <= 0 || !months || months <= 0) return amount || 0;
  const monthlyRate = annualRatePercent / 12 / 100;
  return amount * Math.pow(1 + monthlyRate, months);
};

export const calculateSipMaturity = (monthlyAmount: number, months: number, annualRatePercent: number) => {
  if (!monthlyAmount || monthlyAmount <= 0 || !months || months <= 0) return 0;
  const monthlyRate = annualRatePercent / 12 / 100;
  return monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
};

export const calculateEstimatedProfit = (maturityValue: number, totalInvested: number) => {
  return Math.max(0, maturityValue - totalInvested);
};

export const calculateMetalQuantity = (totalInvested: number, pricePerGram: number) => {
  if (!pricePerGram || pricePerGram <= 0) return 0;
  return totalInvested / pricePerGram;
};

export const formatCurrency = (amount: number) => {
  if (isNaN(amount)) return '0';
  return amount.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  });
};

export const formatWeight = (grams: number) => {
  if (isNaN(grams)) return '0.00';
  return grams.toFixed(4);
};
