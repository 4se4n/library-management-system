# Library Management System

A full-stack Library Management System built with **NestJS**, **Prisma**, **PostgreSQL**, and **React (Vite)**. Patrons can browse and search the book catalog, filter by genre, manage a persistent reading list, submit borrow requests, and book study spaces. Librarians can manage books/genres, approve or return borrow requests with automated late-return fine calculation, and monitor space bookings.

## Live Deployed URLs
- **Frontend (Vercel):** https://your-frontend-url.vercel.app
- **Backend API (Render):** https://your-backend-url.onrender.com

## Tech Stack
- **Frontend:** React 19, Vite, React Router DOM, Context API + `useReducer`, CSS3
- **Backend:** NestJS, TypeScript, Prisma ORM, PostgreSQL, Passport JWT, `bcrypt`, `class-validator`
- **Testing:** Jest, Supertest (Unit & E2E test suites)

## Core Features
- **Authentication & RBAC:** JWT registration and login with `bcrypt` password hashing and role-based guards (`MEMBER` vs `LIBRARIAN`).
- **Catalog Search & Filtering:** Debounced live search across book titles and authors, genre filtering, pagination, and full book detail pages.
- **Reading List & Borrow Tracking:** Persistent `localStorage` reading list context (`ADD_BOOK`, `REMOVE_BOOK`, `CLEAR_LIST`) wired to `POST /borrow-requests` and librarian return workflows with automated late-fee calculation.
- **Study Space Booking:** Overlap/conflict prevention on `POST /bookings` ensuring two bookings cannot overlap on the same space and date.
- **Librarian Admin Dashboard:** Protected `/admin` dashboard to approve/return borrow requests and review space reservations.

## Local Setup Instructions

### 1. Clone the Repository
```bash
git clone [https://github.com/4se4n/library-management-system.git](https://github.com/4se4n/library-management-system.git)
cd library-management-system