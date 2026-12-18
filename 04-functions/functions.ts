export {};

function createProductRecord(name: string, price: number): { name: string; price: number } {
  return { name, price };
}

console.log(createProductRecord("smartwatch", 250));
