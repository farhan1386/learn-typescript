export {};

abstract class BasePaymentProcessor {
  constructor(protected readonly merchantId: string) {}

  abstract processPayment(amount: number): boolean;
  abstract refundPayment(transactionId: string, amount: number): boolean;

  protected logTransaction(action: string, amount: number, success: boolean): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Merchant: ${this.merchantId} | Action: ${action} | Amount: $${amount} | Success: ${success}`);
  }
}

class StripeProcessor extends BasePaymentProcessor {
  public processPayment(amount: number): boolean {
    const isSuccess = amount > 0;
    this.logTransaction("Stripe Charge", amount, isSuccess);
    return isSuccess;
  }

  public refundPayment(transactionId: string, amount: number): boolean {
    const isSuccess = amount > 0;
    this.logTransaction(`Stripe Refund (${transactionId})`, amount, isSuccess);
    return isSuccess;
  }
}

class PayPalProcessor extends BasePaymentProcessor {
  public processPayment(amount: number): boolean {
    const fee = amount * 0.029;
    const finalAmount = amount + fee;
    const isSuccess = amount > 0;
    this.logTransaction("PayPal Express Checkout (Inc. Fee)", finalAmount, isSuccess);
    return isSuccess;
  }

  public refundPayment(transactionId: string, amount: number): boolean {
    const isSuccess = amount > 0;
    this.logTransaction(`PayPal Reverse Funds (${transactionId})`, amount, isSuccess);
    return isSuccess;
  }
}

const checkoutGateway1 = new StripeProcessor("STRIPE_MERCH_99");
checkoutGateway1.processPayment(250.00);
checkoutGateway1.refundPayment("TXN_771A", 50.00);

const checkoutGateway2 = new PayPalProcessor("PAYPAL_MERCH_44");
checkoutGateway2.processPayment(100.00);
