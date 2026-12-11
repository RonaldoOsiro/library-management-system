# Fieldnotes Library

Fieldnotes Library is a full-stack library management application aligned with **UN Sustainable Development Goal 4: Quality Education**. It gives patrons a polished catalog, personal reading list, borrowing requests, and shared-space booking workflow, while librarians manage books, loans, and reservations.

## Live deployment

- Frontend: **Add the public Vercel or Netlify URL**
- Backend: **Add the public Render or Railway URL**
- API health: `https://YOUR-BACKEND-URL/health`

The live frontend and backend must use the same repository revision documented in the submission.

## Features

- Responsive catalog with search, genre filtering, sorting, pagination, and book detail pages
- JWT authentication with public patron registration and librarian access control
- Reading list persisted in the browser and submitted as a borrow request
- Librarian catalog management and borrow-request status/fine workflows
- Shared-space booking with server-side overlap and date validation
- Librarian reservation dashboard
- SDG 4 messaging integrated into the application experience

## Advanced feature

**Shared study-space scheduling** is the stretch feature. Patrons select an active space and time range; the API rejects past-end ranges and any overlap with an existing non-cancelled reservation in a serializable transaction.

## Tech stack

- **Frontend:** React 19, Vite, React Router, Lucide icons
- **Backend:** NestJS, TypeScript, Prisma, PostgreSQL
- **Auth:** JWT, Passport, bcrypt
- **Validation:** class-validator and class-transformer
- **Testing:** Jest, Supertest/Node test, mocked Prisma services
- **Deployment:** Vercel/Netlify for the frontend; Render/Railway for the API

## Local setup

### API

```bash
cd api
cp .env.example .env
npm ci
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

Set `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGINS`, and `SEED_USER_PASSWORD` in `api/.env`. `SEED_USER_PASSWORD` must be at least 12 characters.

### Client

```bash
cd client
cp .env.example .env
npm ci
npm run dev
```

Set `VITE_API_URL=http://localhost:3000` in `client/.env`.

## Demo accounts

After seeding, the librarian and patron accounts use the private password from `SEED_USER_PASSWORD`.

- Librarian: `librarian@library.com`
- Patron: `patron@library.com`

Public registration always creates a `PATRON`; public requests cannot assign librarian roles.

## Testing

```bash
cd api
npm test
npm run test:e2e
npm run build

cd ../client
npm run build
```

Coverage includes password validation, fine calculations, booking overlap rules, and catalog HTTP behavior.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for the production configuration. The backend build must run:

```bash
npm ci
npm run prisma:generate
npm run prisma:deploy
npm run build
```

The production start command is `npm run start:prod`. Set `CORS_ORIGINS` to the exact deployed frontend origin.

## API overview

- `GET /health` - deployment health check
- `POST /auth/register`, `POST /auth/login`
- `GET /books`, `GET /books/:id`
- `POST|PATCH|DELETE /books/:id` - librarian only
- `GET /genres`
- `POST /borrow-requests` - authenticated patron
- `GET|PATCH /borrow-requests` - librarian only
- `GET /spaces?activeOnly=true`
- `POST /bookings` - authenticated patron
- `GET /bookings` - librarian only

Postman examples are available in [docs/postman_collection.json](docs/postman_collection.json).

## Screenshots

Add final screenshots to the submission Google Doc or this README:

- Catalog on desktop and mobile
- Book detail and reading list
- Shared-space booking
- Librarian dashboard

## Individual contribution log

For a team submission, add one row per member:

| Member | Areas owned | Key commits / PRs | Reflection |
|---|---|---|---|
| Name | Backend, frontend, testing, deployment, or docs | Link commits and pull requests | 2-4 sentences |

This repository's Git history should show meaningful, reviewable feature commits.
