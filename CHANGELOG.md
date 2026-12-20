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
- **Decision & justification:** Query params for list state (`?page=` and `?search=`) plus a nested param route for details (`/character/:id`). Justification (student): "query params is the state of the list - you can make back and forward, you can reload without losing filters, but nested route for details as it's a separate resource."
- **Concepts explained:** Nested `Outlet` for master-detail alongside preserved query params.
- **TODO:** Implement route structure (Step 3).

## 2026-12-19 — Step 1: project setup and folder architecture

- **Did:** Installed `react-router` (`^8.5.4`, in `dependencies`). Folder layout in `src/`: `components/`, `services/`, `types/`, `styles/`, `utils/`. Added the first service (`services/getCatalogueData.ts`, plain `async` function) and the first shared types (`types/index.ts`, `ContentItemProps`). `App.tsx` is still the starter placeholder; routing is not wired yet (Step 3).
- **Options considered:** Folder split by responsibility (services / components / styles / utils) vs a flat `src/` layout. Reading: `docs/TASK.md` (Feature 1 setup), `docs/router.md`.
- **Decision & justification:** Services / components / styles / utils split. Justification (student): "a minimal architecture: services for fetching data, utils for formatting data and additional services, components for storing components and their data, styles for the page styles."
- **Concepts explained:** Plain `async` service functions cannot call `useEffect`; fetching is started from a component, hook, or route loader.
- **TODO:** Replace `any` from `response.json()` with explicit types; add `response.ok` handling; check the `episode` field type against the Rick & Morty API docs; add page and search parameters to the service (Step 2).

## 2026-12-19 — Step 2: service with page and search parameters

- **Did:** `getCatalogueData(page = 1, search = '')` returns `CharacterResponse` and throws on a failed response. `getCatalogueDataById(id)` returns `Character` and throws on a failed response. Types in `types/index.ts` match the Rick & Morty API (`episode: string[]`, `info`/`results`). The `.env` URL has no trailing slash.
- **Options considered:** Encoding the search value: `encodeURIComponent` vs `URLSearchParams`. Reading: MDN (URL encoding, `URLSearchParams`). Trusting the response shape via type annotation vs validating it at runtime. Reading: TypeScript handbook (`unknown` and narrowing).
- **Decision & justification:** Deferred by student — search encoding and response-shape validation both left for now. Revisit search encoding before Step 5 (search) and response validation before deployment.
- **Concepts explained:** URL encoding of query values; why a type annotation doesn't check runtime data.
- **TODO:** Revisit search encoding (Step 5); revisit response validation (before deploy); add `vite-env.d.ts` typing for `VITE_` variables if you want to remove `any` from `import.meta.env`.

## 2026-12-19 — Provider location: `main.tsx` vs `App.tsx`

- **Did:** Recorded where `RouterProvider` lives. Not implemented yet (Step 3).
- **Options considered:** `RouterProvider` in `App.tsx` (App becomes the router wrapper) vs `RouterProvider` in `main.tsx` (App becomes layout only). Criteria: how easily `App` can be tested on its own, and whether `App` should hold only layout.
- **Decision & justification:** `RouterProvider` in `main.tsx`. Justification (student): "at this stage the app is initialized, better to leave App with the layout only, it's also easier for testing purposes."
- **Concepts explained:** Separation between the app shell (`App`: layout and `Outlet`) and the router setup (`main.tsx`).
- **TODO:** Wire `RouterProvider` in `main.tsx` when Step 3 is implemented.

## 2026-12-19 — Search value encoding (revisits Step 2 deferral)

- **Did:** Chose how the search value will be put into the URL. Not implemented yet (Step 5).
- **Options considered:** `encodeURIComponent` vs `URLSearchParams` (builds the whole query string from key/value pairs). Criteria: whether each parameter is encoded by hand or the whole set at once, and how well it handles several parameters (`page` and `search` together).
- **Decision & justification:** `URLSearchParams`, marked tentative by the student. Justification (student): "it can work with the whole bunch, rather than separate params." Confirm this when Step 5 is implemented.
- **Concepts explained:** URL query strings are built from key/value pairs and must be encoded.
- **TODO:** Use `URLSearchParams` in the service when implementing search (Step 5); confirm the choice then.

## 2026-12-19 — Router file location: `pages/` folder

- **Did:** Recorded where route-related files go in Step 3. Not implemented yet.
- **Options considered:** Put route configuration and page components in a `pages/` folder vs keep them in `components/` (the router file and page components together with other UI components). Criteria: whether page components (catalog, about, 404) are different from reusable components, and whether the router file needs its own home.
- **Decision & justification:** `pages/` folder for the route pages. Justification still owed (student said "there will be folder pages for it").
- **Concepts explained:** Pages are route-level components rendered by the router; components are reusable pieces used inside pages.
- **TODO:** Decide where the router configuration file goes (inside `pages/`, or at `src/` level); add a one-line reason.

## 2026-12-19 — Missing or invalid `page` param handling

- **Did:** Decided how the `/` loader handles a missing or invalid `?page=` query parameter (not implemented yet).
- **Options considered:** Redirect to `/?page=1` from the loader vs treat as page 1 without changing the URL. Criteria: keeping `page` always present in the URL, shareable links, predictable Back/Forward navigation. Reading: React Router docs (`redirect` from loaders, `request.url`).
- **Decision & justification:** Redirect to `/?page=1` when `page` is missing or invalid — "The page number will always be present in the URL. The URL always reflects the current pagination state. Users can copy and share links. Browser Back and Forward navigation will behave predictably."
- **Concepts explained:** Using `redirect` inside a route loader.
- **TODO:** Implement the `/` loader redirect and decide on pagination controls (`<Link>` vs `setSearchParams`) and where `useLoaderData` is called (`ContentPage` vs `Content`).

## 2026-12-19 — Pagination control mechanism (`<Link>` vs `setSearchParams`)

- **Did:** Decided how pagination controls update the URL (not implemented yet).
- **Options considered:** React Router `<Link>` with a computed `to` vs `setSearchParams` from `useSearchParams`. Criteria: real navigation (shareable, Back/Forward) and preserving other query params (like `search`).
- **Decision & justification:** React Router `<Link>` — "Back and Forward work."
- **Concepts explained:** Using `<Link>` for URL-driven pagination.
- **TODO:** Build pagination `<Link>` controls preserving existing query params; decide where `useLoaderData` is called (`ContentPage` vs `Content`).

## 2026-12-19 — Where `useLoaderData` is called (`ContentPage` vs `Content`)

- **Did:** Decided which component reads the `/` route loader data (not implemented yet).
- **Options considered:** `ContentPage` calls `useLoaderData()` and passes data via props to `Content` vs `Content` calls `useLoaderData()` directly. Criteria: separation of route-level data from presentational components and unit testability.
- **Decision & justification:** Declined by student — chose `ContentPage` to read loader data using `useLoaderData()` and pass it to `Content` through props, but gave no reason. Justification still owed.
- **Concepts explained:** Route-level page component vs presentational component receiving props.
- **TODO:** Implement `/` loader, `ContentPage` `useLoaderData`, `Content` props, pagination `<Link>` controls, and loading state.

## 2026-12-20 — Reading current page for pagination (`useSearchParams` vs props)

- **Did:** Implemented URL-synced pagination in `src/components/Content.tsx` using `useSearchParams()`, `URLSearchParams` (preserving existing query params), Previous/Next `<Link>` controls gated by `data.info.prev` / `data.info.next`, and a `Page X of Y` indicator.
- **Options considered:** Reading `page` inside `Content` via `useSearchParams()` vs passing `page` down from `ContentPage` via props. Criteria: keeping pagination synced to the URL and preserving other query params.
- **Decision & justification:** Declined by student — chose `useSearchParams()` in `Content`, but gave no reason. Justification still owed.
- **Concepts explained:** Cloning `searchParams` with `new URLSearchParams(searchParams)` so updating `page` preserves other query params.
- **TODO:** Add loading state with `useNavigation()` in `ContentPage.tsx`; verify with `pnpm build`, `pnpm lint`, and browser check.

## 2026-12-20 — Search form placement (`Header` vs `Content`)

- **Did:** Decided where the search form lives (not implemented yet).
- **Options considered:** Search form in `Header` vs inside `Content` next to the list. Criteria: which component owns search and whether search is available from any page.
- **Decision & justification:** Search form in `Header` — "to provide Back and Forward functionality between the pages."
- **Concepts explained:** URL-driven search from a shared layout component.

## 2026-12-20 — Search submission method

- **Did:** Decided how the search form submits its value (not implemented yet).
- **Options considered:** React Router `<Form method="get" action="/">` vs a form calling `setSearchParams` / `useNavigate` vs updating the URL on every keystroke. Criteria: each keystroke creating a history entry, and whether the search is reflected in the URL on submit.
- **Decision & justification:** `<Form method="get" action="/">` — "to submit search through URL navigation."
- **Concepts explained:** GET forms submit only their own named fields, so `page` must be added deliberately (or the loader's redirect handles it).
- **TODO:** Add `page=1` to the submit (hidden field or loader logic), keep `search` through the `/` loader redirect, and confirm `URLSearchParams` in the service.
