# Bolt's Performance Journal

This journal documents critical performance-related learnings and optimizations in this codebase.

## 2026-04-23 - Memoizing Core Auth and DB Queries
**Learning:** In Next.js App Router, foundational functions like `getUser()` are often called in multiple places (RootLayout, Page, Middleware, Server Actions) within a single request. Without memoization, this leads to redundant JWT verifications and database roundtrips. React 19's `cache()` is the preferred tool for deduplicating these calls, but it's not available in the Edge Runtime (Middleware).
**Action:** Use a conditional `memoize` helper (`typeof cache === 'function' ? cache : (fn) => fn`) to apply `cache()` where supported while maintaining compatibility with Edge/Middleware.
