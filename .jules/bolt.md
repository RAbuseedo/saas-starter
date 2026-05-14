# Bolt's Performance Journal

## 2026-04-23 - Performance Strategy for Next.js SaaS Starter
**Learning:** In a Next.js App Router application, foundational data fetching functions like `getUser` are often called in multiple places (Layouts, Pages, Server Actions, Middleware). Without memoization, this leads to redundant database queries and expensive operations like JWT verification.
**Action:** Use React's `cache()` for request-memoization of core functions. Ensure compatibility with Edge Runtime/Middleware by using a conditional wrapper since `cache()` is not available there. Optimize the sliding session in Middleware to avoid unnecessary cookie updates.
