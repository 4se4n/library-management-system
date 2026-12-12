"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt = __importStar(require("bcrypt"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const data = {
    'Science Fiction': [
        { title: 'Dune', author: 'Frank Herbert', year: 1965 },
        { title: 'Neuromancer', author: 'William Gibson', year: 1984 },
        { title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', year: 1969 },
        { title: 'Foundation', author: 'Isaac Asimov', year: 1951 },
    ],
    Fantasy: [
        { title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937 },
        { title: 'A Wizard of Earthsea', author: 'Ursula K. Le Guin', year: 1968 },
        { title: 'The Name of the Wind', author: 'Patrick Rothfuss', year: 2007 },
        { title: 'Mistborn', author: 'Brandon Sanderson', year: 2006 },
    ],
    'African Literature': [
        { title: 'Things Fall Apart', author: 'Chinua Achebe', year: 1958 },
        { title: 'Weep Not, Child', author: 'Ngũgĩ wa Thiong’o', year: 1964 },
        { title: 'Half of a Yellow Sun', author: 'Chimamanda Ngozi Adichie', year: 2006 },
        { title: 'So Long a Letter', author: 'Mariama Bâ', year: 1979 },
    ],
    Technology: [
        { title: 'Clean Code', author: 'Robert C. Martin', year: 2008 },
        { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', year: 1999 },
        { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', year: 2017 },
        { title: 'Refactoring', author: 'Martin Fowler', year: 1999 },
    ],
};
async function main() {
    const passwordHash = await bcrypt.hash('Password123!', 10);
    await prisma.book.deleteMany();
    await prisma.genre.deleteMany();
    for (const [genreName, books] of Object.entries(data)) {
        await prisma.genre.create({
            data: {
                name: genreName,
                books: {
                    create: books.map((b) => ({
                        title: b.title,
                        author: b.author,
                        publishedYear: b.year,
                    })),
                },
            },
        });
    }
    await prisma.user.upsert({
        where: { email: 'librarian@example.com' },
        update: {},
        create: {
            email: 'librarian@example.com',
            name: 'Head Librarian',
            role: 'LIBRARIAN',
            passwordHash,
        },
    });
    console.log('Seeded 4 genres and 16 books');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map