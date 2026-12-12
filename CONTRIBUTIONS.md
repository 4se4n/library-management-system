# Contributions Log

## Sean Kimemia (Solo Full-Stack Developer)
- **Database & Backend Architecture (`api/`):** Designed and migrated the PostgreSQL schema in Prisma (`User`, `Genre`, `Book`, `BorrowRequest`, `Space`, `Booking`), implemented JWT authentication with `bcrypt` and `RolesGuard` RBAC, and built REST endpoints with DTO validation, search/filter pagination, late-return fine calculation, and space-booking overlap checks.
- **Frontend Application (`client/`):** Built the React catalog, debounced search bar, genre filter, book detail page, `ReadingListContext` (`useReducer` + `localStorage`), JWT login/registration flows, protected routes, study space booking form, and librarian admin dashboard.
- **Testing & Deployment (`api/test/`, `README.md`, `DEPLOYMENT.md`):** Wrote unit tests for `calculateFine` and `BookingsService`, built the Supertest E2E test suite, and deployed the backend to Render and frontend to Vercel.