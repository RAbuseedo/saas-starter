## 2026-04-23 - Memoizing auth and DB queries with React cache()
**Learning:** In Next.js App Router, expensive operations like JWT verification and database lookups can be called multiple times during a single request lifecycle (e.g., once in layout, once in page, once in metadata). React's `cache()` provides request-level memoization, ensuring these operations run exactly once.
**Action:** Always wrap shared data fetching and authentication logic (like `getUser`, `verifyToken`) with `cache()` in Next.js projects to minimize redundant CPU and I/O overhead.
