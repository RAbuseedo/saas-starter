# Bolt's Performance Journal

⚡ **Philosophy:**
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

---

## 2025-03-30 - Memoizing Core Database Queries with React cache

**Learning:** In Next.js 15, core authentication and data fetching functions like `getUser` and `getTeamForUser` are frequently called across multiple layout and page components within a single request. Without memoization, each call triggers redundant JWT verification and database lookups, increasing latency and database load.

**Action:** Wrap these core query functions with React's `cache` function in `lib/db/queries.ts` to ensure they execute only once per request. This pattern deduplicates expensive operations without changing the component-level logic.
