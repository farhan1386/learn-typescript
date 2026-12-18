export {};

type ProductId = string | number;
type ItemCategory = "electronics" | "apparel" | "books";

type CommerceProduct = {
  id: ProductId;
  name: string;
  price: number;
  category: ItemCategory;
};

function processInventoryRecord(item: CommerceProduct): string {
  return `Target product item allocation complete: [${item.category.toUpperCase()}] ID: ${item.id} | Name: ${item.name} ($${item.price})`;
}

const itemA: CommerceProduct = {
  id: "PROD-9981A",
  name: "Tablet Platform",
  price: 900,
  category: "electronics"
};

const itemB: CommerceProduct = {
  id: 404022,
  name: "Programming Textbook",
  price: 75,
  category: "books"
};

console.log(processInventoryRecord(itemA));
console.log(processInventoryRecord(itemB));
