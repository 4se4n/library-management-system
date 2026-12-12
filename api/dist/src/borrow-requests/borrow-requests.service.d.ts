import { PrismaService } from '../prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
export declare class BorrowRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBorrowRequestDto): Promise<any>;
    findAll(): any;
    findByUser(userId: number): any;
    updateStatus(id: number, dto: UpdateBorrowRequestDto): Promise<any>;
}
