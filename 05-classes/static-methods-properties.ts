export {};

class PaymentTransaction {
  // Static tracking states shared globally across the app
  private static totalProcessedVolume: number = 0;
  private static transactionCounter: number = 0;

  constructor(
    public readonly transactionId: string,
    public readonly amount: number
  ) {
    // Accessing static members inside the constructor
    PaymentTransaction.totalProcessedVolume += amount;
    PaymentTransaction.transactionCounter++;
  }

  // Static Method: Operates on global metrics without target instances
  public static getGlobalMetrics(): string {
    return `Processed Volume: $${PaymentTransaction.totalProcessedVolume.toFixed(2)} | Transactions Count: ${PaymentTransaction.transactionCounter}`;
  }

  // Static Factory Method: Restricts and safely instantiates small specific shapes
  public static createMicroPayment(id: string, amount: number): PaymentTransaction {
    if (amount > 10.00) {
      throw new Error("Micro-payments cannot exceed \$10.00");
    }
    return new PaymentTransaction(id, amount);
  }
}

// 1. Create standard transaction events
const tx1 = new PaymentTransaction("TXN-101", 150.50);
const tx2 = new PaymentTransaction("TXN-102", 49.50);

// 2. Safely create instance through static factory method
const tx3 = PaymentTransaction.createMicroPayment("TXN-103", 4.25);

// 3. Print global application counters directly from the class constructor blueprint
console.log(PaymentTransaction.getGlobalMetrics());
// Output: Processed Volume: \$204.25 | Transactions Count: 3
