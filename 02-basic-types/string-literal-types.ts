export {};

type HTTPMethod = "GET" | "POST" | "PUT" | "DELETE";

type APIRequest = {
  endpoint: string;
  method: HTTPMethod;
  payloadSizeKb: number;
};

function dispatchNetworkCall(request: APIRequest): string {
  return `Executing target network operation: [${request.method}] on server endpoint context ${request.endpoint}`;
}

const successfulQuery: APIRequest = {
  endpoint: "/api/v1/products",
  method: "GET",
  payloadSizeKb: 12
};

const configurationUpdate: APIRequest = {
  endpoint: "/api/v1/inventory/stock",
  method: "PUT",
  payloadSizeKb: 128
};

console.log(dispatchNetworkCall(successfulQuery));
console.log(dispatchNetworkCall(configurationUpdate));
