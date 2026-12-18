export {};

// 1. TypeScript infers the exact type layout of this product map automatically
const transactionItem = {
  id: "PROD-99",
  title: "Development Desktop Laptop",
  basePrice: 1500
};

// 2. TypeScript infers that this function returns a 'number' type automatically
function processSalesTax(price: number) {
  const localTaxRate = 0.085; 
  return price * localTaxRate; 
}

const checkoutTaxTotal = processSalesTax(transactionItem.basePrice);
const finalCheckoutInvoicePrice = transactionItem.basePrice + checkoutTaxTotal;

console.log(`Product Assessment: ${transactionItem.title}`);
console.log(`Calculated Sales Invoice Tax: $${checkoutTaxTotal.toFixed(2)}`);
console.log(`Final Payment Settlement Total: $${finalCheckoutInvoicePrice.toFixed(2)}`);

// transactionItem.basePrice = "Out of Stock"; // ❌ Error: Type 'string' is not assignable to type 'number'.
