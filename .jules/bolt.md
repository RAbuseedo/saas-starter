## 2026-04-23 - [Request-level Memoization for Edge/Server Compatibility]
**Learning:** React's `cache()` is excellent for deduplicating DB and Auth calls across Layouts and Pages in Next.js 15, but it's not available in the Edge Runtime (Middleware). Using a conditional `memoize` helper allows the same utility code to be shared across both environments while still providing performance wins where supported.
**Action:** Always use a conditional `memoize` wrapper when optimizing core data fetchers that might be touched by Middleware or other non-React server environments.
