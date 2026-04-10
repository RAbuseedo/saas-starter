# Bolt's Performance Journal

## 2025-05-22 - Memoizing database queries and session verification
**Learning:** In Next.js App Router, multiple Server Components often need access to the same data (e.g., current user or team). Wrapping these functions in React's `cache` provides a significant performance boost by deduplicating asynchronous work within a single request. Additionally, JWT verification via `jose` is computationally expensive and should be cached alongside the database query.
**Action:** Use React's `cache` for request-scoped memoization of all core data-fetching and authentication utility functions.
