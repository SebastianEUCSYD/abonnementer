import { Subscription } from "./class_Subscription.js";

export class SubscriptionList {
    constructor() {
        this.subscriptions = [];
        this.load();
    }

    add(subscription) {
        this.subscriptions.push(subscription);
        this.save();
    }

    getAll() {
        const sortedSubscriptions = [...this.subscriptions].sort((a,b) => a.daysUntilDeadline() - b.daysUntilDeadline());   
        return sortedSubscriptions;
    }

    totalMonthlyCost() {
        let total = 0;
        for (const sub of this.subscriptions) {
            total += sub.monthlyCost();
        }
        return total;
    }

    remove(subscription) {
        this.subscriptions = this.subscriptions.filter(sub => sub !== subscription);
        this.save();
    }

    save() {
        localStorage.setItem("subscriptions", JSON.stringify(this.subscriptions));
    }

    load() {
        const text = localStorage.getItem("subscriptions");
        const rawSubscriptions = text ? JSON.parse(text) : [];
        this.subscriptions = rawSubscriptions.map(subscription => new Subscription(subscription.name, subscription.price, subscription.interval, subscription.cancelBy));
    }

}
