export {};

let products = [
  { name: 'phone', price: 700 },
  { name: 'tablet', price: 900 },
  { name: 'laptop', price: 1200 }
];

let expensiveItems = [];
for (let i = 0; i < products.length; i++) {
  if (products[i].price < 800) {
    continue;
  }
  expensiveItems.push(products[i]);
}
console.log(expensiveItems);
