export {};

function wrapInArray<T>(element: T): T[] {
  return [element];
}

console.log(wrapInArray({ name: "phone", price: 700 }));
