# Anton Ang Portfolio

A responsive React portfolio backed by an Express REST API, MongoDB, and
Mongoose. The site presents my background, education, services, projects, and
contact form in a multi-page experience powered by React Router.

## Features

- Responsive portfolio pages for Home, About, Projects, Education, Services, and Contact
- Reusable navigation component with client-side routing
- Express REST API with Mongoose models for contacts, projects, qualifications, and users
- JWT sign-in/sign-out with protected user management routes
- Role-based access for standard users and administrators
- Signup and sign-in pages with protected administrator dashboard
- Admin create, view, update, and delete workflows for projects and education
- Contact submissions displayed to administrators
- Bcrypt password hashing
- Contact form connected to `POST /api/contacts`
- Concurrent Vite and Nodemon development script

## Project structure

```text
Portfolio/
├── server.js
├── models/                  # Mongoose schemas
├── controllers/             # CRUD and authentication controllers
├── routes/                  # REST API routes
├── middleware/              # JWT authentication and error handling
├── client/
│   ├── src/
│   │   ├── components/      # Shared UI
│   │   ├── pages/           # Route-level portfolio pages
│   │   ├── assets/          # Images imported by React components
│   │   └── App.jsx          # Application routes and shared shell
│   ├── vite.config.js       # Vite API proxy
│   └── package.json         # Vite + Nodemon development script
├── package.json
└── README.md
```

## Run locally

Requirements: Node.js 18+, npm, and MongoDB.

### Configure MongoDB

Copy `.env.example` to `.env`, set `MONGODB_URI`, and replace `JWT_SECRET`
with a private random value. The backend uses the `Portfolio` database by
default.

```bash
copy .env.example .env
npm install
```

### Start the application

Start the API and frontend in separate terminals from the project directory:

```bash
npm start
```

```bash
npm run dev
```

Vite runs at `http://localhost:5173/`, while the Express API runs at
`http://localhost:8080/`. Vite proxies `/api` requests to Express.

The backend can also be started by itself from the repository root:

```bash
npm start
```

Create a production client build with:

```bash
npm run build
```

## REST API

Project and qualification records can be viewed publicly. Creating, editing,
and deleting records requires an administrator Bearer token. Contact creation
is public; viewing and managing submissions requires an administrator token.

| Collection | Endpoint |
| --- | --- |
| Contacts | `/api/contacts` |
| Projects | `/api/projects` |
| Qualifications | `/api/qualifications` |
| Education alias | `/api/educations` |
| Users | `/api/users` |

Health check:

```text
GET /api/health
```

Example contact body:

```json
{
  "firstname": "Anton",
  "lastname": "Ang",
  "email": "anton@example.com"
}
```

Example project or qualification body:

```json
{
  "title": "Portfolio Application",
  "firstname": "Anton",
  "lastname": "Ang",
  "email": "anton@example.com",
  "completion": "2026-11-02",
  "description": "A full-stack portfolio application."
}
```

Create a standard account with `POST /api/auth/signup`:

```json
{
  "name": "Portfolio User",
  "email": "user@example.com",
  "password": "change-me-now"
}
```

Passwords are hashed with bcrypt before storage. Sign in with
`POST /api/auth/signin`:

```json
{
  "email": "admin@example.com",
  "password": "change-me-now"
}
```

An administrator account is created at server startup using `ADMIN_EMAIL` and
`ADMIN_PASSWORD` from `.env` (defaults are shown in `.env.example`). Change
these values before deployment. Use the returned JWT as
`Authorization: Bearer <token>` for protected administrator operations:

- `GET /api/users`
- `POST /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `DELETE /api/users`
- `POST /api/auth/signout`

Sign-out returns HTTP `204 No Content`. Since JWTs are stateless, the client
should remove the token after receiving this response.

## Assignment verification checklist

1. Start MongoDB and confirm `GET http://localhost:8080/api/health` reports
   `"database": "connected"`.
2. Use Postman or Thunder Client to exercise the CRUD methods above.
3. Create a user, sign in, and use the returned Bearer token for protected user
   requests.
4. Open the client, submit the Contact page form, and verify the new document
   with `GET /api/contacts`.
5. Capture the MongoDB Compass collections, server connection log, CRUD
   responses, and JWT sign-in response for the assignment document.

## Assignment 4: testing and performance

Run the unit tests and Cypress end-to-end tests from the repository root:

```bash
npm --prefix client run test
npm --prefix client exec -- cypress install
npm --prefix client run test:e2e
```

The Cypress install command is required once on a new machine to download its
browser binary.

The unit tests cover successful and rejected contact submissions. The Cypress
suite checks browser validation and contact submission; Cypress records its
run to `client/cypress/videos/` and saves screenshots to
`client/cypress/screenshots/`. Assignment screenshots and the Cypress video used
in the Word evidence document are saved under `assignment4/evidence/`.

The production build uses route-level lazy loading so unvisited pages are not
part of the initial page download. In the baseline build, The initial
JavaScript bundle was 275.92 kB (86.15 kB gzip). After route splitting, the
entry bundle is 263.29 kB (83.78 kB gzip), and each route is emitted as a
separate chunk. Project images are also loaded lazily.

GitHub Actions runs lint, unit tests, Cypress, and a production build on pushes
to `main`/`master` and on pull requests. Cypress screenshots and recordings are
uploaded as workflow artifacts.

## Deployment

The included `render.yaml` deploys the Express API and built React client as
one Render web service. Create a MongoDB Atlas database, then create a Render
Blueprint from this repository. Add the Atlas connection URI and unique
`JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` values when Render prompts for
the unsynchronized environment variables. Keep these values in Render's
environment settings and never commit `.env`.

After deployment, check `/api/health`, visit the portfolio URL, and submit a
test contact message. Render's deployment URL is assigned when the Blueprint
is created; add that live URL and the GitHub repository link to the assignment
submission. The existing `vercel.json` configures only the client and does not
deploy the Express API.
