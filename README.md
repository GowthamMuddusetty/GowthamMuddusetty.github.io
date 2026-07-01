# Gowtham Muddusetty — Portfolio

Premium multi-page developer portfolio. **React + TypeScript + Vite + Tailwind CSS + Framer Motion.**
Deploys free to GitHub Pages.

## Prerequisites
- Node.js installed (`node -v` to check)

## First-time setup
1. Unzip and open a terminal in the project folder.
2. Add your résumé PDF to `public/` named exactly: `Gowtham_Muddusetty_Resume.pdf`
3. Install:
   ```
   npm install
   ```

## Preview locally
```
npm run dev
```
Open the printed URL (usually http://localhost:5173).

## Deploy to GitHub Pages
Your repo is `GowthamMuddusetty.github.io`.
1. Push this project to that repo (main branch).
2. Run:
   ```
   npm run deploy
   ```
3. GitHub → repo → **Settings → Pages** → Source: **Deploy from a branch** → **gh-pages / (root)** → Save.
4. Wait ~1 min → visit https://gowthammuddusetty.github.io

Routing uses `HashRouter`, so URLs look like `.../#/about` — this makes client-side
routing work on GitHub Pages with no extra config (refreshing any page won't 404).

## ⚠️ Before you deploy — verify these in `src/data.ts`
Search for `TODO` in `src/data.ts`. The **Grocery Shop** project currently has
placeholder text because I couldn't access your repo (the URL returned 404):
- Confirm the GitHub URL is correct.
- Update the description and tech stack to match your real project.

## Editing content
Everything lives in **`src/data.ts`** — profile, stats, strengths, skills,
experience, projects, education. Edit there; components read from it.

## Structure
```
src/
  main.tsx, App.tsx        app entry + routes + transitions
  data.ts                  ALL content (typed) — edit here
  types.ts                 TypeScript interfaces
  hooks/useTyping.ts
  components/
    layout/  Navbar, Footer, Backdrop
    ui/      Button, Card, SectionHeading, Pill   (reusable primitives)
  pages/     Home, About, Experience, Projects, Contact
```

## Stack
React 18 · TypeScript 5 · Vite 5 · Tailwind CSS 3 · React Router 6 · Framer Motion 11 · lucide-react
