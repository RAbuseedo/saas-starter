# Bolt's Performance Journal

This journal records critical performance-related learnings for the Next.js SaaS Starter project.

## 2025-01-24 - Initializing Performance Journal
**Learning:** Performance optimization in a Next.js environment requires understanding how server-side rendering, client-side rendering, and data fetching interact. In this project, `getUser` and `getTeamForUser` are called across multiple server components and layouts, leading to redundant JWT verifications and database queries within a single request.
**Action:** Use React's `cache` function to memoize these database queries to deduplicate work and reduce latency.
