export {};

enum UserRole {
  Admin = "ADMIN",
  Manager = "MANAGER",
  Guest = "GUEST"
}

type UserSession = {
  username: string;
  role: UserRole;
};

function checkAdminPermissions(session: UserSession): boolean {
  switch (session.role) {
    case UserRole.Admin:
      return true;
    case UserRole.Manager:
    case UserRole.Guest:
    default:
      return false;
  }
}

const activeUser: UserSession = {
  username: "Farhan Ahmed",
  role: UserRole.Admin
};

console.log(`Access Status: ${checkAdminPermissions(activeUser)}`);
