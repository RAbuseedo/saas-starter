## 2026-04-23 - [Request-level memoization in Next.js 15 with Edge Runtime compatibility]
**Learning:** Next.js 15 Middleware and certain Edge routes do not support React's `cache()` function. When memoizing core utilities (like auth or DB queries) that are shared between Server Components and Middleware, a conditional wrapper is needed to avoid runtime errors in the Edge environment.
**Action:** Use `const memoize = typeof cache === 'function' ? cache : (fn: any) => fn;` to safely apply request-level deduplication where supported while maintaining compatibility with the Edge Runtime.
