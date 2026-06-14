# Bolt's Journal - Performance Optimizations

## 2026-04-23 - Request-level memoization in Next.js 15
**Learning:** Foundational functions like `getUser` and `verifyToken` are often called multiple times across Layouts, Pages, and Server Actions within a single request. Next.js 15 allows using React's `cache()` to deduplicate these calls, but it's not available in the Edge Runtime (Middleware).
**Action:** Implement a conditional `memoize` helper that uses `cache()` when available and falls back to a passthrough in Edge environments to ensure compatibility and maximize performance gains in the App Router.
