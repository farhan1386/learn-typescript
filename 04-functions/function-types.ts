export {};

type DiscountCalculator = (price: number) => number;

const holidayPromo: DiscountCalculator = (price) => {
  return price * 0.90;
};

console.log(holidayPromo(900));
