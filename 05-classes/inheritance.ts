export {};

class Order {
  constructor(
    public readonly orderId: string,
    protected totalAmount: number,
    public status: string = "Pending"
  ) {}

  public calculateTotal(): number {
    return this.totalAmount;
  }

  public getSummary(): string {
    return `Order ${this.orderId} status is ${this.status}. Total: $${this.calculateTotal().toFixed(2)}`;
  }
}

class PremiumOrder extends Order {
  constructor(
    orderId: string,
    totalAmount: number,
    private discountPercentage: number
  ) {
    super(orderId, totalAmount, "Processing");
  }

  public calculateTotal(): number {
    const discount = this.totalAmount * (this.discountPercentage / 100);
    return this.totalAmount - discount;
  }

  public getSummary(): string {
    return super.getSummary() + ` (Premium Member Discount of ${this.discountPercentage}% Applied)`;
  }
}

const standardOrder = new Order("ORD-001", 150.00);
console.log(standardOrder.getSummary());

const vipOrder = new PremiumOrder("ORD-002", 500.00, 15);
console.log(vipOrder.getSummary());
