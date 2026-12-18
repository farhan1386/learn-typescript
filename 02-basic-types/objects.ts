export {};

type InventoryItem = {
  readonly skuId: string;
  name: string;
  priceDetails: {
    basePrice: number;
    currency: string;
  };
  isActive: boolean;
};

const stockProduct: InventoryItem = {
  skuId: "SKU-9941A",
  name: "Smart Watch",
  priceDetails: {
    basePrice: 250,
    currency: "USD"
  },
  isActive: true
};

console.log(stockProduct.skuId);
console.log(stockProduct.priceDetails.basePrice);
