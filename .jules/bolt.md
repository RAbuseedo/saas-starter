# Bolt's Performance Journal

## 2026-04-23 - Initialization
**Learning:** Initialized Bolt journal for tracking performance optimizations.
**Action:** Always document critical learnings here.

## 2026-04-23 - Request-Level Memoization with React `cache()`
**Learning:** React's `cache()` is an essential tool for deduplicating database queries and expensive computations (like JWT verification) within a single request lifecycle in Next.js App Router. However, it is not supported in Next.js Middleware (Edge Runtime).
**Action:** Use a conditional wrapper `(typeof cache === 'function' ? cache : (fn) => fn)` when memoizing functions that are shared between Server Components/Actions and Middleware to ensure compatibility across environments.
