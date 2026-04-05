# Bolt's Performance Journal ⚡

## 2025-05-15 - Memoized User and Team Database Queries
**Learning:** In Next.js App Router, multiple server components or functions may call the same database queries (like `getUser`) within a single request. Without memoization, this leads to redundant JWT verification and DB calls.
**Action:** Use React's `cache()` to wrap core data-fetching functions like `getUser` and `getTeamForUser` in `lib/db/queries.ts`. This ensures they are only executed once per request, significantly reducing overhead for complex page layouts.
