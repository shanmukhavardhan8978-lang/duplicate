export interface MetalPriceData {
  pricePerGram: number;
  purityLabel: string;
  updatedAt: string;
}

export interface MetalPrices {
  gold: MetalPriceData;
  silver: MetalPriceData;
}

export const getLatestMetalPrices = (): MetalPrices => {
  return {
    gold: {
      pricePerGram: 7420,  // Mock live price
      purityLabel: 'PURE 999 GOLD',
      updatedAt: new Date().toISOString(),
    },
    silver: {
      pricePerGram: 74.20, // Mock live price from provided design
      purityLabel: 'PURE 999 SILVER',
      updatedAt: new Date().toISOString(),
    }
  };
};
