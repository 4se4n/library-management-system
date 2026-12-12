import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { GenresService } from './genres.service';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    create(dto: CreateGenreDto): import("@prisma/client").Prisma.Prisma__GenreClient<{
        name: string;
        id: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        _count: {
            books: number;
        };
    } & {
        name: string;
        id: number;
    })[]>;
    findOne(id: number): Promise<{
        books: {
            id: number;
            title: string;
            author: string;
            publishedYear: number | null;
            createdAt: Date;
            genreId: number;
        }[];
    } & {
        name: string;
        id: number;
    }>;
    update(id: number, dto: UpdateGenreDto): Promise<{
        name: string;
        id: number;
    }>;
    remove(id: number): Promise<{
        name: string;
        id: number;
    }>;
}
