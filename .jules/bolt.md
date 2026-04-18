## 2026-04-18 - [Memoization of Common Queries and Token Verification]
**Learning:** In Next.js App Router applications, common data fetching functions like `getUser` and `getTeamForUser` are often called multiple times across different components (e.g., layouts, pages, and client component hydration) within the same request. Without memoization, this can lead to redundant database queries and JWT verification. React's `cache()` is the standard way to provide per-request memoization for these server-side operations.

**Action:** Always wrap core authentication and data fetching functions with React's `cache()` to ensure they execute at most once per request, reducing database load and improving response times.
