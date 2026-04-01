# Bolt's Performance Journal

## 2025-05-14 - Initializing Journal
**Learning:** Initializing the performance journal for the Next.js SaaS Starter project.
**Action:** Focus on identifying and implementing one small, measurable performance improvement.

## 2025-05-14 - Request Memoization in Server Components
**Learning:** In Next.js App Router, multiple server components often need the same data (like the current user or team). Without memoization, each call to a data-fetching function results in a new database query or expensive operation during the same render pass.
**Action:** Use React's `cache()` to memoize data-fetching functions like `getUser` and `getTeamForUser` to ensure they only run once per request.
