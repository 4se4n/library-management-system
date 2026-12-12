import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
interface FindBooksParams {
    genreId?: string;
    search?: string;
    page?: string;
    limit?: string;
}
export declare class BooksService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateBookDto): Prisma.Prisma__BookClient<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        id: number;
        title: string;
        author: string;
        publishedYear: number | null;
        createdAt: Date;
        genreId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, Prisma.PrismaClientOptions>;
    findAll({ genreId, search, page, limit }: FindBooksParams): Promise<{
        data: ({
            genre: {
                name: string;
                id: number;
            };
        } & {
            id: number;
            title: string;
            author: string;
            publishedYear: number | null;
            createdAt: Date;
            genreId: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: number): Promise<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        id: number;
        title: string;
        author: string;
        publishedYear: number | null;
        createdAt: Date;
        genreId: number;
    }>;
    update(id: number, dto: UpdateBookDto): Promise<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        id: number;
        title: string;
        author: string;
        publishedYear: number | null;
        createdAt: Date;
        genreId: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        title: string;
        author: string;
        publishedYear: number | null;
        createdAt: Date;
        genreId: number;
    }>;
}
export {};
