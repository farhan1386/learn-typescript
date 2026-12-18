export {};

function calculateTotal(price: number, taxRate: number = 0.05): number {
  return price + (price * taxRate);
}

console.log(calculateTotal(700));
console.log(calculateTotal(1200, 0.10));
