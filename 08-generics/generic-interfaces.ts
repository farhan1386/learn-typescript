export {};

interface ApiResponse<T> {
  status: number;
  data: T;
}

const productResponse: ApiResponse<{ name: string; price: number }> = {
  status: 200,
  data: { name: "laptop", price: 1200 }
};

console.log(productResponse);
