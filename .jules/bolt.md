## 2026-03-27 - Memoized Authentication and Team Fetching
**Learning:** In Next.js App Router applications, identity and context-providing queries (like `getUser` and `getTeamForUser`) are often called multiple times across layouts, middleware, and pages. Without request-scoped memoization, this leads to redundant database queries and expensive JWT verifications.
**Action:** Always wrap request-scoped, high-frequency data-fetching functions with React's `cache` to ensure single execution per request cycle.
