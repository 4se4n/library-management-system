"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const bookings_service_1 = require("./bookings.service");
describe('BookingsService', () => {
    let service;
    let mockPrisma;
    beforeEach(() => {
        mockPrisma = {
            space: {
                findUnique: jest.fn(),
            },
            booking: {
                findFirst: jest.fn(),
                create: jest.fn(),
            },
        };
        service = new bookings_service_1.BookingsService(mockPrisma);
    });
    it('throws BadRequestException if endTime is not after startTime', async () => {
        await expect(service.create(1, {
            spaceId: 1,
            date: '2026-12-20',
            startTime: '14:00',
            endTime: '13:00',
        })).rejects.toThrow(common_1.BadRequestException);
    });
    it('throws ConflictException when an overlapping booking exists', async () => {
        mockPrisma.space.findUnique.mockResolvedValue({ id: 1, name: 'Quiet Study Room A' });
        mockPrisma.booking.findFirst.mockResolvedValue({
            id: 99,
            spaceId: 1,
            date: '2026-12-20',
            startTime: '10:00',
            endTime: '12:00',
        });
        await expect(service.create(1, {
            spaceId: 1,
            date: '2026-12-20',
            startTime: '11:00',
            endTime: '13:00',
        })).rejects.toThrow(common_1.ConflictException);
    });
    it('creates a booking when the requested slot is available', async () => {
        mockPrisma.space.findUnique.mockResolvedValue({ id: 1, name: 'Quiet Study Room A' });
        mockPrisma.booking.findFirst.mockResolvedValue(null);
        mockPrisma.booking.create.mockResolvedValue({
            id: 1,
            userId: 1,
            spaceId: 1,
            date: '2026-12-20',
            startTime: '13:00',
            endTime: '15:00',
        });
        const result = await service.create(1, {
            spaceId: 1,
            date: '2026-12-20',
            startTime: '13:00',
            endTime: '15:00',
        });
        expect(result.id).toBe(1);
        expect(mockPrisma.booking.create).toHaveBeenCalledTimes(1);
    });
});
//# sourceMappingURL=bookings.service.spec.js.map