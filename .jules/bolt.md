## 2026-04-23 - Request-level memoization in Next.js 15
**Learning:** React's `cache()` function for request-level memoization is only available in the Node.js runtime and not in the Edge Runtime used by Next.js Middleware. Attempting to use it in shared utilities called by Middleware causes runtime errors.
**Action:** Use a conditional helper `const memoize = typeof cache === 'function' ? cache : (fn) => fn;` to safely apply memoization in server-only files that might be imported by Middleware or Edge routes.
