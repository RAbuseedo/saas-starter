## 2026-04-23 - Conditional Memoization for Edge Compatibility
**Learning:** React's `cache()` is only available in Server Components/Actions and is not supported in Next.js Middleware (Edge Runtime). Using it directly in functions shared between Server Components and Middleware will cause runtime errors in Middleware.
**Action:** Use a conditional wrapper `typeof cache === 'function' ? cache : (fn) => fn` when memoizing functions that are used in both Server Components and Middleware.
