export {};

type EmployeeDetails = {
  name: string;
  position: string;
  age: number;
  city: string;
};

const json = `{"name":"Farhan Ahmed","position":"Lead Software Development Engineer", "age":31, "city":"Bangalore"}`;

const employee: EmployeeDetails = JSON.parse(json);

console.log(employee);
console.log(employee.name);
