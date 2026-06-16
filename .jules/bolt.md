## 2026-04-23 - [Request-scoped Memoization in Next.js 15]
**Learning:** Core auth functions like `getUser()` and `verifyToken()` are often called multiple times across RootLayout, dashboard layouts, and individual pages/Server Actions within a single request. React's `cache()` is the standard for deduplication but is unavailable in Middleware (Edge Runtime).
**Action:** Use a conditional `memoize` helper that checks `typeof cache === 'function'` to ensure safety across both Node.js (Server Components) and Edge (Middleware) environments while maximizing performance gains.
