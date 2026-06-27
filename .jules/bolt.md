## 2026-04-23 - Request-level memoization with Edge Runtime compatibility
**Learning:** In Next.js 15, `cache()` from React is excellent for deduplicating DB queries and JWT verifications within a request lifecycle. However, `cache()` is not available in Middleware or the Edge Runtime. Using a conditional helper allows the same logic to be used in both environments safely.
**Action:** Use `const memoize = typeof cache === 'function' ? cache : (fn) => fn;` when wrapping core authentication or database utilities that might be accessed from both Server Components and Middleware.
