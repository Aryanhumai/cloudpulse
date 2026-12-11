# CloudPulse API

Express and Mongoose API for CloudPulse. Requires Node.js 18+ and a reachable MongoDB instance.

## Configuration

Copy `.env.example` to `.env`, then set:

- `MONGODB_URI` — MongoDB connection string.
- `JWT_SECRET` — random secret, at least 32 characters.
- `PORT` — optional port (default `5000`).
- `CLIENT_ORIGIN` — optional browser origin (default `http://localhost:5173`).

## Run

```powershell
npm install
npm run dev
```

The API connects to MongoDB before listening. `GET /api/health` reports process health. Authentication endpoints are `POST /api/auth/register` and `POST /api/auth/login`. Monitor routes under `/api/monitors` require an `Authorization: Bearer <token>` header and are scoped to the authenticated user. See the [root README](../README.md) for all endpoints and client setup.

## Test

```powershell
npm test
```
