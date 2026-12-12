import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const resolvedBookIds = dto.bookIds?.length
      ? dto.bookIds
      : dto.bookId
        ? [dto.bookId]
        : [];

    if (resolvedBookIds.length === 0) {
      throw new BadRequestException('Provide at least one bookId in bookIds');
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

  findByUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { book: true },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`BorrowRequest #${id} not found`);
    }

    let dueDate = dto.dueDate ? new Date(dto.dueDate) : existing.dueDate;
    if (
      !dueDate &&
      (dto.status === BorrowStatus.APPROVED || dto.status === BorrowStatus.BORROWED)
    ) {
      dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
    }

    let returnDate = existing.returnDate;
    let fineAmount = existing.fineAmount;

    if (dto.status === BorrowStatus.RETURNED) {
      returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
      fineAmount = dueDate
        ? calculateFine(dueDate, returnDate, dto.ratePerDay ?? 2)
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
}