
## 2026-04-23 - [Request-scoped memoization with Edge compatibility]
**Learning:** React's `cache()` function is excellent for deduplicating database queries and auth checks within a single Next.js request lifecycle. However, it is not available in Next.js Middleware or the Edge Runtime. Using a conditional helper `const memoize = typeof cache === 'function' ? cache : (fn) => fn;` allows us to apply these optimizations in Server Components while maintaining compatibility with Middleware.
**Action:** Always use the conditional `memoize` helper when applying request-level caching to functions that might be called from both Server Components and Middleware.
