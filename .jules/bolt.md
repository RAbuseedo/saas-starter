# Bolt's Performance Journal

## 2026-04-23 - Journal Initialized
**Learning:** Initializing the journal to track critical performance learnings for the SaaS starter.
**Action:** Always document codebase-specific bottlenecks and surprising optimization results here.

## 2026-04-23 - Request-Level Memoization for Auth/DB
**Learning:** Foundational functions like `getUser` and `verifyToken` are frequently called across both Layouts and Pages in the Next.js App Router, leading to redundant DB queries and JWT verifications. React's `cache()` is the ideal tool for this but requires a conditional wrapper to remain compatible with Edge Runtime (Middleware) where `cache` is unavailable.
**Action:** Use a `memoize` helper that checks `typeof cache === 'function'` to safely deduplicate read-only operations across the server-side request lifecycle.
