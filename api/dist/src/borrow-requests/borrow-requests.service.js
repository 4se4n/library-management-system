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
exports.BorrowRequestsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma.service");
const fine_calculator_1 = require("./fine-calculator");
let BorrowRequestsService = class BorrowRequestsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const resolvedBookIds = dto.bookIds?.length
            ? dto.bookIds
            : dto.bookId
                ? [dto.bookId]
                : [];
        if (resolvedBookIds.length === 0) {
            throw new common_1.BadRequestException('Provide at least one bookId in bookIds');
        }
        const defaultDueDate = new Date();
        defaultDueDate.setDate(defaultDueDate.getDate() + 14);
        return this.prisma.borrowRequest.create({
            data: {
                userId,
                bookId: resolvedBookIds[0],
                bookIds: resolvedBookIds,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : defaultDueDate,
            },
            include: {
                user: { select: { id: true, name: true, email: true } },
                book: true,
            },
        });
    }
    findAll() {
        return this.prisma.borrowRequest.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { id: true, name: true, email: true } },
                book: true,
            },
        });
    }
    findByUser(userId) {
        return this.prisma.borrowRequest.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: { book: true },
        });
    }
    async updateStatus(id, dto) {
        const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException(`BorrowRequest #${id} not found`);
        }
        let dueDate = dto.dueDate ? new Date(dto.dueDate) : existing.dueDate;
        if (!dueDate &&
            (dto.status === client_1.BorrowStatus.APPROVED || dto.status === client_1.BorrowStatus.BORROWED)) {
            dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 14);
        }
        let returnDate = existing.returnDate;
        let fineAmount = existing.fineAmount;
        if (dto.status === client_1.BorrowStatus.RETURNED) {
            returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
            fineAmount = dueDate
                ? (0, fine_calculator_1.calculateFine)(dueDate, returnDate, dto.ratePerDay ?? 2)
                : 0;
        }
        return this.prisma.borrowRequest.update({
            where: { id },
            data: {
                status: dto.status,
                dueDate,
                returnDate,
                fineAmount,
            },
            include: {
                user: { select: { id: true, name: true, email: true } },
                book: true,
            },
        });
    }
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map