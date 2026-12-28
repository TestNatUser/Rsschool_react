# Decision log — Mini-shop (Task 3)

## 2026-12-28 — State library choice

- **Did:** Decided on Zustand for global state management and installed `zustand`.
- **Options considered:** Redux Toolkit vs Zustand. Criteria: structure vs boilerplate, selective subscriptions (partial updates), immutability model, tooling/persistence middleware, testability/store reset, and Task 4 pairing (Redux → RTK Query, Zustand → TanStack Query). Reading: `docs/state-management.md` → _Theory_ and _Questions to weigh_.
- **Decision & justification:** Zustand — "Toolkit normally for big projects, for this task it would be redundant."
- **Concepts explained:** Selective subscriptions and Task 4 query-library pairing.
- **TODO:** Finalize cart item shape, persistence approach, router choice, and Context-vs-store rationale.

## 2026-12-28 — Store shape, product fetching, and cart persistence

- **Did:** Decided where products live, the cart item shape, how totals are derived, and how the cart is persisted. Installed `@tanstack/react-query` for product fetching.
- **Options considered:** Products in Zustand vs fetched separately; cart item as `{ id, quantity }` vs a copy of the product; stored totals/count vs derived selectors; `persist` middleware vs a custom `localStorage` sync hook. Criteria: server data vs client state, avoiding stale/duplicated data, rehydration before products load, testability. Reading: `docs/state-management.md` (Zustand path).
- **Decision & justification:** Products stay outside Zustand and are fetched with TanStack Query (server data — Query handles caching/loading/refetching); cart items store only `{ productId, quantity }` to avoid duplicating product info and stale prices/availability; `totalPrice`/`itemCount` are derived, not stored, to avoid sync inconsistencies; Zustand `persist` saves cart items to `localStorage` so the cart survives reload; cart items are kept even before products load and matched by ID once the API responds; prices/availability must be validated on the backend at checkout since frontend/`localStorage` state cannot be trusted.
- **Concepts explained:** Server state vs client state; derived state vs stored state; rehydration order (persisted cart vs pending product query); totals therefore need product prices joined in at read time (selector/hook combining cart + query data), not from the cart store alone.
- **TODO:** Decide light router vs no router for "persists across navigation" (Feature 4); decide theme Context shape; write Context-vs-store rationale (Feature 6); decide testing strategy and E2E scope.

## 2026-12-28 — Router choice

- **Did:** Decided on React Router with multiple routes (`/`, `/cart`, `/checkout`) and installed `react-router`.
- **Options considered:** React Router vs TanStack Router vs no router. Criteria: what "persists across navigation" (Feature 4) in `docs/TASK.md` requires, setup cost vs prior Routing task knowledge, and stack pairing. Reading: `docs/router.md`.
- **Decision & justification:** React Router — "using a real router if the shop has multiple pages" (`/`, `/cart`, `/checkout`).
- **Concepts explained:** How a shared layout + `Outlet` keeps the cart summary visible and state preserved across route transitions.
- **TODO:** Decide theme Context shape and Context-vs-store rationale (Feature 6); build cart store, product query, layout/routes, and theme Context.

## 2026-12-28 — Theme via Context vs Cart in Store

- **Did:** Scaffolded `src/context/ThemeContext.tsx` (theme via Context API, toggling `data-theme` on `<html>` in `useEffect`) and `src/services/products.ts` (FakeStore API + TanStack Query `useProducts` hook).
- **Options considered:** Theme in React Context vs theme in Zustand store; cart in Zustand vs cart in Context. Criteria: update frequency, number of consumers, and Context having no selective subscription. Reading: `docs/context-api.md` → _Understanding Context API_.
- **Decision & justification:** React Context for theme and Zustand for cart — "Theme is configuration rather than business state. It changes relatively infrequently. Many components need access to it. React Context is sufficient without introducing another store dependency." (Cart stays in Zustand because it changes frequently and benefits from selective subscriptions.)
- **Concepts explained:** Why `data-theme` on `document.documentElement` is updated inside `useEffect`.
- **TODO:** Add the written Context-vs-store rationale (Feature 6); wire `QueryClientProvider`, `ThemeProvider`, and React Router layout + pages (`/`, `/cart`, `/checkout`).

## 2026-12-28 — Unit and E2E tests deferred

- **Did:** Built the Mini-shop app (products via TanStack Query, cart in Zustand with `persist`, theme via Context, React Router layout with `/`, `/cart`, `/checkout`); split `CartPage` row into a `CartItemRow` helper to clear the Oxlint max-lines-per-function warning. No new tests written this session.
- **Options considered:** Unit tests (Vitest + RTL: store actions/selectors, components, theme Context, mocked product API) and Playwright E2E (add to cart, change quantity, cart persists across navigation/reload, theme toggle; `page.route` stub vs real API; page-object vs inline locators). Criteria: coverage thresholds, CI reliability, deterministic network handling. Reading: `docs/README.md` → Vitest / RTL / Playwright links.
- **Decision & justification:** Deferred by student — revisit before submission. Skipping tests forfeits Feature 8 (10 pts) and Feature 9 (15 pts), and risks penalties (coverage below thresholds; -30 for no E2E), so this must be revisited to submit a complete Task 3.
- **Concepts explained:** Score/penalty impact of deferring tests; the existing starter `App.test.tsx` will need updating (providers + router) when tests are revisited.
- **TODO:** Revisit unit tests (store, components, theme Context; mock FakeStore API) and E2E tests (add/change quantity/persist/theme) before submission; deploy app; add live link to PR.

## 2026-12-28 — Unit testing strategy (MSW + Vitest + RTL)

- **Did:** Decided on the unit testing strategy and installed `msw` (`devDependencies`).
- **Options considered:** `vi.spyOn(globalThis, 'fetch')` vs `vi.mock('../services/products')` vs MSW (Mock Service Worker). Criteria: closeness to real app behavior, setup/boilerplate cost, test isolation. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** MSW — "provides the most realistic testing environment while keeping the actual application logic intact" (real `fetchProducts` + TanStack Query execute, reusable handlers for loading/success/error/empty states). Direct unit tests for `cartStore` (resetting store + `localStorage`), RTL for `ThemeContext`, and RTL + MSW for components/pages.
- **Concepts explained:** Intercepting HTTP at the network boundary with MSW `setupServer` in Vitest.
- **TODO:** Configure MSW server in `vitest.setup.ts`; write unit tests for `cartStore`, `ThemeContext`, and pages/components; verify `pnpm coverage`.

## 2026-12-28 — E2E scope & structure (Playwright)

- **Did:** Replaced `e2e/example.spec.ts` with Mini-shop Playwright E2E specs covering add to cart, change quantity, cart persistence across navigation and reload, and theme toggle.
- **Options considered:** Stubbing FakeStore API with `page.route` vs hitting the real API; page-object helper vs inline role-based locators. Criteria: CI reliability, determinism, no rate limits, and keeping E2E on user-visible behavior. Reading: `docs/README.md` → Playwright links.
- **Decision & justification:** `page.route` mocked API responses with inline role-based locators — "Use mocked API responses for predictable E2E scenarios and keep a small number of tests against the real API only if external integration needs verification."
- **Concepts explained:** Intercepting external API requests in Playwright via `page.route` and verifying `localStorage` persistence with `page.reload()`.
- **TODO:** Deploy the app with SPA fallback to `index.html` and open PR into `state-management`.
