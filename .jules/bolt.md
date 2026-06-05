# Bolt's Performance Journal

## 2026-04-23 - Conditional Memoization for Edge Compatibility
**Learning:** React's `cache()` function is highly effective for per-request memoization in Server Components, but it is unavailable in the Edge Runtime (e.g., Next.js Middleware). Using it directly in shared utility files can cause runtime errors when those utilities are imported by Middleware.
**Action:** Use a conditional `memoize` helper: `const memoize = typeof cache === 'function' ? cache : (fn) => fn;`. This allows Server Components to benefit from deduplication while maintaining Middleware compatibility.
