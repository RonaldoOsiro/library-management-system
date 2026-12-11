# Deployment

## Render + Netlify setup

The repository includes `render.yaml` for the API and PostgreSQL database and `netlify.toml` for the React client.

### API and database

1. Push this repository to GitHub.
2. In Render, create a new Blueprint and select the repository.
3. Render creates the `library-management-db` PostgreSQL database and `library-management-api` web service.
4. In the API service, set `CORS_ORIGINS` to the public Netlify URL after the client is deployed.
5. Redeploy the API. The API applies Prisma migrations at startup and exposes `/health` for health checks. On Render's free plan, the API may sleep when idle and the free PostgreSQL database expires after 30 days.

### Client

1. In Netlify, create a new site from this repository.
2. Netlify reads `netlify.toml` automatically.
3. Set `VITE_API_URL` to the public Render API origin, for example `https://library-management-api.onrender.com`.
4. Deploy the site.
5. Add the resulting Netlify URL to the Render API service's `CORS_ORIGINS` environment variable and redeploy it.

For demo data, set `SEED_USER_PASSWORD` only on the API service, then run `npm run prisma:seed` in a disposable database. Never commit this password or any `.env` file.

## API

1. Provision PostgreSQL and set `DATABASE_URL` and a long random `JWT_SECRET` in the deployment environment. Set `PORT` if the host requires a specific port.
2. Install API dependencies from `api/` with `npm ci`.
3. Generate the Prisma client and apply committed migrations with `npm run prisma:generate` and `npm run prisma:deploy`.
4. Build and start with `npm run build` and `npm run start:prod`.
5. To initialize a demo database, configure `SEED_USER_PASSWORD` to a private password (at least 12 characters) and run `npm run prisma:seed` against a disposable database.

Do not expose database credentials, JWT secrets, or seed passwords in the client or commit local `.env` files.

## Client

1. Set `VITE_API_URL` to the public API origin at client build time (for example, in the hosting provider's environment configuration).
2. Install and build from `client/` with `npm ci` and `npm run build`.
3. Serve the generated `client/dist/` directory using a static host configured to fall back to `index.html` for React Router routes.

`VITE_` variables are included in browser bundles. Only configure public values such as the API base URL there; never put secrets in client environment variables.
