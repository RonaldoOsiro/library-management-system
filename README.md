# Fieldnotes Library

Fieldnotes Library is a full-stack library management application aligned with **UN Sustainable Development Goal 4: Quality Education**. It gives patrons a polished catalog, personal reading list, borrowing requests, and shared-space booking workflow, while librarians manage books, loans, and reservations.

## Live deployment

- Frontend: **Not deployed yet**
- Backend: **Not deployed yet**
- API health: Add the public Render URL followed by `/health` after deployment.

The deployment configuration targets Netlify for the frontend and Render for the API. See [DEPLOYMENT.md](DEPLOYMENT.md) for setup steps. Update these links after both services are deployed and verified.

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
- **Testing:** Jest unit tests, Node test runner, Supertest HTTP tests, mocked Prisma services
- **Deployment:** Netlify (frontend), Render (API and PostgreSQL)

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

Coverage includes password validation and fine calculations, booking overlap and back-to-back boundaries, plus catalog HTTP pagination and query validation.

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

Screenshots have not been captured yet. Add screenshots of the deployed catalog, book detail/reading list, space booking, and librarian dashboard here after deployment.

## Individual contribution log

This project was developed individually. The public Git history records the implementation work:

| Contributor | Areas owned | Representative commits | Reflection |
|---|---|---|---|
| Ronaldo Eng. | API, client, database, tests, and deployment setup | [`424e85b`](https://github.com/RonaldoOsiro/library-management-system/commit/424e85b), [`7501d4c`](https://github.com/RonaldoOsiro/library-management-system/commit/7501d4c), [`ea6154e`](https://github.com/RonaldoOsiro/library-management-system/commit/ea6154e), [`2e81d69`](https://github.com/RonaldoOsiro/library-management-system/commit/2e81d69) | Built and documented the application individually. The repository currently has no multi-person review or pull-request evidence; do not present it as team collaboration. |

The repository is public at [RonaldoOsiro/library-management-system](https://github.com/RonaldoOsiro/library-management-system). The commit history is available there; no pull-request review is claimed for this individual project.
