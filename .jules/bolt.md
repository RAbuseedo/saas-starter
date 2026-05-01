## 2026-04-23 - Memoizing Authentication and Database Queries
**Learning:** In a Next.js App Router application, core functions like `getUser` and `verifyToken` are often called multiple times during a single request lifecycle (e.g., in middleware, layouts, and page components). Without memoization, this leads to redundant database queries and expensive JWT verification.
**Action:** Use React's `cache()` to memoize these functions. When refactoring to `const` for `cache()`, ensure functions are defined before their internal callers within the same file to avoid hoisting issues.
