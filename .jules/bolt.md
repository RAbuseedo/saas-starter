# Bolt's Performance Journal

## 2024-12-19 - Request-level memoization for Auth and DB queries
**Learning:** In Next.js App Router, the same data (like the current user) is often needed across Layouts, Pages, and Middleware/Actions. Without memoization, this leads to redundant JWT verifications and database lookups within a single request.
**Action:** Use React's `cache()` to wrap shared data-fetching functions. Ensure functions are defined before use (no hoisting with `const`) and always prioritize request-level deduplication for core session and team queries.
