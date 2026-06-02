# Bolt's Performance Journal

## 2026-04-23 - Conditional Memoization for Edge Compatibility
**Learning:** React's `cache()` function for request memoization is unavailable in the Next.js Edge Runtime (Middleware). Wrapping core auth/query functions with a standard `cache()` call causes errors when those functions are imported by Middleware.
**Action:** Use a conditional helper `const memoize = typeof cache === 'function' ? cache : (fn) => fn;` to safely apply request memoization in Server Components while maintaining compatibility with Middleware.
