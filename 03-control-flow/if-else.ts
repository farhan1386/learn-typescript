export {};

let product = { name: 'tablet', price: 900 };

if (product.price >= 1000) {
  console.log("Premium shipping category");
} else if (product.price >= 500) {
  console.log("Standard shipping category");
} else {
  console.log("Economy shipping category");
}
