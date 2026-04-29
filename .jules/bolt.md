## 2026-04-23 - [Memoize Authentication and Common DB Queries]
**Learning:** In Next.js Server Components, utilities like `getUser` are often called multiple times across layouts, pages, and metadata generation. Wrapping these in `react.cache` ensures that the database is queried only once per request.
**Action:** Use `react.cache` for all data-fetching and computation-intensive utilities that are likely to be reused within a single request lifecycle.

## 2026-04-23 - [Hoisting with `cache` and `const`]
**Learning:** Refactoring exported async functions to `const` variables wrapped in `cache` (e.g., `export const getUser = cache(...)`) removes function hoisting.
**Action:** Ensure cached functions are defined before any internal calls within the same file (e.g., `getUser` must be defined before `getActivityLogs`).
