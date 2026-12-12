import * as bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const data: Record<string, { title: string; author: string; year: number }[]> = {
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