# Bolt's Performance Journal

This journal tracks critical performance-related learnings and optimizations within this codebase.

## 2026-04-23 - Request Memoization and Session Optimization
**Learning:** Foundation functions like `getUser()` were being called multiple times across layouts and pages within a single request, leading to redundant database queries and JWT verifications. Additionally, the session cookie was being re-signed on every single request, regardless of its age.
**Action:** Use React's `cache()` to memoize core authentication and database lookups per request. Implement a threshold for sliding sessions in `middleware.ts` to only refresh the cookie if it's past a certain age (e.g., halfway to expiration).
