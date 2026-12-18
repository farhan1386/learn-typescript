export {};

const priceInputString: unknown = "900";

const numericPrice = Number(priceInputString as string);

console.log(numericPrice + 100);
