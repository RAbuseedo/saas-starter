## 2026-04-23 - [Memoize core auth and DB functions]
**Learning:** In Next.js 15 App Router, foundational functions like `getUser()` are often called multiple times across RootLayout, pages, and Server Actions within a single request. React's `cache()` provides a simple way to deduplicate these calls, but must be used with a conditional wrapper to ensure compatibility with Edge Runtime (Middleware).
**Action:** Always wrap core data-fetching and auth verification functions with a conditional `memoize` helper to eliminate redundant DB queries and CPU-intensive JWT verifications.
