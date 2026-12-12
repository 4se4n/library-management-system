import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    create(dto: CreateBookDto): import("@prisma/client").Prisma.Prisma__BookClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(genreId?: string, search?: string, page?: string, limit?: string): Promise<{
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
