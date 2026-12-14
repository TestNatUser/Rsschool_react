# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Project folder structure

- **Did:** Agreed on a 4-folder layout under `src/`: `components/`, `services/`, `types/`, and `hooks/`.
- **Options considered:** 2 folders (`components/`, `services/`) vs. adding lightweight supporting folders (`types/`, `hooks/`, optional `utils/` or `state/`).
- **Decision & justification:** Chose 4 folders (`components`, `services`, `types`, `hooks`) — minimal layers for a simple app: UI in `components`, weather API calls in `services`, shared interfaces/types in `types`, and custom hooks in `hooks`.
- **Concepts explained:** Typical lightweight folder structure for a small React + TypeScript API app; separation of UI, API calls, shared types, and custom hooks.
- **Skills used:** /explain
- **TODO:** Decide state ownership for `SearchBar` (controlled city input + units selector) and build the first UI slice.

## 2026-12-10 — Layout & SearchBar state ownership

- **Did:** Planned the initial layout (`Header`, `SearchBar` with city input, Search button, and `UnitSelector` radio buttons, plus `Body`) and decided where search input and units state live.
- **Options considered:** Option A (state inside `SearchBar`, emitting `onSearch(city, units)` on submit) vs. Option B (state lifted into `App` and passed as props). Criteria: whether anything outside `SearchBar` needs the live input before submit; prop cleanliness and testability. Reading: `docs/hooks.md` → _Basic Hooks_ (`useState`).
- **Decision & justification:** Chose Option B (lifted into `App`) — because the body needs to know what is being typed as it changes its content.
- **Concepts explained:** Lifting state up vs. keeping form state local to a component.
- **TODO:** Implement `Header`, `SearchBar` (with `UnitSelector`), and `Body` placeholder in `src/components/`, plus shared `Units` type in `src/types/`.
- **Updated (2026-12-11):** Switched to **Option A** (state kept inside `SearchBar`, emitting `onSearch(city, units)` to `App` on submit) — matches the implemented `SearchBar.tsx` and `App.tsx` where `App` only needs the submitted `query`, not every keystroke.

## 2026-12-10 — Type file organization

- **Did:** Chose where the shared types from `TASK.md` (Feature 4) live.
- **Options considered:** Option 1 (all types in one file), Option 2 (one file per type), Option 3 (grouped by domain). Criteria: number of types, dependencies between types, how many files import them, and the grader's view of the shared contract. Reading: TypeScript Handbook → Modules.
- **Decision & justification:** Option 1 (single file) — "keep it small, keep it simple" (KISS) at this stage.
- **Concepts explained:** Trade-off between fewer files with simple imports and more files with tighter separation.
- **TODO:** Revisit the file split if the type list grows (for example, when the API response types are added).

## 2026-12-11 — Helper functions in src/utils

- **Did:** Moved shared helpers into `src/utils/`: `responseHandler` (generic fetch-and-check wrapper), `urlSetup` (adds query params to a `URL`), and `convertTemperature`.
- **Options considered:** Keep the logic inline in `services/weather.ts` vs. extract helpers into `src/utils/`. Criteria: readability of the service, reuse across fetch calls, and how often the same logic repeats.
- **Decision & justification:** Extract helpers into `src/utils/` — to make the code less messy.
- **Concepts explained:** Generic functions (`responseHandler<T>`) so the caller states the response type; helpers that modify a passed-in `URL` vs. return a new one.
- **TODO:** `urlSetup` still returns a new string and the callers ignore it. Make it change the `URL` it receives and check the request in the browser.

## 2026-12-11 — Custom hook `useWeather` with AbortController

- **Did:** Decided to put the weather fetch logic in a `useWeather` hook in `src/hooks/`, cancelling in-flight requests with `AbortController` in the `useEffect` cleanup.
- **Options considered:** Custom hook vs. an inline `useEffect` in a component; `AbortController` vs. a boolean `ignore` flag. Criteria: component clarity, testability, and whether an in-flight request is actually stopped. Reading: `docs/hooks.md` → _Custom Hooks_ and _Basic Hooks_ (`useEffect`).
- **Decision & justification:** Custom hook in its own file — it would overload the component file, and hooks belong in `hooks/`. `AbortController` — it actually stops the request, while an `ignore` flag only discards the result.
- **Concepts explained:** Custom-hook boundary; cancelling `fetch` with `AbortController` vs. ignoring stale responses.
- **TODO:** Test the abort path (new search while a request is in flight).

## 2026-12-11 — Units selector as radio buttons

- **Did:** Chose radio buttons for the metric / imperial selector.
- **Options considered:** Native radio buttons (styled as buttons) vs. `<button>` elements with `aria-pressed`. Criteria: semantics for a mutually exclusive choice, keyboard behavior, styling effort, and how tests query the selected unit. Reading: WAI-ARIA APG Radio Group and Button patterns.
- **Decision & justification:** Radio buttons — "I need to press only one level, and radio buttons are created for such tasks."
- **Concepts explained:** A radio group is one tab stop with arrow-key navigation; toggle buttons each take their own tab stop.
- **TODO:** Give both radios the same `name`, wrap each in a `<label>`, and use `onChange` instead of `onClick`.

## 2026-12-11 — Extract `responseHandler`

- **Did:** Moved the `response.ok` check and JSON parsing into a shared `responseHandler` in `src/utils/`.
- **Options considered:** Extract `responseHandler` vs. keep the check inline in `weather.ts`. Criteria: reuse across fetch calls, readability, and typing of `response.json()`.
- **Decision & justification:** Extract — "2 fetch calls" (the same check repeats across both calls).
- **Concepts explained:** Generic `responseHandler<T>` so each call declares its response type instead of getting `any`.
- **TODO:** The saved-location refetch will be a third call. Confirm the helper still fits once it exists.

## 2026-12-11 — useState vs useReducer for saved locations

- **Did:** Reviewed the state-tool decision for the saved-locations collection. No code written.
- **Options considered:** `useState<SavedLocation[]>` vs. `useReducer` with explicit actions. Criteria: consistency of add / remove / refetch, expressing each item's `idle → loading → success / error` lifecycle, and unit-testing the update logic. Reading: `docs/hooks.md` → _Basic Hooks_ and _Advanced Hooks_.
- **Decision & justification:** Deferred by student — the choice depends on how `localStorage` persistence is set up, so it will be made once that is decided.
- **Concepts explained:** None this step.
- **TODO:** Revisit once `useLocalStorage` (Feature 5) has its shape. Then choose `useState` or `useReducer` and log a justification.

## 2026-12-11 — Error Boundary placement and recovery

- **Did:** Chose where the Error Boundary sits and how the user recovers from its fallback UI. No code written yet.
- **Options considered:** Placement: wrap the whole app vs. only the content subtree. Recovery: a reset button that clears the error state vs. a page reload. Criteria: which state might be the source of the error, and how much of the tree has to be wrapped separately. Reading: `docs/README.md` → Error Boundary link (react.dev).
- **Decision & justification:**
  - **Placement: whole app** — "no need to cover all the components separately."
  - **Recovery: reload** — "I need to reset all states, as maybe in them will be the error."
- **Note (2026-12-11):** The earlier plan answer for placement was "content subtree." The student changed it to "whole app" on this date; the plan file is unchanged.
- **Concepts explained:** What a reload discards versus what a reset keeps; why a reset can throw the same error again.
- **Skills used:** /explain
- **TODO:** Create `src/components/ErrorBoundary.tsx`, add a render-time test-error trigger, wrap the app in `App.tsx`, and verify in the browser.

## 2026-12-11 — Error test-trigger component placement

- **Did:** Decided to create a separate component for the Error Boundary test-trigger button rendered inside `<ErrorBoundary>` in `App.tsx`.
- **Options considered:** Inside `Content.tsx`, separate `ErrorTrigger` component in `App.tsx`, or inside `Header.tsx`. Criteria: separation of responsibilities, visibility for reviewers, and styling. Reading: `docs/TASK.md` → Feature 7.
- **Decision & justification:** Separate component — to keep styling separate and clean.
- **Concepts explained:** Why the test-error button sets a state flag in `onClick` and throws during render so the Error Boundary catches it.
- **TODO:** Implement the test-trigger component, render it inside `<ErrorBoundary>` in `App.tsx`, and test it in the browser.

## 2026-12-11 — Custom `useLocalStorage` hook design

- **Did:** Decided error handling and initial-read strategy for the reusable `useLocalStorage<T>` custom hook.
- **Options considered:** Error handling: `try / catch` fallback to `initialValue` vs. letting errors throw. Initial read: lazy `useState(() => ...)` initializer vs. `useEffect` after mount. Reading: `docs/hooks.md` → _Custom Hooks_ and _Basic Hooks_ (`useState`).
- **Decision & justification:**
  - **Error handling: `try / catch` fallback** — so the app doesn't crash because of invalid or unavailable storage.
  - **Initial read: lazy `useState` initializer** — so `localStorage` is read only once during initialization, avoiding an unnecessary extra render.
- **Concepts explained:** Why synchronous `setState` in `useEffect` causes an extra render (and triggers Oxlint's rule) compared to a lazy `useState` initializer.
- **TODO:** Implement `src/hooks/useLocalStorage.ts` and then decide `useState` vs `useReducer` for the saved-locations collection (Feature 4).

## 2026-12-11 — Saved-locations state tool (`useReducer`)

- **Did:** Chose `useReducer` for managing the `SavedLocation[]` collection and per-item fetch lifecycle (`idle → loading → success / error`).
- **Options considered:** `useState<SavedLocation[]>` vs. `useReducer` with explicit actions. Criteria: centralizing add/remove/refetch updates, keeping per-item lifecycle transitions consistent, and unit-testing pure update logic in isolation. Reading: `docs/hooks.md` → _Basic Hooks_ (`useState`) and _Advanced Hooks_ (`useReducer`).
- **Decision & justification:** Chose `useReducer` — for the benefit of storing state with a `dispatch` function and easier unit testing.
- **Concepts explained:** `useState` vs. `useReducer` (actions + pure reducer function testable without rendering a component).
- **Skills used:** /explain
- **TODO:** Write the pure `savedLocationsReducer`, connect it to `useLocalStorage` + per-item refetch via `useEffect`, and build the `SavedLocations` UI component.

## 2026-12-11 — Temperature stored in the searched units

- **Did:** The service stores the API temperature as returned for the searched units. `Content` displays `tempC` with the matching unit label. The converter was removed from the service and the display, so `src/utils/convertTemperature` no longer exists. (This supersedes the `convertTemperature` mention in the 2026-12-11 "Helper functions in src/utils" entry.)
- **Options considered:** (A) Store Celsius and convert at display time through a helper. (B) Store the value in the searched units and display it as-is. Criteria: repetition across components, the per-location `units` field in the stored shape, the `tempC` name from the task, and testability. Reading: `docs/TASK.md` → Feature 4.
- **Decision & justification:** (B) — "converter is redundant, it was introduced by the misleading interface from the task where `tempC` is used instead of `temp`."
- **Concepts explained:** A converter is only needed when the stored unit differs from the displayed unit.
- **Note:** The task fixes the field name `tempC` in the stored `weather` shape (`docs/TASK.md`, Feature 4), so it can't be renamed. The value is in the searched units, which the field name doesn't show.
- **TODO:** Decide whether to add a comment on the `tempC` field stating that the value is in the searched units. Still open.

## 2026-12-11 — Duplicate saved locations (deferred)

- **Did:** Discussed whether saving the same place twice should be allowed. No code written for the rule.
- **Options considered:** Identity by city name, by coordinates, or by coordinates plus units. Behaviour on re-save: do nothing, or update the existing item's weather. The task does not define duplicates (`docs/TASK.md`, Feature 4).
- **Decision & justification:** Deferred by student — will decide later.
- **Concepts explained:** None this step.
- **TODO:** Before Feature 4 is complete, choose the identity rule and the re-save behaviour, and make the `id` and reducer `ADD` case follow from them. The current `id: crypto.randomUUID()` means the reducer's duplicate check never matches, so the same place can be saved repeatedly.

## 2026-12-12 — Saved-location list: per-item component

- **Did:** Added `src/components/SavedLocations.tsx` (maps `savedLocations` to items with `key={location.id}`, shows an empty state) and `src/components/SavedLocationItem.tsx` (shows name, temperature and units, its own **Remove** and **Refetch** buttons, and its own refetch `useEffect` with `AbortController` cleanup). `dispatch` is passed `App` → `SavedLocations` → `SavedLocationItem`.
- **Options considered:** One list component that owns the refetch effect for all items vs. a child component per item that owns its own effect. Criteria: hooks cannot be called inside `.map()`, cleanup when an item is removed mid-fetch, and testing one item in isolation. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`), `docs/TASK.md` → Feature 6.
- **Decision & justification:** Per-item component — "remove and refetch are individual, so they shouldn't be general buttons."
- **Concepts explained:** An effect belongs to the component that calls it, and React runs its cleanup when that component unmounts. The reducer only stores state transitions (`REFETCH_START`, `REFETCH_SUCCESS`, `REFETCH_ERROR`); the network request must run in an effect, because a reducer must stay pure. `dispatch` is the function you call to send an action; the reducer runs inside React.
- **Skills used:** /composition-review
- **TODO:**
  - Hide-or-show **Refetch** and **Remove** while an item is `loading` or `error`. Currently hidden, so a failed item cannot be retried or removed. Not yet decided.
  - Payload shape for `REMOVE` and `REFETCH_*`: full `SavedLocation` (current) vs. only the fields each case needs (`src/types/index.ts`). Not yet decided.
  - Effect dependencies: `dispatch` is a prop and is not in the dependency list, and the effect reads the whole `location` through its spread. Decide which values it depends on.

## 2026-12-12 — `App` split (deferred)

- **Did:** No code written. `App` still owns the current search and the saved-locations state (`useLocalStorage`, `useReducer`, the sync `useEffect`, `handleSave`, `handleRemove`, `handleRefetch`).
- **Options considered:** (A) Extract a custom hook (e.g. `useSavedLocations`) that wraps `useLocalStorage`, `useReducer`, and the sync effect. (B) Extract a pure helper that builds the `SavedLocation` payload, keeping the state inside `App`. Criteria: whether the saved-locations state and persistence need their own reusable, testable boundary, and whether `App` stays readable once `SavedLocations` is rendered. Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** Deferred by student — "skip it for now, I'll continue with savedLocations."
- **Concepts explained:** None this step.
- **TODO:** Revisit after the list works. `SavedLocations` now exists, so the criteria can be checked against real code.

## 2026-12-12 — Reducer refactor and `REMOVE` fix

- **Did:** `savedLocationsReducer` now matches items with `isSameLocation`, which compares `name`, `latitude`, `longitude` and `units`. The `REMOVE` filter had been removing every item that matched any one field; it now removes only items that match all four. A shared `updateLocation` helper covers the `REFETCH_*` cases. A duplicate `ADD` keeps the existing `id`. The `isSameLocation` parameters are typed as `LocationKey` (`Pick<SavedLocation, 'name' | 'latitude' | 'longitude' | 'units'>`).
- **Options considered:** Not a decision point; these were fixes from review (`composition-review` and code review findings).
- **Decision & justification:** None recorded. Fixes only.
- **Concepts explained:** `Pick<T, K>` builds a type from selected fields of an existing type. Negating an `&&` chain needs `!(A && B && C && D)`, not `!A && !B && !C && !D`. Extracting a helper reduces function length under the 50-line lint rule.
- **Skills used:** /composition-review
- **Note:** The earlier duplicate-rule entry (2026-12-11) says the `id` makes the duplicate check never match. The reducer now matches by the four fields and keeps the existing `id`, so a re-save updates the same item. The identity rule itself is still deferred.
- **TODO:** Make `REFETCH_START` use `updateLocation` as well, for consistency. Verify with `pnpm lint` and `pnpm build`.

## 2026-12-12 — Loading text in `Content`

- **Did:** `Content.tsx` loading state reads `Loading weather ...`. It no longer receives a `city` prop.
- **Options considered:** (A) Generic `Loading weather...`, no city needed. (B) Show the searched city while loading, which needs `query.city` passed into `Content`. Criteria: whether `Content` should know about the search query, and whether the name can be stale or empty during a new search. Reading: `docs/TASK.md` → Feature 3.
- **Decision & justification:** Declined by student — said "it is exactly option a" but gave no reason of their own. Justification still owed.
- **Concepts explained:** None this step.
- **TODO:** Choose A or B with a one-line reason in the student's own words. If A, the text should read `Loading weather...` (no extra space before the dots).

## 2026-12-12 — Testing strategy (MSW + pure logic)

- **Did:** Decided the network-mocking strategy for Feature 8 unit tests.
- **Options considered:** Vitest mocks (`vi.spyOn(globalThis, 'fetch')` / `vi.mock`) vs. MSW (Mock Service Worker). Criteria: setup effort, whether tests exercise `services/` + `responseHandler` or bypass them, and simulating loading/error/abort states. Reading: `docs/README.md` → Vitest / RTL links, `docs/TASK.md` → Feature 8.
- **Decision & justification:** Chose MSW + testing pure logic — "MSW intercepts HTTP requests at the network layer. Instead of mocking `getWeatherByCoords`, you let the actual function execute and intercept the request it makes."
- **Concepts explained:** Behavior vs. implementation details in tests; test file layout options.
- **TODO:** Decide test file layout (co-located `*.test.ts(x)` vs. `src/__tests__/`), install `msw` if not present, and write unit tests covering `savedLocationsReducer`, `useLocalStorage`, components, and `ErrorBoundary` (≥80% statement coverage).
