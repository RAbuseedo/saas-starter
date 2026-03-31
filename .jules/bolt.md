# Bolt's Performance Journal

This journal contains critical performance-related learnings for this project.

## 2024-12-19 - Per-Request Query Deduplication with React `cache`
**Learning:** Next.js Server Components and Server Actions frequently need access to the same data (like the current user or their team) across different parts of the component tree or in middleware wrappers. Without memoization, functions like `getUser()` can be called multiple times, leading to redundant JWT verifications and database queries within a single request.
**Action:** Use React's `cache` to wrap core database and session lookup functions in `lib/db/queries.ts`. This ensures these expensive operations are deduplicated per-request, improving performance and reducing database load without affecting data freshness across different requests.
