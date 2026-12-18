export {};

let product = { name: 'tablet', price: 900 };
let discount = 0;

switch (product.name) {
  case 'phone':
    discount = 5;
    break;
  case 'tablet':
    discount = 10;
    break;
  case 'laptop':
    discount = 15;
    break;
}
console.log(`There is a ${discount}% discount on ${product.name}.`);
