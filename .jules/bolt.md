# Bolt's Performance Journal

## 2026-04-23 - Memoizing Authentication and Data Fetching
**Learning:** In Next.js App Router, core functions like `getUser` and `verifyToken` are often called by multiple server components and layouts. Without memoization, this leads to redundant database queries and CPU-intensive JWT verification. React's `cache()` is the recommended way to deduplicate these operations within a single request.
**Action:** Always wrap shared data-fetching or expensive utility functions with `cache()` to ensure they only run once per request.
