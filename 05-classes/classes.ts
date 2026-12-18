export {};

class BankAccount {
  constructor(
    public readonly accountNumber: string,
    public accountHolder: string,
    private balance: number
  ) {}

  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  public withdraw(amount: number): boolean {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      return true;
    }
    return false;
  }

  public getBalance(): string {
    return `${this.accountHolder} has a balance of $${this.balance}`;
  }
}

const account = new BankAccount("AC-9901", "Farhan Ahmed", 5000);

account.deposit(1500);
console.log(account.getBalance());

const success = account.withdraw(2000);
console.log(`Withdrawal successful: ${success}`);
console.log(account.getBalance());

console.log(account.accountNumber);
