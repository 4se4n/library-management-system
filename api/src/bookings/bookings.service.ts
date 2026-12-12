import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException('endTime must be after startTime');
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });
    if (!space) {
      throw new NotFoundException(`Space #${dto.spaceId} not found`);
    }

    const overlappingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: dto.date,
        status: { not: BookingStatus.CANCELLED },
        AND: [
          { startTime: { lt: dto.endTime } },
          { endTime: { gt: dto.startTime } },
        ],
      },
    });

    if (overlappingBooking) {
      throw new ConflictException(
        `Space "${space.name}" is already booked on ${dto.date} between ${overlappingBooking.startTime} and ${overlappingBooking.endTime}.`,
      );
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
}