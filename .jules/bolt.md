# Bolt's Performance Journal ⚡

## Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

## Journal

## 2025-05-15 - [Memoizing core DB queries with React 'cache']
**Learning:** In Next.js App Router, multiple components or server functions might need the same user or team data in a single request (e.g., Layout and Page). Without deduplication, this results in redundant database queries and JWT verifications.
**Action:** Use React's `cache` to memoize functions like `getUser` and `getTeamForUser` in `lib/db/queries.ts`. This ensures that for any given request, the database is queried only once per function, even if called multiple times across the tree.
