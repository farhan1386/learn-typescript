export {};

interface AppNotification {
    title: string;
    message: string;
    badgeCount?: number;   
    actionUrl?: string;    
}

function renderNotification(alert: AppNotification) {
    console.log(`[ALERT] ${alert.title.toUpperCase()}`);
    console.log(`Message: ${alert.message}`);
    
    if (alert.badgeCount !== undefined) {
        console.log(`App Icon Badge Updated to: +${alert.badgeCount}`);
    }
    
    if (alert.actionUrl) {
        console.log(`Click Action Target: Redirecting to ${alert.actionUrl}`);
    }
    console.log("-----------------------------------------");
}

const lowStorageAlert: AppNotification = {
    title: "Storage Warning",
    message: "Your cloud drive is 90% full."
};

const criticalChatAlert: AppNotification = {
    title: "New Message from Manager",
    message: "Please review the deployment schedule.",
    badgeCount: 3,
    actionUrl: "https://slack.com"
};

renderNotification(lowStorageAlert);
renderNotification(criticalChatAlert);
