# Anton Ang Portfolio

A responsive React portfolio built with Vite. The site presents my background, education, services, projects, and contact form in a multi-page experience powered by React Router.

## Features

- Responsive portfolio pages for Home, About, Projects, Education, Services, and Contact
- Reusable navigation component with client-side routing
- Bundled profile and project images from `client/src/assets`
- Downloadable resume link
- Responsive styling with a warm cream, charcoal, coral, and sage palette

## Project Structure

```text
Portfolio/
├── client/
│   ├── index.html
│   ├── src/
│   │   ├── components/       # Shared UI such as navigation
│   │   ├── pages/            # Route-level portfolio pages
│   │   ├── assets/           # Images imported by React components
│   │   ├── App.jsx           # Application routes and shared shell
│   │   └── index.css         # Global design tokens and layout styles
│   └── vite.config.js
├── package.json
├── vercel.json
└── README.md
```

## Run Locally

Requirements: Node.js 18+ and Yarn or npm.

```bash
yarn install
yarn dev
```

Open the URL printed by Vite, normally `http://localhost:5173/`.

Create a production build with:

```bash
npm run build
```

## Version Control Milestones

The project is organized for milestone commits such as:

1. Initial React and Vite portfolio structure
2. Added portfolio routes and reusable navigation
3. Added project and profile assets
4. Applied responsive visual design and fixed asset imports
5. Added deployment documentation and hosting configuration

Each major milestone should be committed separately so the development history demonstrates incremental progress.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Import the repository into Vercel.
3. Keep the repository root as the project root.
4. Vercel will use `vercel.json` to build the nested `client` app and publish `client/dist`.
5. Redeploy after each pushed milestone commit.

The same build can be deployed to Netlify or another static host using `npm run build` and the output directory `client/dist`.
