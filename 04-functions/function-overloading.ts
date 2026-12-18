export {};

interface ProductInfo { name: string; price: number; }

function getProductInfo(id: number): string;
function getProductInfo(name: string): number;
function getProductInfo(query: any): any {
  if (typeof query === "number") {
    return "Identified matching phone details string";
  }
  return 1200;
}

console.log(getProductInfo(101));
console.log(getProductInfo("laptop"));
