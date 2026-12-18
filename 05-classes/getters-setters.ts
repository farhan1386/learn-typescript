export {};

class Product {
  private _price: number = 0;
  private _discount: number = 0;

  constructor(
    public readonly id: string,
    public name: string,
    price: number
  ) {
    this.price = price;
  }

  public get price(): number {
    return this._price;
  }

  public set price(newPrice: number) {
    if (newPrice < 0) {
      throw new Error("Price cannot be negative");
    }
    this._price = newPrice;
  }

  public get discount(): number {
    return this._discount;
  }

  public set discount(percentage: number) {
    if (percentage < 0 || percentage > 100) {
      throw new Error("Discount percentage must be between 0 and 100");
    }
    this._discount = percentage;
  }

  public get finalPrice(): number {
    return this._price * (1 - this._discount / 100);
  }
}

try {
  const laptop = new Product("PROD-102", "Developer Laptop", 1200);

  laptop.discount = 15;
  console.log(`Original Price: $${laptop.price}`);
  console.log(`Discount Applied: ${laptop.discount}%`);
  console.log(`Final Price: $${laptop.finalPrice}`);

  laptop.price = -50;
} catch (error: any) {
  console.error(`Error encountered: ${error.message}`);
}
