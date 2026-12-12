import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma.service';

describe('Library Management System API (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let librarianToken: string;
  let memberToken: string;
  let createdGenreId: number;
  let createdBookId: number;
  let createdBorrowId: number;
  let availableSpaceId: number;

  const uniqueSuffix = Date.now();
  const librarianEmail = `librarian_${uniqueSuffix}@test.com`;
  const memberEmail = `member_${uniqueSuffix}@test.com`;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    if (prisma) {
      await prisma.booking.deleteMany({
        where: { user: { email: { in: [librarianEmail, memberEmail] } } },
      });
      await prisma.borrowRequest.deleteMany({
        where: { user: { email: { in: [librarianEmail, memberEmail] } } },
      });
      if (createdBookId) {
        await prisma.book.deleteMany({ where: { id: createdBookId } });
      }
      if (createdGenreId) {
        await prisma.genre.deleteMany({ where: { id: createdGenreId } });
      }
      await prisma.user.deleteMany({
        where: { email: { in: [librarianEmail, memberEmail] } },
      });
    }
    await app.close();
  });

  it('registers a LIBRARIAN and a MEMBER and returns JWT tokens', async () => {
    const libRes = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        name: 'E2E Librarian',
        email: librarianEmail,
        password: 'Password123!',
        role: 'LIBRARIAN',
      })
      .expect(201);

    expect(libRes.body.access_token).toBeDefined();
    expect(libRes.body.user.passwordHash).toBeUndefined();
    librarianToken = libRes.body.access_token;

    const memRes = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        name: 'E2E Member',
        email: memberEmail,
        password: 'Password123!',
        role: 'MEMBER',
      })
      .expect(201);

    expect(memRes.body.access_token).toBeDefined();
    memberToken = memRes.body.access_token;
  });

  it('enforces RBAC: blocks MEMBER from creating genres/books and allows LIBRARIAN', async () => {
    await request(app.getHttpServer())
      .post('/genres')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({ name: `Forbidden Genre ${uniqueSuffix}` })
      .expect(403);

    const genreRes = await request(app.getHttpServer())
      .post('/genres')
      .set('Authorization', `Bearer ${librarianToken}`)
      .send({ name: `E2E Genre ${uniqueSuffix}`, description: 'Test genre' })
      .expect(201);

    createdGenreId = genreRes.body.id;

    const bookRes = await request(app.getHttpServer())
      .post('/books')
      .set('Authorization', `Bearer ${librarianToken}`)
      .send({
        title: `E2E Test Book ${uniqueSuffix}`,
        author: 'Test Author',
        isbn: `978-${uniqueSuffix}`,
        totalCopies: 3,
        genreId: createdGenreId,
      })
      .expect(201);

    createdBookId = bookRes.body.id;
  });

  it('supports searching and filtering books on GET /books', async () => {
    const res = await request(app.getHttpServer())
      .get(`/books?genreId=${createdGenreId}&search=${uniqueSuffix}`)
      .expect(200);

    const items = Array.isArray(res.body) ? res.body : res.body.data;
    expect(items.length).toBeGreaterThanOrEqual(1);
    expect(items[0].id).toBe(createdBookId);
  });

  it('creates a borrow request and auto-calculates late fine when returned', async () => {
    const pastDueDate = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();

    const borrowRes = await request(app.getHttpServer())
      .post('/borrow-requests')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({
        bookIds: [createdBookId],
        dueDate: pastDueDate,
      })
      .expect(201);

    createdBorrowId = borrowRes.body.id;

    const returnRes = await request(app.getHttpServer())
      .patch(`/borrow-requests/${createdBorrowId}`)
      .set('Authorization', `Bearer ${librarianToken}`)
      .send({
        status: 'RETURNED',
        ratePerDay: 2,
      })
      .expect(200);

    expect(returnRes.body.status).toBe('RETURNED');
    expect(returnRes.body.fineAmount).toBeGreaterThanOrEqual(6);
  });

  it('books an available space and rejects overlapping bookings with 409 Conflict', async () => {
    const spacesRes = await request(app.getHttpServer()).get('/spaces').expect(200);
    availableSpaceId = spacesRes.body[0].id;

    const bookingDate = `2027-05-${String((uniqueSuffix % 25) + 1).padStart(2, '0')}`;

    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({
        spaceId: availableSpaceId,
        date: bookingDate,
        startTime: '10:00',
        endTime: '12:00',
      })
      .expect(201);

    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${librarianToken}`)
      .send({
        spaceId: availableSpaceId,
        date: bookingDate,
        startTime: '11:00',
        endTime: '13:00',
      })
      .expect(409);
  });
});