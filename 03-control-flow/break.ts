export {};

let products = [
  { name: 'phone', price: 700 },
  { name: 'tablet', price: 900 },
  { name: 'laptop', price: 1200 }
];

let targetProduct;
for (let i = 0; i < products.length; i++) {
  if (products[i].price === 900) {
    targetProduct = products[i];
    break;
  }
}
console.log(targetProduct);
