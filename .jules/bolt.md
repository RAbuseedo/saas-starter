# Bolt's Performance Journal

## 2026-04-23 - Journal Initialization
**Learning:** Initializing the Bolt performance journal to track critical codebase-specific learnings.
**Action:** Always document performance insights and rejected optimizations here.

## 2026-04-23 - Memoizing Server-Side Auth and DB Queries
**Learning:** React's `cache()` is essential in Next.js App Router to avoid redundant expensive operations (JWT verification, DB queries) during a single request lifecycle, especially when multiple components or middleware/layouts need the same data.
**Action:** Use `cache()` for data-fetching functions that are called multiple times per request.
