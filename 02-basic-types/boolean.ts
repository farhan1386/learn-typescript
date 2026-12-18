export {};

type UserSubscription = {
  accountName: string;
  isPremiumTier: boolean;
  hasExpired: boolean;
};

function determineAccessGateway(user: UserSubscription): string {
  if (user.isPremiumTier && !user.hasExpired) {
    return `Access Granted to Premium Features dashboard for user: ${user.accountName}`;
  }
  
  if (user.hasExpired) {
    return `Access Denied: Account subscription has expired for user: ${user.accountName}`;
  }
  
  return `Access Granted to Free Features dashboard for user: ${user.accountName}`;
}

const userA: UserSubscription = {
  accountName: "Farhan Ahmed",
  isPremiumTier: true,
  hasExpired: false
};

const userB: UserSubscription = {
  accountName: "Guest User",
  isPremiumTier: false,
  hasExpired: true
};

console.log(determineAccessGateway(userA));
console.log(determineAccessGateway(userB));
