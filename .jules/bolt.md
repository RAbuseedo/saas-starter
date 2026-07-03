# Bolt's Performance Journal - SaaS Starter

## 2026-04-23 - [Request-level Memoization in Next.js 15]
**Learning:** In Next.js 15, core data fetching functions (like `getUser`) are often called multiple times across RootLayout, sub-layouts, Pages, and Server Actions within a single request. Without memoization, this leads to redundant JWT verifications and database roundtrips. React's `cache()` is the ideal tool for this, but it's not available in Middleware (Edge Runtime).
**Action:** Use a conditional `memoize` helper that defaults to a no-op when `cache` is unavailable, allowing the same utility functions to be used safely in both Middleware and Server Components.
