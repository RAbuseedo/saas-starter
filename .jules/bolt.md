# Bolt's Performance Journal ⚡

## Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

## 2024-12-24 - Memoize database queries with React cache
**Learning:** In Next.js App Router, multiple components or layouts within a single request often need the same data (e.g., the current user or team). Without memoization, this can lead to redundant JWT verifications and database queries. React's `cache` function provides a simple way to memoize these results for the duration of a single request.
**Action:** Use `cache` for core data fetching functions in `lib/db/queries.ts`.
