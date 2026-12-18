export {};

class InventoryCatalog<T> {
  private items: T[] = [];

  public add(item: T): void {
    this.items.push(item);
  }

  public getAll(): T[] {
    return this.items;
  }
}

const catalog = new InventoryCatalog<{ name: string; price: number }>();
catalog.add({ name: "tablet", price: 900 });
console.log(catalog.getAll());
