## 2026-04-23 - [React cache() and Edge Runtime Compatibility]
**Learning:** React's `cache()` function for per-request memoization is only available in the Node.js runtime (Server Components, Server Actions) and is undefined in the Next.js Edge Runtime (Middleware). Using it directly in shared files causes runtime errors in Middleware.
**Action:** Always use a conditional wrapper like `const memoize = typeof cache === 'function' ? cache : (fn) => fn` when applying `cache()` to utilities that are imported by both Server Components and Middleware.
