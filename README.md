# Joshua Vu — Software Engineering Portfolio

My personal portfolio website, showcasing my education, technical skills, and software projects. I'm a recent Computer Science graduate from the University of Colorado Denver (B.A., December 2026).

**Live site:** [joshua-vu.netlify.app](https://joshua-vu.netlify.app)

## Featured Projects

| Project | Description | Tech |
|---|---|---|
| **Lynxloop** | Campus marketplace web app with listings, buyer/seller messaging, favorites, saved searches, and trade requests | PHP, MySQL, JavaScript, Docker, Apache |
| **ElsTracker** | Game character planner for managing character information and gear loadouts | React, TypeScript, Node.js, Express, SQLite, Prisma, JWT, Tailwind CSS, Python |
| **Pinspire** | Color-first, Pinterest-style Android app with Color DNA palettes, Moodboard Studio, camera and sound "lenses", and shared group boards | Java, Android Studio, Firebase Auth, Cloud Firestore, CameraX, Glide |

## Built With

- **React 19** with **TypeScript** for reusable, type-checked UI components
- **Vite** for the development server and production builds
- **Tailwind CSS 4** for styling
- **React Router** for the separate home and projects pages
- **ESLint** for code quality

## Running Locally

Requires [Node.js](https://nodejs.org/) (version 20.19+ or 22.12+).

```bash
git clone https://github.com/LeaveItBlank48/joshua-portfolio.git
cd joshua-portfolio
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

## Project Structure

```text
src/
├── components/   Reusable pieces: Navbar, Footer, ProjectCard
├── data/         Project content (projects.ts)
├── pages/        Home and Projects pages
├── App.tsx       Shared layout and page routes
└── main.tsx      App entry point
```

Project details live in `src/data/projects.ts`, so adding or editing a project doesn't require touching any layout code.
