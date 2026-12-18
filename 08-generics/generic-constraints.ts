export {};

interface HasPrice {
  price: number;
}

function calculateTax<T extends HasPrice>(item: T): number {
  return item.price * 0.15;
}

console.log(calculateTax({ name: "phone", price: 700 }));
