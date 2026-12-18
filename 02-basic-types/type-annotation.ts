export {};

class SystemConfigurationManager {
  constructor(
    public readonly serverPort: number,
    public readonly apiEndpoint: string,
    public isProductionReady: boolean
  ) {}

  public getConfigurationSummary(): string {
    return `Server instance port targeted on: ${this.serverPort} | URI Context path: ${this.apiEndpoint} | Stable Build: ${this.isProductionReady}`;
  }
}

const operationalGateway = new SystemConfigurationManager(8080, "https://gateway.internal", true);

console.log(operationalGateway.getConfigurationSummary());
