## 2026-04-23 - Request-level memoization with Edge compatibility
**Learning:** React 19's `cache()` function is essential for deduplicating database queries and JWT verifications across Layouts and Pages in Next.js 15. However, it is not available in the Edge Runtime (Middleware).
**Action:** Always use a conditional `memoize` helper (`typeof cache === 'function' ? cache : (fn) => fn`) when optimizing core utilities that are shared between Server Components and Middleware to ensure environment compatibility without sacrificing performance in the main request flow.
