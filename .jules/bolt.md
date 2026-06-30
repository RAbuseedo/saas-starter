## 2026-04-23 - [Request-level memoization in Next.js 15]
**Learning:** React's `cache()` function, used for deduplicating data fetching and computations within a single request lifecycle, is unavailable in the Next.js Edge Runtime (e.g., Middleware). Attempting to use it there will result in runtime errors.
**Action:** When implementing request-level memoization for functions that might be called from both Server Components and Middleware (like authentication helpers), use a conditional wrapper: `const memoize = typeof cache === 'function' ? cache : (fn: any) => fn;`.
