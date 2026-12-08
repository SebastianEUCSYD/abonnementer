import { Subscription } from "../models/class_Subscription.js";

export class SubscriptionController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.form = document.getElementById("add-form");

        this.dialog = document.getElementById("cancel-dialog");
        this.dialogText = document.getElementById("cancel-text");
        this.confirmButton = document.getElementById("cancel-confirm");
        this.keepButton = document.getElementById("cancel-keep");
        this.pendingRemove = null;

        this.form.addEventListener("submit", (event) => {
            this.handleAdd(event);
        });

        this.confirmButton.addEventListener("click", () => {
            this.handleRemoveConfirm();
        });

        this.keepButton.addEventListener("click", () => {
            this.handleRemoveKeep();
        });

        this.updateView();
    }

    handleAdd(event) {
        event.preventDefault();
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        const subscription = new Subscription(data.name, Number(data.price), data.interval, data.cancelBy);
        this.model.add(subscription);
        this.form.reset();
        this.updateView();
    }

    handleRemoveRequest(sub) {
        this.pendingRemove = sub;
        this.dialogText.textContent = `Vil du fjerne ${sub.name} fra listen? Husk selv at opsige hos udbyderen.`;
        this.dialog.showModal();
    }

    handleRemoveConfirm() {
        if (this.pendingRemove) {
            this.model.remove(this.pendingRemove);
        }
        this.pendingRemove = null;
        this.dialog.close();
        this.updateView();
    }

    handleRemoveKeep() {
        this.pendingRemove = null;
        this.dialog.close();
    }

    updateView() {
        this.view.render(
            this.model.getAll(),
            this.model.totalMonthlyCost(),
            (sub) => this.handleRemoveRequest(sub)
        );
    }
}