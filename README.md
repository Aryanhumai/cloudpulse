# CloudPulse

CloudPulse is a full-stack API monitoring dashboard. Create an account, register public HTTP/HTTPS endpoints, and run on-demand checks to see availability and response time.

## Requirements

- Node.js 18 or newer
- MongoDB (local or hosted)

## Setup

1. Configure the API:

   ```powershell
   Copy-Item server\.env.example server\.env
   ```

   Set `MONGODB_URI` to your MongoDB connection string and replace `JWT_SECRET` with a random secret of at least 32 characters. `CLIENT_ORIGIN` defaults to `http://localhost:5173`.

2. Install both applications:

   ```powershell
   npm install --prefix server
   npm install --prefix client
   ```

3. In separate terminals, start the API and frontend:

   ```powershell
   npm run dev --prefix server
   npm run dev --prefix client
   ```

   Open the Vite URL printed in the client terminal. The Vite development server proxies `/api` requests to `http://localhost:5000`.

## API

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | No | API process health |
| POST | `/api/auth/register` | No | Create an account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/monitors` | Bearer token | List your monitors |
| POST | `/api/monitors` | Bearer token | Add a public endpoint |
| POST | `/api/monitors/:id/check` | Bearer token | Run and save an HTTP health check |
| DELETE | `/api/monitors/:id` | Bearer token | Delete your monitor |
| GET | `/api/incidents` | Bearer token | List your incidents, newest first; optional `status` and `severity` filters |
| PATCH | `/api/incidents/:id` | Bearer token | Advance an incident status and optionally add a triage note |

Health checks use an eight-second timeout, do not follow redirects, and reject local or private network destinations. Users can access only their own monitors.

### Incident triage

Every failed monitor check automatically opens an `Open` incident. Repeated failures for a monitor are deduplicated while an incident for that monitor remains active. Unreachable checks and HTTP 5xx responses are `Critical`; other failed HTTP responses are `High`. Resolving an incident closes it, so a later failure can open a new incident.

Incident statuses move forward in order: `Open` → `Investigating` → `Resolved`. To advance an incident, send the next status and optionally include a note:

```http
PATCH /api/incidents/<incident-id>
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "Investigating",
  "note": "Checking the upstream service and recent deploys."
}
```

The `GET /api/incidents` endpoint returns all statuses by default, including the populated monitor summary and triage-note history. Filter with `?status=Open` or `?severity=Critical`; both filters can be combined. Valid statuses are `Open`, `Investigating`, and `Resolved`; valid severities are `Critical`, `High`, `Medium`, and `Low`. Status updates must follow the forward sequence; notes are optional and limited to 2,000 characters.

## Checks

```powershell
npm test --prefix server
npm run build --prefix client
```

Server tests exercise URL validation and health-check results; the client command creates a production build in `client/dist`.


## Screenshots

### Control Room Overview
![CloudPulse Overview Dashboard](screenshots/dashboard.png)

### Incident Triage Workflow
![CloudPulse Incident Triage](screenshots/incident-triage.png)