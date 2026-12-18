export {};

class Asset {
  public title: string;          // Accessible anywhere
  protected value: number;       // Accessible here and in subclasses
  private internalId: string;    // Accessible ONLY inside this class

  constructor(title: string, value: number, internalId: string) {
    this.title = title;
    this.value = value;
    this.internalId = internalId;
  }
}

class RealEstate extends Asset {
  constructor(title: string, value: number, internalId: string) {
    super(title, value, internalId);
  }

  public getTaxDetails(): string {
    // Valid: 'value' is protected and accessible in the subclass
    const tax = this.value * 0.15; 
    
    // ERROR: 'internalId' is private to Asset and cannot be accessed here
    // console.log(this.internalId); 

    return `Tax for ${this.title}: $${tax}`;
  }
}

const property = new RealEstate("Downtown Office", 500000, "UUID-991A");

console.log(property.title);      // Valid: 'title' is public
// console.log(property.value);   // ERROR: 'value' is protected (External access blocked)
// console.log(property.getTaxDetails()); // Valid: 'getTaxDetails' is public
