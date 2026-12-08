type OrderStatus = "new"|"cooking"|"delivering"|"done"|"cancelled";

    function statusLabel(status: OrderStatus): string {
        switch(status) {
            case "new":
                return "Новый";
            case "cooking":
                return "Готовится";
            case "delivering":
                return "В доставке";
            case "done":
                return "Завершен";
            case "canceled":
                return "Отменен";
        }
    }


    function orderTotal(
        price: number,
        quantity: number,
        deliveryFee: number = 0
    ): number {
        return price * quantity + deliveryFee;
    }


    function isFinalStatus(status:OrderStatus): boolean {
        return status === "done" || status === "cancelled";
    }


    function parseQuantity(raw: unknown): number | null {
        if (typeof raw === "number") {
            if (Number.isInteger(raw) && raw > 0) {
                return raw;
            }
        }

        if (typeof raw === "string") {
            const num = Number(raw);

            if (Number.isInteger(num) && num > 0) {
                return num;
            }
        }
         return null;
    }


    type Discount = 0 | 5 | 10 | 25;

    function applyDiscount(total: number, discount: Discount): number {
        return total - (total * discount / 100);
    }


console.log(getStatusLabel("new"));
console.log(getStatusLabel("cooking"));
console.log(getStatusLabel("delivering"));
console.log(getStatusLabel("done"));
console.log(getStatusLabel("cancelled"));

console.log(orderTotal(500, 3, 200));
console.log(orderTotal(500, 3));

console.log(isFinalStatus("new"));
console.log(isFinalStatus("cooking"));
console.log(isFinalStatus("delivering"));
console.log(isFinalStatus("done"));
console.log(isFinalStatus("cancelled"));

console.log(parseQuantity("2"));
console.log(parseQuantity(2));
console.log(parseQuantity(2.5));
console.log(parseQuantity(-1));

console.log(applyDiscount(1000, 0));
console.log(applyDiscount(1000, 10));
console.log(applyDiscount(1000, 15));
