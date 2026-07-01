# Bolt's Performance Journal

## 2026-04-23 - Initializing request-level memoization
**Learning:** In Next.js 15, React's `cache()` provides a powerful way to deduplicate database and authentication checks across Layouts and Pages in the same request lifecycle. However, it's not supported in Middleware (Edge Runtime).
**Action:** Use a conditional `memoize` helper to apply `cache()` only when available, ensuring compatibility across all environments while maximizing performance in Server Components.
