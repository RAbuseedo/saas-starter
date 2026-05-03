# Bolt's Performance Journal

## 2026-04-23 - Journal Initialized
**Learning:** Initializing the performance journal for the project.
**Action:** Always maintain this journal for critical performance learnings.

## 2026-04-23 - Memoizing Auth and User Queries
**Learning:** React's 'cache' is essential for deduplicating server-side requests in Next.js App Router. Without it, common patterns like calling 'getUser()' in both Layout and Page lead to redundant DB queries and CPU-intensive JWT verifications.
**Action:** Always wrap shared data-fetching functions in 'cache()' when they are used across multiple components in the same request lifecycle.
