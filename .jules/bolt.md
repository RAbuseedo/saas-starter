# Bolt ⚡ Performance Journal

## Team Philosophy
- Speed is a feature.
- Every millisecond counts.
- Measure first, optimize second.
- Don't sacrifice readability for micro-optimizations.

## Learnings

### 2024-12-23 - Database Query Memoization
**Learning:** In Next.js App Router, common data fetching functions like `getUser` are often called multiple times across layouts, pages, and components. Without memoization, this leads to redundant database queries and expensive operations (like JWT verification) within the same request.
**Action:** Use React's `cache` function to memoize these calls per-request.
