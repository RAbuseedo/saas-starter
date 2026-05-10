## 2026-04-23 - [Request-level caching with React 'cache']
**Learning:** React's `cache()` is an essential tool for deduplicating database queries and expensive CPU operations (like JWT verification) within a single request lifecycle in Next.js. However, it is not available in the Edge Runtime/Middleware.
**Action:** Use `cache()` to wrap core data-fetching and auth-verification functions, but always provide a fallback check `(typeof cache === 'function' ? cache : (fn) => fn)` when those functions are shared with Middleware.
