export class ListView {
    constructor() {
        this.listEl = document.getElementById("list");
        this.totalEl = document.getElementById("total");
    }

    render(subscriptions, total, onRemove) {
        this.listEl.replaceChildren();
        this.totalEl.textContent = `${total.toFixed(2)} kr.`;

        for (const sub of subscriptions) {
            const li = document.createElement("li");
            const days = sub.daysUntilDeadline();

            let deadlineText;
            if (sub.isOverdue()) {
                deadlineText = "Opsigelsesfristen er overskredet";
            } else if (days === 0) {
                deadlineText = "Opsig senest i dag";
            } else if (days === 1) {
                deadlineText = "Opsig senest i morgen";
            } else {
                deadlineText = `Opsig senest om ${days} dage`;
            }

            li.textContent = `${sub.name} - ${sub.monthlyCost().toFixed(2)} kr./måned - ${deadlineText}`;

            if (sub.isOverdue()) {
                li.classList.add("overdue");
            } else if (sub.isDueSoon()) {
                li.classList.add("due-soon");
            }

            const button = document.createElement("button");
            button.textContent = "Fjern";
            button.classList.add("btn");
            button.addEventListener("click", () => onRemove(sub));

            li.append(button);
            this.listEl.append(li);
        }
    }
}