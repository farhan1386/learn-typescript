export {};

enum OrderType {
  Standard = "STANDARD",
  Express = "EXPRESS",
  Digital = "DIGITAL"
  // Curbside = "CURBSIDE" // 💡 Adding this without updating the switch below will trigger an immediate compile error!
}

type CustomerOrder = {
  id: string;
  type: OrderType;
  price: number;
};

function processOrderDelivery(order: CustomerOrder): string {
  switch (order.type) {
    case OrderType.Standard:
      return `Shipping standard ground logistics fallback channel for Order ${order.id}`;
    case OrderType.Express:
      return `Routing next-day priority air operations for Order ${order.id}`;
    case OrderType.Digital:
      return `Generating secured instanced download URL token endpoint for Order ${order.id}`;
    default:
      // Exhaustive Type Checking: Ensures all enum states are handled completely
      const _exhaustiveCheck: never = order.type;
      return _exhaustiveCheck;
  }
}

const checkoutOrder: CustomerOrder = {
  id: "ORD-9952",
  type: OrderType.Express,
  price: 700
};

console.log(processOrderDelivery(checkoutOrder));
