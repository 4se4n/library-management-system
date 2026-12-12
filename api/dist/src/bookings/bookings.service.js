"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma.service");
let BookingsService = class BookingsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        if (dto.endTime <= dto.startTime) {
            throw new common_1.BadRequestException('endTime must be after startTime');
        }
        const space = await this.prisma.space.findUnique({
            where: { id: dto.spaceId },
        });
        if (!space) {
            throw new common_1.NotFoundException(`Space #${dto.spaceId} not found`);
        }
        const overlappingBooking = await this.prisma.booking.findFirst({
            where: {
                spaceId: dto.spaceId,
                date: dto.date,
                status: { not: client_1.BookingStatus.CANCELLED },
                AND: [
                    { startTime: { lt: dto.endTime } },
                    { endTime: { gt: dto.startTime } },
                ],
            },
        });
        if (overlappingBooking) {
            throw new common_1.ConflictException(`Space "${space.name}" is already booked on ${dto.date} between ${overlappingBooking.startTime} and ${overlappingBooking.endTime}.`);
        }
        return this.prisma.booking.create({
            data: {
                userId,
                spaceId: dto.spaceId,
                date: dto.date,
                startTime: dto.startTime,
                endTime: dto.endTime,
            },
            include: {
                space: true,
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    findAll() {
        return this.prisma.booking.findMany({
            orderBy: [{ date: 'desc' }, { startTime: 'asc' }],
            include: {
                space: true,
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    async findAllSpaces() {
        const spaces = await this.prisma.space.findMany({ orderBy: { id: 'asc' } });
        if (spaces.length > 0) {
            return spaces;
        }
        await this.prisma.space.createMany({
            data: [
                { name: 'Quiet Study Room A (Capacity: 2)', capacity: 2 },
                { name: 'Collaborative Study Pod B (Capacity: 6)', capacity: 6 },
                { name: 'Digital Media Lab C (Capacity: 4)', capacity: 4 },
                { name: 'Main Reading Alcove D (Capacity: 1)', capacity: 1 },
            ],
        });
        return this.prisma.space.findMany({ orderBy: { id: 'asc' } });
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map