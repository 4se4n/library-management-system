import { PrismaService } from '../prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBookingDto): Promise<any>;
    findAll(): any;
    findAllSpaces(): Promise<any>;
}
