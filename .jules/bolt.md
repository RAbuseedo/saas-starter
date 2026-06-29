## 2026-04-23 - Request-level memoization and query optimizations
**Learning:** In Next.js 15, React's `cache()` can be used to deduplicate database queries and JWT verifications across Layouts, Pages, and Server Actions within a single request. However, `cache()` is not available in Middleware (Edge Runtime). A conditional `memoize` helper is necessary for shared utility files. Additionally, fetching and memoizing the user object early allows for reducing SQL join complexity in subsequent queries (e.g., `getActivityLogs`) by populating data in JavaScript.

**Action:** Use a conditional `memoize` helper for core data fetching functions. Profile queries for redundant joins that can be replaced by leveraging already-fetched request-level state.
