"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fine_calculator_1 = require("./fine-calculator");
describe('calculateFine', () => {
    it('returns 0 when a book is returned on or before the due date', () => {
        const dueDate = new Date('2026-12-10T12:00:00Z');
        const onTimeReturn = new Date('2026-12-10T12:00:00Z');
        const earlyReturn = new Date('2026-12-08T10:00:00Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, onTimeReturn, 2)).toBe(0);
        expect((0, fine_calculator_1.calculateFine)(dueDate, earlyReturn, 2)).toBe(0);
    });
    it('calculates the correct fine when a book is returned late', () => {
        const dueDate = new Date('2026-12-10T12:00:00Z');
        const lateReturn = new Date('2026-12-13T12:00:00Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, lateReturn, 2.5)).toBe(7.5);
    });
});
//# sourceMappingURL=fine-calculator.spec.js.map