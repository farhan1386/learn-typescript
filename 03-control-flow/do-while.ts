export {};

let products = [
  { name: 'phone', price: 700 },
  { name: 'tablet', price: 900 },
  { name: 'laptop', price: 1200 }
];

let count = 0;
do {
  console.log(`Processing inventory item: ${products[count].name}`);
  count++;
} while (count < products.length);
