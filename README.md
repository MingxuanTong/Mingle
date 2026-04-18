# Mingle (RunAPP wireframe prototype)

A mobile web app for **running club communities**: **event discovery and registration**, **on-site check-in** (the **“Map check-in”** action completes check-in in one tap—no Run tab map, GPS, or geofencing required), a **full-screen map** on the Run tab for the running session (demo data), **Community** content and tiered leaderboards, **personal stats**, and club-leader **analytics dashboards**.

This repo is a **React + Vite** interactive wireframe / prototype driven by the PRD; data may be demo-only.

## Feature overview

| Area | Summary |
|------|---------|
| **Discover** | My registrations and recommended events; event cards show club avatar and name; no standalone “follow events” feed |
| **Run** | Available after registration and on-site check-in; full-screen map with **Start run** / **Recording** states; check-in is not completed on this tab |
| **Community** | Current club identity block plus Events / Album / Leaderboard; full-screen **Switch club** flow |
| **Profile** | Profile and edit, stats and achievements, data report; leader flows for **Publish event** and **Dashboard** (no runner/leader role toggle in the UI) |

For full product behavior—information architecture, business rules, and UI state wording—see **[PRD.md](./PRD.md)**.

## Tech stack

- **React 19**, **TypeScript**, **Vite 6**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **lucide-react** (icons)

## Local development

```bash
npm install
npm run dev
```

Vite prints the dev server URL (typically `http://localhost:5173`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Repository layout

- `src/App.tsx`, `src/main.tsx` — app entry
- `src/context/RunAppContext.tsx` — global state and demo data flow
- `src/wireframes/` — wireframe screens and main shell
- `src/data/appData.ts` — demo data
- `design-system/` — design system notes (`MASTER.md`)

## Documentation

- [PRD.md](./PRD.md) — product requirements: interaction logic, information architecture, functional behavior, and business rules only (no tech stack, map implementation, or visual design specs).

---

**Note:** The `package.json` name is `runapp-wireframes`; the repo may be referred to as **Mingle** to match this README.
