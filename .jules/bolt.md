## 2026-04-23 - [Request-level Memoization in Next.js 15]
**Learning:** React's `cache()` is essential for deduplicating database queries and heavy CPU tasks (like JWT verification) across Layouts and Pages in a single request. However, it's not available in Middleware or the Edge Runtime. A conditional helper is needed to maintain compatibility while providing optimizations where possible.
**Action:** Use a local `memoize` helper: `const memoize = typeof cache === 'function' ? cache : (fn: any) => fn;` and wrap core data-fetching functions.
