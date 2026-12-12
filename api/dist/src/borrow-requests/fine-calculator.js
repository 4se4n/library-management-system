"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateFine = calculateFine;
function calculateFine(dueDate, returnDate, ratePerDay = 2) {
    const due = new Date(dueDate);
    const returned = new Date(returnDate);
    const diffMs = returned.getTime() - due.getTime();
    if (diffMs <= 0) {
        return 0;
    }
    const msPerDay = 1000 * 60 * 60 * 24;
    const daysLate = Math.ceil(diffMs / msPerDay);
    return Number((daysLate * ratePerDay).toFixed(2));
}
//# sourceMappingURL=fine-calculator.js.map