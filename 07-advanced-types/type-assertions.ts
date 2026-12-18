export {};

const rawApiResponse: any = {
  name: "phone",
  price: 700
};

const product = rawApiResponse as { name: string; price: number };

console.log(product.name.toUpperCase());
