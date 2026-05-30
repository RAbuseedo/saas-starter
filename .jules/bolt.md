
## 2026-04-23 - Memoizing Core Auth and DB Queries
**Learning:** Foundational functions like `getUser()` and `verifyToken()` are called multiple times during a single request lifecycle (e.g., in RootLayout, Page components, and Server Actions). Without memoization, this leads to redundant database queries and JWT verifications.
**Action:** Use React's `cache()` to deduplicate these calls. For functions shared with Middleware (like `verifyToken`), use a conditional memoize helper to ensure Edge Runtime compatibility since `cache()` is only available in the React server environment.
