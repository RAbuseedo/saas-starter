# Bolt Performance Journal

## 2025-05-14 - Journal Initialized
**Learning:** Initializing the Bolt performance journal to track critical learnings and optimizations.
**Action:** Always document significant performance insights here.

## 2025-05-14 - Memoized Database Queries with React 'cache'
**Learning:** The `getUser`, `getUserWithTeam`, and `getTeamForUser` functions are frequently called across multiple server components and layouts (e.g., `RootLayout`, `Header`, `DashboardLayout`, and various pages). Without memoization, each call would trigger a new database query and, for `getUser`, a redundant JWT verification. Using React's `cache` deduplicates these operations within a single request lifecycle.
**Action:** Always wrap request-scoped data fetching functions in `lib/db/queries.ts` with React's `cache` to prevent redundant I/O and CPU-intensive tasks like JWT verification.
