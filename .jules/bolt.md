# Bolt's Performance Journal

## 2026-04-23 - [Memoization of Auth and User Queries]
**Learning:** In Next.js App Router, functions like `getUser` and `verifyToken` are frequently called in both layouts and pages. Without memoization, this leads to redundant database queries and CPU-intensive JWT verifications within a single request. Using React's `cache()` is the most efficient way to deduplicate these calls in Server Components.
**Action:** Always wrap core authentication and data fetching functions with `cache()` to ensure they execute at most once per request lifecycle.
