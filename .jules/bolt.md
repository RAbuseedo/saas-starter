# Bolt's Performance Journal

## 2026-04-23 - Initialization
**Learning:** Initializing the Bolt journal to track performance optimizations in this SaaS starter.
**Action:** Always document critical performance learnings here.

## 2026-04-23 - Request-level memoization in Next.js
**Learning:** Foundation functions like `getUser()` and `verifyToken()` are often called multiple times in a single request (e.g., RootLayout, Middleware, and Page). In Next.js 15, `react.cache` is the preferred way to deduplicate these calls within the App Router lifecycle. However, `react.cache` is NOT available in the Edge Runtime (Middleware), necessitating a conditional wrapper to avoid runtime errors.
**Action:** Use a conditional `memoize` wrapper for utility functions shared between Server Components and Middleware.
