export {};

type Product = {
  id: string;
  name: string;
  price: number;
};

type PhysicalItem = {
  weightKg: number;
  dimensions: string;
};

type ShippedProduct = Product & PhysicalItem;

const item: ShippedProduct = {
  id: "PROD-101",
  name: "Laptop",
  price: 1200,
  weightKg: 2.5,
  dimensions: "35x25x2 cm"
};

console.log(item);
