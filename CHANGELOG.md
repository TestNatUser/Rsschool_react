# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Project folder structure

- **Did:** Agreed on a 4-folder layout under `src/`: `components/`, `services/`, `types/`, and `hooks/`.
- **Options considered:** 2 folders (`components/`, `services/`) vs. adding lightweight supporting folders (`types/`, `hooks/`, optional `utils/` or `state/`).
- **Decision & justification:** Chose 4 folders (`components`, `services`, `types`, `hooks`) — minimal layers for a simple app: UI in `components`, weather API calls in `services`, shared interfaces/types in `types`, and custom hooks in `hooks`.
- **Concepts explained:** Typical lightweight folder structure for a small React + TypeScript API app; separation of UI, API calls, shared types, and custom hooks.
- **Skills used:** /explain
- **TODO:** Decide state ownership for `SearchBar` (controlled city input + units selector) and build the first UI slice.

