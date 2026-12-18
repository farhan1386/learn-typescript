export {};

function displayProductDetails(name: string, price: number, serialNumber?: string): string {
  if (serialNumber) {
    return `${name} ($${price}) - SN: ${serialNumber}`;
  }
  return `${name} ($${price})`;
}

console.log(displayProductDetails("phone", 700));
console.log(displayProductDetails("laptop", 1200, "LN-9921"));
