export {};

let products = [
  { name: 'phone', price: 700 },
  { name: 'tablet', price: 900 },
  { name: 'laptop', price: 1200 }
];

for (let i = 0; i < products.length; i++) {
  console.log(`Product: ${products[i].name} costs $${products[i].price}`);
}
