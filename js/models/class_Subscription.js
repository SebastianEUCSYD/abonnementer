// js/models/subscription.js
export class Subscription {
    constructor(name, price, interval, cancelBy) {
        this.name = name;
        this.price = price;
        this.interval = interval;
        this.cancelBy = cancelBy;
    }

    monthlyCost() {
        if (this.interval === 'monthly') {
            return this.price;
        } else if (this.interval === 'yearly') {
            return this.price / 12;
        } else {
            throw new Error('Invalid interval');
        }
    }

    daysUntilDeadline() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const deadline = new Date(this.cancelBy);
        deadline.setHours(0, 0, 0, 0);

        const timeDifference = deadline - today;
        return Math.round(timeDifference / (1000 * 60 * 60 * 24));
    }

    isDueSoon() {
        if (this.daysUntilDeadline() <= 7 && this.daysUntilDeadline() >= 0) {
            return true;
        }
        return false;
    }

    isOverdue() {
        if (this.daysUntilDeadline() < 0) {
            return true;
        }
        return false;
    }
}