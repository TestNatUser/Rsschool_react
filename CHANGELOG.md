# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router library choice

- **Did:** Decided on the routing library for the Character Catalog SPA (not yet installed).
- **Options considered:** React Router (`react-router`) vs TanStack Router (`@tanstack/react-router`). Criteria: TypeScript type-safety for params/search params, setup complexity, nested layouts/`Outlet`, and pairing with later state/query choices. Reading: `docs/TASK.md` (Required theory — React Router & TanStack Router docs).
- **Decision & justification:** Chose React Router — "my application isn't yet so heavy so I presume it's the best choice for it."
- **Concepts explained:** Why `useEffect` belongs in components/hooks rather than plain `services/` functions (`getRecords` should be a plain `async` function).
- **TODO:** Install `react-router`.

## 2026-12-16 — React Router mode (Data vs Declarative)

- **Did:** Decided on the React Router mode before configuring routes.
- **Options considered:** Data mode (`createBrowserRouter` + `RouterProvider` with loaders) vs Declarative mode (`<BrowserRouter>` + `<Routes>` with component-driven fetching). Criteria: where data loading and pending/error states are handled, testability (`createMemoryRouter` vs `MemoryRouter`). Reading: `docs/TASK.md` (Required theory — React Router docs).
- **Decision & justification:** Chose Data mode — "I want data loading and pending states without a full framework."
- **Concepts explained:** Data mode vs Declarative mode overview.
- **TODO:** Configure `createBrowserRouter` and `RouterProvider`.

## 2026-12-16 — URL schema for pagination, search, and master-detail

- **Did:** Decided on the URL schema for list state and selected detail view.
- **Options considered:** Query params for list state + nested param route for details (`/?page=2&search=rick` and `/character/:id?page=2&search=rick`) vs path params (`/:page/:id`) vs all query params. Criteria: keeping `page` (always present, even `?page=1`) and `search` in sync with the URL while opening/closing a detail route via `Outlet`. Reading: `docs/router.md` / `docs/TASK.md`.
- **Decision & justification:** Declined by student — chose query params for list state + nested param route for details (`/?page=2&search=rick` and `/character/:id?page=2&search=rick`), but gave no reason. Justification still owed.
- **Concepts explained:** Nested `Outlet` for master-detail alongside preserved query params.
- **TODO:** Collect one-line justification for the URL schema; implement route structure.

## 2026-12-19 — Step 1: project setup and folder architecture

- **Did:** Installed `react-router` (`^8.5.4`, in `dependencies`). Folder layout in `src/`: `components/`, `services/`, `types/`, `styles/`, `utils/`. Added the first service (`services/getCatalogueData.ts`, plain `async` function) and the first shared types (`types/index.ts`, `ContentItemProps`). `App.tsx` is still the starter placeholder; routing is not wired yet (Step 3).
- **Options considered:** Folder split by responsibility (services / components / styles / utils) vs a flat `src/` layout. Reading: `docs/TASK.md` (Feature 1 setup), `docs/router.md`.
- **Decision & justification:** Declined by student — chose the services / components / styles / utils split but gave no reason. Justification still owed.
- **Concepts explained:** Plain `async` service functions cannot call `useEffect`; fetching is started from a component, hook, or route loader.
- **TODO:** Replace `any` from `response.json()` with explicit types; add `response.ok` handling; check the `episode` field type against the Rick & Morty API docs; add page and search parameters to the service (Step 2).
