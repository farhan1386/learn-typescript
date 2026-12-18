export {};

type ServerEndpointToken = [ipAddress: string, portNumber: number, isSecure: boolean];

function establishDatabaseConnection(config: ServerEndpointToken): string {
  const [ip, port, secure] = config;
  const protocol = secure ? "https" : "http";
  return `Connecting to database pool at ${protocol}://${ip}:${port}`;
}

const primaryNode: ServerEndpointToken = ["10.0.0.45", 5432, true];
const localReplica: ServerEndpointToken = ["127.0.0.1", 3306, false];

console.log(establishDatabaseConnection(primaryNode));
console.log(establishDatabaseConnection(localReplica));
