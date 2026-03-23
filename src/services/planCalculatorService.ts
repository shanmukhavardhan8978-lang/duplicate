export const calculateDailyProjection = (amount: number): number => {
  // Approximate month has 30 days
  return amount * 30;
};

export const calculateWeeklyProjection = (amount: number): number => {
  // 52 weeks in a year
  return amount * 52;
};

export const calculateMonthlyProjection = (amount: number): number => {
  // 12 months in a year
  return amount * 12;
};

export const calculatePlanGrowth = (totalPrincipal: number, annualGrowthRate: number = 0.077): number => {
  // Simple mock growth for UI demonstration (e.g. 7.7% annual)
  return totalPrincipal * annualGrowthRate;
};

export const formatCurrency = (value: number): string => {
  return value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};
