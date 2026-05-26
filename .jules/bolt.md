# Bolt's Performance Journal

This journal tracks critical performance-related learnings discovered in this codebase.

## 2026-04-23 - Authentication & Database Query Memoization
**Learning:** Foundational functions like `getUser()` are called multiple times across `RootLayout`, pages, and server actions within a single request. Next.js 15 App Router provides React `cache()` for request-level memoization, which is essential to avoid redundant DB roundtrips and JWT verifications. However, `cache()` is not available in Middleware (Edge Runtime), requiring a conditional wrapper.
**Action:** Use a conditional `cache()` wrapper for auth functions and standard `cache()` for DB queries to ensure performance and compatibility.
