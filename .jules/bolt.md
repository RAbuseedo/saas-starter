## 2025-05-14 - Memoize database queries with React cache
**Learning:** In Next.js App Router, multiple components or functions (like layout, page, and middleware helpers) often need to fetch the same data, such as the current user or team. Without memoization, this leads to redundant database queries or JWT verifications within a single request.
**Action:** Use React's `cache()` to wrap data-fetching functions in `lib/db/queries.ts`. This ensures that for a single request, the database is only hit once for a specific piece of data, regardless of how many times the function is called.
