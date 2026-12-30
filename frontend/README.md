# MessFit frontend

React app built with Vite, Tailwind CSS and React Router. Every page is a placeholder for now: nothing is saved and there is no login yet.

## Run it locally

Needs Node.js 20.19 or newer.

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local server with live reload |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code with oxlint |

## Structure

```
src/
├── components/   # Navbar, Hero, Card, Footer, Layout, PageHeader, WeekBoard
├── pages/        # Home, Dashboard, About, Login, NotFound
├── assets/       # Illustrations
├── App.jsx       # Routes
└── index.css     # Tailwind import, colours and font
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/dashboard` | Dashboard |
| `/about` | About |
| `/login` | Log in |

## Deploying on Vercel

Import the repo with **Root Directory** set to `frontend`. `vercel.json` sets the framework to Vite and sends every path to `index.html`, so links like `/dashboard` work when opened directly.
