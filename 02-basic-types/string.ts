export {};

type EmployeeProfile = {
  employeeId: string;
  fullName: string;
  role: string;
};

function generateBio(employee: EmployeeProfile): string {
  return `ID: ${employee.employeeId} | ${employee.fullName} works as a ${employee.role}.`;
}

const leadDeveloper: EmployeeProfile = {
  employeeId: "EMP-4042",
  fullName: "Farhan Ahmed",
  role: "Lead Software Development Engineer"
};

console.log(generateBio(leadDeveloper));
