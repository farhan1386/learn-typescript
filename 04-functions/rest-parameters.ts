export {};

function calculateCartTotal(...prices: number[]): number {
  return prices.reduce((acc, current) => acc + current, 0);
}

console.log(calculateCartTotal(700, 900, 1200));
