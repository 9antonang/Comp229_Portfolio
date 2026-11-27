# Anton Ang Portfolio - Assignment 3

A responsive React portfolio backed by an Express REST API, MongoDB, and
Mongoose. The site presents my background, education, services, projects, and
contact form in a multi-page experience powered by React Router.

## Features

- Responsive portfolio pages for Home, About, Projects, Education, Services, and Contact
- Reusable navigation component with client-side routing
- Express REST API with Mongoose models for contacts, projects, qualifications, and users
- JWT sign-in/sign-out with protected user management routes
- Admin and user roles with role-based protected CRUD routes
- Signup and signin forms with local state and JWT session state
- Projects and education pages connected to MongoDB CRUD APIs
- Administrator dashboard for contact submissions and registered users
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

From the client directory, the development script starts both Vite and
Nodemon:

```bash
cd client
npm install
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

Each resource supports `GET /`, `GET /:id`, `POST /`, `PUT /:id`, and
`DELETE /:id`. The collection endpoint also supports `DELETE /`.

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

Create a user with `POST /api/users`:

```json
{
  "name": "Administrator",
  "email": "admin@example.com",
  "password": "change-me-now"
}
```

Passwords are hashed with bcrypt before storage. Sign in with
`POST /api/users/signin`:

```json
{
  "email": "admin@example.com",
  "password": "change-me-now"
}
```

Copy the returned JWT into an `Authorization` header using `Bearer <token>`
for protected user routes:

- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `DELETE /api/users`
- `POST /api/users/signout`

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

## Deployment

The included `vercel.json` builds the nested Vite client and publishes
`client/dist`. Keep secrets in the hosting provider's environment variables;
never commit `.env`.
