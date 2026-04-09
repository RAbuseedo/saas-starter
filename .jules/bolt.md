## 2026-04-09 - [Memoize Authentication and Team Queries]
**Learning:** In Next.js App Router, layout and page components often call authentication and team-related queries independently. Without memoization, this leads to redundant JWT verifications and database queries within the same request lifecycle. Using React's 'cache' allows for request-scoped deduplication of these expensive operations.
**Action:** Always wrap shared data-fetching functions (especially those used in both layouts and pages) in 'cache()' from 'react' to optimize per-request performance.
