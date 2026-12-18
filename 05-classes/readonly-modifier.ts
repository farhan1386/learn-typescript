export {};

class AuthToken {
  // 1. Initialized directly in the property declaration
  public readonly issuedAt: Date = new Date();
  
  // 2. Initialized inside the constructor using parameter shorthand
  constructor(
    public readonly tokenStr: string,
    public readonly userId: string,
    private readonly secretSignature: string 
  ) {}

  public validateSignature(incomingSignature: string): boolean {
    // Valid: 'secretSignature' can be read inside the class
    return this.secretSignature === incomingSignature;
  }
}

const session = new AuthToken("JWT-ABC123XYZ", "USR-9942", "HASH_SIG_887");

console.log(`User ID: ${session.userId}`);
console.log(`Issued At: ${session.issuedAt.toISOString()}`);

// session.tokenStr = "NEW-TOKEN"; // ❌ Compile Error: Property is read-only
// session.issuedAt = new Date();  // ❌ Compile Error: Property is read-only
