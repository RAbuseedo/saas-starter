## 2026-04-23 - [Memoization of Core Auth and DB Queries]
**Learning:** React's `cache()` is not available in Next.js Middleware (Edge Runtime). To enable request-level memoization for core functions used in both Middleware and Server Components, a conditional helper must be used to selectively apply `cache()`.
**Action:** Use `const memoize = typeof cache === 'function' ? cache : (fn) => fn;` when memoizing utility functions shared between Edge and Node.js runtimes.
