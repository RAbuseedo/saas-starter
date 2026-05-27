# Bolt's Performance Journal ⚡

## 2026-04-23 - Memoizing Core Auth and DB Queries with React Cache
**Learning:** Foundational functions like `getUser()` are frequently called across Layouts, Pages, and Server Actions within a single request. Without memoization, this leads to redundant database queries and JWT verifications. React's `cache()` is the ideal tool for request-level deduplication, but it's unavailable in Next.js Middleware (Edge Runtime).

**Action:** Wrap core database query functions in `lib/db/queries.ts` with `cache()`. For authentication helpers like `verifyToken` in `lib/auth/session.ts`, use a conditional memoization wrapper to maintain compatibility with Middleware while enabling optimization in Server Components.
