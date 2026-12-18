export {};

let products = [
  { name: 'phone', price: 700 },
  { name: 'tablet', price: 900 },
  { name: 'laptop', price: 1200 }
];

while (products.length > 0) {
  let removedProduct = products.pop();
  console.log(`Dispatched item: ${removedProduct?.name}`);
}
