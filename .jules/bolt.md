## 2024-12-19 - Session Handling Optimization
**Learning:** Redundant session token signing in middleware on every request is a common performance bottleneck in Next.js apps. Using `React.cache` for core user data-fetching functions prevents multiple DB queries within the same request lifecycle.
**Action:** Always implement conditional session refreshes in middleware and use `cache()` for per-request memoization of database-backed user data.
