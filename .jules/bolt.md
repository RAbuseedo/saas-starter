## 2026-04-23 - Memoizing auth and user queries with React cache
**Learning:** In Next.js App Router, functions like `getUser()` and `verifyToken()` are often called multiple times across layouts and pages within a single request. Using React's `cache()` ensures these expensive operations (JWT verification, DB queries) run exactly once per request.
**Action:** Use `cache()` for any server-side data fetching or authentication logic that might be reused across the component tree to avoid redundant work and improve request performance.
