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
- **Confirmed by student:** Option B (state lifted into `App`), confirmed on 2026-12-10. The reason is the student's earlier one: the body needs to know what is being typed, because it changes its content.
- **Note (2026-12-10):** `src/components/SearchBar.tsx` currently holds `city` and `unit` in its own `useState`, which is Option A and differs from the confirmed Option B above. The decision needs to be reconciled: either keep Option B and move the state into `App`, or record a new decision with its own justification.

## 2026-12-10 — Type file organization

- **Did:** Chose where the shared types from `TASK.md` (Feature 4) live.
- **Options considered:** Option 1 (all types in one file), Option 2 (one file per type), Option 3 (grouped by domain). Criteria: number of types, dependencies between types, how many files import them, and the grader's view of the shared contract. Reading: TypeScript Handbook → Modules.
- **Decision & justification:** Option 1 (single file) — "keep it small, keep it simple" (KISS) at this stage.
- **Concepts explained:** Trade-off between fewer files with simple imports and more files with tighter separation.
- **TODO:** Revisit the file split if the type list grows (for example, when the API response types are added).
