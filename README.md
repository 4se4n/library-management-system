# Library Management System

## Setup
1. `cd api && npm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL`
3. `npx prisma migrate dev`
4. `npx prisma db seed`
5. `npm run start:dev`

## Schema Decisions
**Why Book references Genre instead of embedding it:**
- **No duplication:** a genre like "Fantasy" is stored once. Embedding it would copy the string into every book, so a rename or typo fix means updating many rows.
- **Consistency:** the `genreId` foreign key guarantees every book points to a real genre, so there are no typos or orphan values.
- **Querying:** I can list all books in a genre, count books per genre, or rename a genre with a single update and a simple join.
- **Normalization:** Genre is its own entity with its own data (and could gain a description later), which fits a relational database like PostgreSQL.
- **Role enum:** `Role` (PATRON, LIBRARIAN) is an enum so only valid roles can be stored.

## Stretch note (optional)
In Prisma/PostgreSQL, relations are enforced by foreign keys and joined at query time. In a document database like MongoDB, I might embed small, rarely changing data directly in the document, which makes reads faster but duplicates data.